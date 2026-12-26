"""Independent final-release archive audit. No extraction or diagnostic data in public logs."""
import os
import plistlib
import re
import stat
import struct
import sys
import zipfile
import zlib
from xml.parsers import expat
from xml.etree import ElementTree as ET
from pathlib import Path

WINDOWS = frozenset(('kbcs.exe', 'WebView2Loader.dll', 'libc++.dll', 'libunwind.dll', 'libwinpthread-1.dll'))
MAC = frozenset(('KBCS.app/Contents/MacOS/kbcs', 'KBCS.app/Contents/Info.plist',
                 'KBCS.app/Contents/Resources/app.icns', 'KBCS.app/Contents/_CodeSignature/CodeResources'))
ALLOW = {'windows-x64': WINDOWS, 'macos-arm64': MAC, 'macos-x64': MAC}
MAX_TOTAL = 350 * 1024**2
MAX_ENTRY = 250 * 1024**2
MAX_ARCHIVE = 360 * 1024**2
CANARIES = (b'docs/camp.md', b'tests/fixtures/club-viewport.json',
            b'tests/camp-misc.test.mjs', b'src/features/motion/docs/README.md',
            b'sourceMappingURL=html2canvas.esm.js.map', b'sourceMappingURL=data:')


def require(ok, label='Invalid archive structure'):
    if not ok:
        raise ValueError(label)


def pe(raw, dll):
    require(len(raw) >= 64 and raw[:2] == b'MZ', 'Missing PE header')
    p, = struct.unpack_from('<I', raw, 60)
    require(64 <= p <= len(raw)-24 and raw[p:p+4] == b'PE\0\0')
    cpu, sections, _, symoff, symbols, opts, flags = struct.unpack_from('<HHIIIHH', raw, p+4)
    require(cpu == 0x8664 and 1 <= sections <= 96 and flags & 2 and bool(flags & 0x2000) == dll, 'Invalid PE type')
    start = p+24+opts
    require(opts >= 112 and start + sections*40 <= len(raw) and raw[p+24:p+26] == b'\x0b\x02')
    section_end=start+sections*40
    for i in range(sections):
        off = start+i*40
        size, pointer = struct.unpack_from('<II', raw, off+16)
        require(not size or (start <= pointer and pointer+size <= len(raw)))
        if size:section_end=max(section_end,pointer+size)
        if not dll:
            s = raw[off:off+8].rstrip(b'\0')
            require(not s.startswith((b'.debug', b'.zdebug', b'.stab', b'.dwarf', b'/')), 'Debug section')
    if not dll:
        require(not symoff and not symbols, 'COFF symbols')
        dirs, = struct.unpack_from('<I', raw, p+24+108)
        require(dirs <= (opts-112)//8)
        if dirs > 6:
            require(not any(struct.unpack_from('<II', raw, p+24+112+6*8)), 'PE debug directory')
        cert_off,cert_size=struct.unpack_from('<II',raw,p+24+112+4*8) if dirs>4 else (0,0)
        if cert_size:
            require(cert_off>=section_end and cert_off+cert_size==len(raw) and not any(raw[section_end:cert_off]), 'Unexpected PE overlay')
            require(cert_size>=8 and 8<=struct.unpack_from('<I',raw,cert_off)[0]<=cert_size)
        else:require(not cert_off and section_end==len(raw), 'Unexpected PE overlay')


def macho(raw, platform):
    cpu = 0x0100000C if platform == 'macos-arm64' else 0x01000007
    require(len(raw) >= 32 and raw[:8] == struct.pack('<II',0xFEEDFACF,cpu), 'Wrong Mach-O arch')
    typ, n, size = struct.unpack_from('<III',raw,12)
    require(typ == 2 and 0 < n <= size//8 and 32+size <= len(raw), 'Invalid Mach-O executable')
    p, end, signed = 32,32+size,False
    for _ in range(n):
        cmd, length = struct.unpack_from('<II',raw,p)
        require(length >= 8 and p+length <= end)
        if cmd == 0x19:
            require(length >= 72)
            seg = raw[p+8:p+24].rstrip(b'\0')
            fileoff, filesize = struct.unpack_from('<QQ',raw,p+40)
            count, = struct.unpack_from('<I',raw,p+64)
            require(seg != b'__DWARF' and fileoff+filesize <= len(raw) and count <= (length-72)//80, 'Mach-O segment')
            for i in range(count):
                section=raw[p+72+i*80:p+88+i*80].rstrip(b'\0')
                require(not section.startswith((b'__debug', b'__zdebug', b'__stab')), 'Mach-O debug section')
        if cmd == 0x1D:
            require(length == 16 and not signed)
            off, nbytes = struct.unpack_from('<II',raw,p+8)
            require(nbytes >= 12 and off >= end and off+nbytes == len(raw) and raw[off:off+4] == b'\xfa\xde\x0c\xc0', 'Invalid Mach-O signature')
            blob_len,count=struct.unpack_from('>II',raw,off+4)
            require(12<=blob_len<=nbytes and count<=(blob_len-12)//8 and not any(raw[off+blob_len:off+nbytes]),'Malformed Mach-O signature blob')
            signed=True
        p += length
    require(p == end and signed, 'Missing signature command')


def read_plist(raw):
    # Python plistlib (like many XML readers) ignores PIs and accepts duplicate keys.
    # Both permit otherwise invisible metadata in a release. Only the canonical XML
    # format used by the packaging code / Apple codesign is accepted; binary plist
    # would need a separate duplicate-key-aware parser and is deliberately rejected.
    require(0<len(raw)<2*1024**2 and not raw.startswith(b'bplist'),'Unsafe plist metadata')
    raw.decode('utf-8',errors='strict')
    parser=expat.ParserCreate()
    parser.SetParamEntityParsing(expat.XML_PARAM_ENTITY_PARSING_NEVER)
    counts={'declaration':0,'doctype':0}
    def reject(*args):raise ValueError('Unexpected plist XML content')
    def declaration(version,encoding,standalone):
        counts['declaration']+=1
        require(counts['declaration']==1 and version=='1.0' and (encoding or 'UTF-8').upper()=='UTF-8','Invalid XML declaration')
    def doctype(name,system,public,internal):
        counts['doctype']+=1
        require(counts['doctype']==1 and name=='plist' and
                system=='http://www.apple.com/DTDs/PropertyList-1.0.dtd' and
                public=='-//Apple//DTD PLIST 1.0//EN' and not internal,'Invalid plist DTD')
    parser.XmlDeclHandler=declaration
    parser.StartDoctypeDeclHandler=doctype
    parser.ProcessingInstructionHandler=reject
    parser.CommentHandler=reject
    parser.EntityDeclHandler=reject
    parser.ExternalEntityRefHandler=reject
    parser.SkippedEntityHandler=reject
    parser.StartCdataSectionHandler=reject
    try:
        parser.Parse(raw,True)
        require(counts=={'declaration':1,'doctype':1},'Invalid plist XML envelope')
        tree=ET.fromstring(raw)
    except (expat.ExpatError,ET.ParseError) as e:
        raise ValueError('Malformed plist XML') from e
    require(tree.tag=='plist' and tree.attrib=={'version':'1.0'} and len(tree)==1 and not (tree.text or '').strip() and not (tree.tail or '').strip())
    def visit(node,depth=0):
        require(depth<=40 and not node.attrib and not (node.tail or '').strip(),'Unexpected plist XML structure')
        tag=node.tag
        if tag in ('dict','array'):
            require(not (node.text or '').strip())
            if tag=='dict':
                require(len(node)%2==0)
                keys=set()
                for i in range(0,len(node),2):
                    k,v=node[i:i+2]
                    require(k.tag=='key' and not k.attrib and len(k)==0 and not (k.tail or '').strip())
                    name=k.text or ''
                    require(name and name not in keys,'Duplicate plist key')
                    keys.add(name);visit(v,depth+1)
            else:
                for child in node:visit(child,depth+1)
        else:
            require(tag in ('string','integer','real','true','false','data','date') and not len(node),'Unknown plist value')
            if tag in ('true','false'):require(not (node.text or '').strip())
    visit(tree[0])
    return plistlib.loads(raw)


INFO_FIXED={'CFBundleIdentifier':'io.github.sinsuirakv0.kbcs','CFBundleName':'KBCS',
            'CFBundleDisplayName':'KBCS','CFBundleExecutable':'kbcs','CFBundlePackageType':'APPL',
            'CFBundleIconFile':'app.icns','LSMinimumSystemVersion':'14.0',
            'NSHighResolutionCapable':True,'NSPrincipalClass':'NSApplication',
            'NSSupportsAutomaticGraphicsSwitching':True}
INFO_VERSIONS={'CFBundleShortVersionString','CFBundleVersion','KBCSVersion'}


def content(name, raw, platform, version):
    if platform == 'windows-x64':
        pe(raw, name.endswith('.dll'))
    elif name.endswith('/MacOS/kbcs'):
        macho(raw, platform)
    elif name.endswith('/Info.plist'):
        p=read_plist(raw)
        require(isinstance(p,dict) and set(p)==set(INFO_FIXED)|INFO_VERSIONS
                and all(p[k]==v for k,v in INFO_FIXED.items())
                and isinstance(p['KBCSVersion'],str) and re.fullmatch(r'(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)',p['KBCSVersion'])
                and all(p[k]==version for k in INFO_VERSIONS),'Unexpected app metadata')
    elif name.endswith('/app.icns'):
        require(len(raw) >= 8 and raw[:4] == b'icns' and struct.unpack_from('>I',raw,4)[0] == len(raw), 'Invalid ICNS')
        p=8
        while p<len(raw):
            require(p+8<=len(raw))
            n,=struct.unpack_from('>I',raw,p+4);require(n>=8 and p+n<=len(raw));p+=n
        require(p==len(raw))
    else:
        p=read_plist(raw)
        require(isinstance(p,dict) and set(p)<={'files','files2','rules','rules2'}
                and isinstance(p.get('files2',p.get('files')),dict) and all(isinstance(v,dict) for v in p.values()), 'Invalid CodeResources')
        for key in ('files','files2'):
            for n,v in p.get(key,{}).items():
                require(n in {'Resources/app.icns','Info.plist','MacOS/kbcs'},'Unexpected signed bundle member')
                if isinstance(v,bytes):require(len(v) in (20,32))
                else:
                    require(isinstance(v,dict) and set(v)<={'hash','hash2','optional'})
                    require(all((isinstance(x,bytes) and len(x) in (20,32)) if k!='optional' else type(x) is bool for k,x in v.items()))
        for key in ('rules','rules2'):
            for n,v in p.get(key,{}).items():
                require(isinstance(n,str) and 0<len(n)<256)
                require(type(v) is bool or (isinstance(v,dict) and set(v)<={'omit','optional','weight','nested'}
                    and all(type(x) in (bool,int,float) for x in v.values())))
    if name.endswith(('kbcs.exe','/MacOS/kbcs')):
        require(not any(marker in raw for marker in CANARIES), 'Development material regressions')


def verify(archive, platform, version, private_pin=None):
    require(isinstance(version,str) and re.fullmatch(r'(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)',version),'Invalid release version')
    # A raw private revision must never be present in the downloadable payload, even
    # when format and ZIP metadata are otherwise valid. CLI requires the secret pin.
    needles=[]
    if private_pin is not None:
        require(isinstance(private_pin,str) and re.fullmatch(r'[a-f0-9]{40}',private_pin),'Invalid private audit context')
        needles=[bytes.fromhex(private_pin)]
        for text in (private_pin,private_pin.upper()):
            needles.extend(text.encode(enc) for enc in ('ascii','utf-16-le','utf-16-be'))
    expected=ALLOW[platform]
    require(22 <= archive.stat().st_size < MAX_ARCHIVE)
    # Exact, ordinary small ZIP: no concatenated archive/prologue/epilogue, ZIP64, descriptor,
    # hidden local records, archive/entry comments, extra fields, or central-record padding.
    with archive.open('rb') as stream, zipfile.ZipFile(archive) as z:
        stream.seek(-22,2)
        eocd=stream.read(22)
        magic,disk,cd_disk,disk_count,count,cd_size,cd_offset,comment=struct.unpack('<4s4H2IH',eocd)
        end=archive.stat().st_size-22
        require(magic==b'PK\x05\x06' and disk==cd_disk==comment==0 and disk_count==count==len(expected)
                and cd_offset+cd_size==end and z.start_dir==cd_offset and not z.comment)
        entries=z.infolist()
        require(len(entries)==len(expected) and {e.filename for e in entries}==expected)
        require(sum(e.file_size for e in entries) <= MAX_TOTAL)
        stream.seek(cd_offset)
        for e in entries:
            central=stream.read(46)
            require(len(central)==46)
            fields=struct.unpack('<4s6H3I5H2I',central)
            (magic,made,needed,flags,method,mt,md,crc,compressed,uncompressed,nlen,xlen,clen,diskstart,attrs,external,offset)=fields
            require(magic==b'PK\x01\x02' and needed<=20 and not (flags & ~0x800)
                    and method in (zipfile.ZIP_STORED,zipfile.ZIP_DEFLATED) and xlen==clen==diskstart==0
                    and not e.extra and not e.comment and 0<uncompressed<MAX_ENTRY and 0<compressed<MAX_ENTRY
                    and stat.S_IFMT(external>>16) in (0,stat.S_IFREG) and not e.is_dir())
            require((flags,method,crc,compressed,uncompressed,offset)==(e.flag_bits,e.compress_type,e.CRC,e.compress_size,e.file_size,e.header_offset))
            name=stream.read(nlen)
            require(name==e.filename.encode('ascii') and b'\0' not in name)
        require(stream.tell()==end)
        position=0
        for e in sorted(entries,key=lambda e:e.header_offset):
            require(e.header_offset==position)
            stream.seek(position)
            h=stream.read(30);require(len(h)==30)
            (magic,needed,flags,method,mt,md,crc,compressed,uncompressed,nlen,xlen)=struct.unpack('<4s5H3I2H',h)
            require(magic==b'PK\x03\x04' and needed<=20 and xlen==0 and
                    (flags,method,crc,compressed,uncompressed)==(e.flag_bits,e.compress_type,e.CRC,e.compress_size,e.file_size))
            require(stream.read(nlen)==e.filename.encode('ascii'))
            position=stream.tell()+compressed;require(position<=cd_offset)
            # Check that the compressed stream is exactly one complete stream; hidden trailing bytes
            # inside a DEFLATE member must not be ignored by zipfile.
            encoded=stream.read(compressed);require(len(encoded)==compressed)
            if method==zipfile.ZIP_DEFLATED:
                inflater=zlib.decompressobj(-15)
                raw=inflater.decompress(encoded,e.file_size+1)
                require(inflater.eof and not inflater.unused_data and not inflater.unconsumed_tail)
            else:
                raw=encoded
            require(len(raw)==e.file_size and zlib.crc32(raw)&0xffffffff==e.CRC)
            require(not any(needle in raw for needle in needles),'Private revision in release payload')
            content(e.filename,raw,platform,version)
        require(position==cd_offset and z.testzip() is None)


if __name__=='__main__':
    try:
        require(len(sys.argv)==4)
        pin=os.environ.get('KBCS_AUDIT_PRIVATE_PIN')
        require(pin is not None,'Private audit context required')
        verify(Path(sys.argv[1]),sys.argv[2],sys.argv[3],pin)
    except Exception:
        print('KBCS release archive audit failed',file=sys.stderr)
        sys.exit(1)
