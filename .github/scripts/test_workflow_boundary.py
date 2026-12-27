import importlib.util
import os
import subprocess
import sys
import plistlib
import stat
import struct
import tempfile
import unittest
import warnings
import zipfile
import zlib
from pathlib import Path
import yaml

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('audit_zip',Path(__file__).with_name('audit-zip.py'))
AUDIT=importlib.util.module_from_spec(spec);spec.loader.exec_module(AUDIT)
CANARY=b'PRIVATE_SOURCE_CANARY'
def pe(dll):
    raw=bytearray(1024);raw[:2]=b'MZ';struct.pack_into('<I',raw,60,64);raw[64:68]=b'PE\0\0'
    struct.pack_into('<HHIIIHH',raw,68,0x8664,1,0,0,0,240,2|(0x2000 if dll else 0))
    struct.pack_into('<H',raw,88,0x20b);struct.pack_into('<I',raw,88+108,16)
    raw[328:336]=b'.text\0\0\0';struct.pack_into('<II',raw,328+16,512,512)
    raw[512]=0xc3
    return bytes(raw)
def macho(platform):
    cpu=0x0100000c if platform=='macos-arm64' else 0x01000007
    return struct.pack('<8I',0xfeedfacf,cpu,0,2,1,16,0,0)+struct.pack('<4I',0x1d,16,48,12)+struct.pack('>3I',0xfade0cc0,12,0)
def payloads(platform):
    if platform=='windows-x64':
        return {k:pe(k.endswith('.dll')) for k in AUDIT.WINDOWS}
    return {'KBCS.app/Contents/MacOS/kbcs':macho(platform),
      'KBCS.app/Contents/Info.plist':plistlib.dumps(AUDIT.INFO_FIXED | {k:'0.1.76' for k in AUDIT.INFO_VERSIONS}),
      'KBCS.app/Contents/Resources/app.icns':b'icns'+struct.pack('>I',16)+b'ic07'+struct.pack('>I',8),
      'KBCS.app/Contents/_CodeSignature/CodeResources':plistlib.dumps({'files2':{}})}
def makezip(p,platform,mutate=None):
    with zipfile.ZipFile(p,'w',compression=zipfile.ZIP_DEFLATED) as z:
        for name,data in payloads(platform).items():
            i=zipfile.ZipInfo(name);i.compress_type=zipfile.ZIP_DEFLATED;i.create_system=3;i.external_attr=(stat.S_IFREG|0o644)<<16
            if mutate:data=mutate(z,i,data)
            z.writestr(i,data)

class WorkflowBoundary(unittest.TestCase):
    def docs(self):
        for name in ('build.yml','build-platform.yml','native-analysis.yml'):
            yield name,yaml.load((ROOT/'workflows'/name).read_text(),Loader=yaml.BaseLoader)
    def test_event_permissions_and_no_public_source_checkout(self):
        for name,doc in self.docs():
            expected={'build.yml':{'workflow_dispatch'},'build-platform.yml':{'workflow_call'},
                      'native-analysis.yml':{'workflow_dispatch','repository_dispatch'}}[name]
            self.assertEqual(set(doc['on']),expected)
            # The existing named entry points stay in place. Unsafe branch-push and
            # scheduled actors no longer get secret-bearing runners.
            self.assertEqual(doc['name'],{'build.yml':'Build Windows and macOS','build-platform.yml':'Build and publish one platform','native-analysis.yml':'Native analysis pipeline'}[name])
            if name!='build-platform.yml':self.assertEqual(doc['concurrency']['queue'],'max')
            call=doc['on'].get('workflow_dispatch',doc['on'].get('workflow_call'))
            names={'build.yml':{'publish','use_cache','version'},
                   'build-platform.yml':{'platform','runner','target','commit','version','phone-digest','use-cache','tag','publish'},
                   'native-analysis.yml':{'source_manifest','assets_commit','expected_version','checkpoint','stage','check_only','revision_label','publish_reference','force_manual','migration_branch','expected_window','migration_base'}}[name]
            self.assertEqual(set(call['inputs']),names)
            self.assertEqual(doc['cache-mode'],'none')
            self.assertNotIn('write',doc['permissions'].values())
            self.assertNotIn('KBCS_DEV_SOURCE_SHA',doc['env'])
            for job_id,job in doc['jobs'].items():
                if job_id=='public-tests':self.assertEqual(job.get('cache-mode'),'write')
                elif job_id=='public-analyze':self.assertEqual(job.get('cache-mode'),'read')
                else:self.assertIn(job.get('cache-mode'),(None,'none'))
                if 'uses' in job: self.assertEqual(job['cache-mode'],'none')
                cond=job['if']
                for check in ("github.repository == 'sinsuirakv0/KBCS'","github.repository_id == '1426264492'",
                              "github.event.repository.private == false","github.ref == 'refs/heads/main'","github.triggering_actor == github.actor",
                              "vars.KBCS_NATIVE_HANDOFF_V2_ASSETS_ACTOR_ID != vars.KBCS_OWNER_ACTOR_ID",
                              ):
                    if not job_id.startswith("public-") or "ASSETS_ACTOR_ID != vars.KBCS_OWNER_ACTOR_ID" not in check:self.assertIn(check,cond)
                if job_id.startswith('public-'):
                    self.assertIn("vars.KBCS_OWNER_ACTOR_ID == '239111721'",cond)
                else:
                    self.assertIn('github.actor_id == vars.KBCS_OWNER_ACTOR_ID',cond)
                    self.assertIn("github.event.sender.type == 'User'",cond)
                if name=='native-analysis.yml':
                    self.assertIn("github.event.sender.type == 'Bot'",cond)
                    self.assertIn("endsWith(github.actor, '[bot]')",cond)
                if job_id!='publish':
                    self.assertNotIn('write',job.get('permissions',{}).values())
                if 'steps' in job:self.assertEqual(job['steps'][0].get('if'),"runner.debug == '1'")
                for step in job.get('steps',[]):
                    uses=step.get('uses','')
                    if uses:self.assertRegex(uses,r'@[a-f0-9]{40}$')
                    if uses.startswith('actions/checkout'):
                        self.assertIn(step.get('with',{}).get('repository'),(None,'emscripten-core/emsdk'))
                        self.assertEqual(step['with']['persist-credentials'],'false')
                    if 'actions/cache' in uses:
                        self.assertEqual(name,'native-analysis.yml')
                        self.assertIn(job_id,('public-tests','public-analyze'))
                        if job_id=='public-analyze':self.assertTrue(uses.startswith('actions/cache/restore'))
                        self.assertIn(uses.split('@')[0],('actions/cache/restore','actions/cache/save'))
                        self.assertEqual(set(step['with']['path'].splitlines()),{'${{ runner.temp }}/kbcs-public-tool-cache-v2/ghidra.zip','${{ runner.temp }}/kbcs-public-tool-cache-v2/apktool.jar'})
                    self.assertNotIn('KBCS_DEV_READ_TOKEN',str(step))
                    self.assertNotIn('vars.KBCS_DEV_SOURCE_SHA',str(step))
    def test_artifact_allowlist_and_private_analysis_write_token(self):
        doc=dict(self.docs())
        build=doc['build.yml'];platform=doc['build-platform.yml'];analysis=doc['native-analysis.yml']
        uploads=[step['with'] for item in (build,) for job in item['jobs'].values() for step in job.get('steps',[]) if step.get('uses','').startswith('actions/upload-artifact')]
        self.assertEqual(len(uploads),2)
        self.assertEqual({a['path'] for a in uploads},{'sealed-phone.bin','sealed-${{ matrix.platform }}.bin'})
        for a in uploads:
            self.assertNotIn('*',a['path'])
            self.assertEqual(a['include-hidden-files'],'false')
            self.assertEqual(a['retention-days'],'1')
        actual_code={'prepare','phone','platform','analysis-tests'}
        seen=set()
        for name,item in doc.items():
            for job_id,job in item['jobs'].items():
                for step in job.get('steps',[]):
                    env=step.get('env',{})
                    action=step.get('run','').split()[-1] if step.get('run','').startswith('node .github/scripts/secure-ci.mjs ') else ''
                    if action in actual_code:
                        seen.add(action)
                        self.assertFalse(any('secrets.' in str(v) or 'github.token' in str(v) for v in env.values()))
                        self.assertNotIn('KBCS_DEV_SOURCE_SHA',env)
                    if 'KBCS_READ_APP_PRIVATE_KEY' in env:
                        self.assertIn(action,{'bootstrap-build','bootstrap-prepare','bootstrap-phone','analysis-bootstrap','analysis-arrival-bootstrap'})
                        self.assertNotIn('KBCS_ANALYSIS_WRITE_TOKEN',env)
                        self.assertNotIn('KBCS_PUBLIC_PUBLISH_TOKEN',env)
                    if action=='analysis-arrival':
                        self.assertEqual(set(env),{'KBCS_PUBLIC_READ_TOKEN'})
                    if action=='analysis-arrival-revoke':
                        self.assertEqual(step.get('if'),"always() && runner.debug != '1'")
                        self.assertFalse(any('secrets.' in str(v) for v in env.values()))
                    if 'KBCS_ANALYSIS_WRITE_TOKEN' in env:
                        self.assertEqual((name,job_id,action),('native-analysis.yml','analyze','analysis-run'))
                        self.assertNotIn('KBCS_READ_APP_PRIVATE_KEY',env)
                    if 'KBCS_DEV_SOURCE_SHA' in env:self.assertIn('secrets.KBCS_DEV_SOURCE_SHA',env['KBCS_DEV_SOURCE_SHA'])
                    if name=='native-analysis.yml':self.assertNotIn('actions/upload-artifact',step.get('uses',''))
                    if job_id!='publish':self.assertNotIn('KBCS_PUBLIC_PUBLISH_TOKEN',env)
        self.assertEqual(seen,actual_code)
        expected={
            'kbcs-build-compile':{'KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_READ_APP_PRIVATE_KEY','KBCS_DEV_SOURCE_SHA','KBCS_PHONE_KEY','KBCS_ARTIFACT_KEY'},
            'kbcs-release-publish':{'KBCS_DEV_SOURCE_SHA','KBCS_ARTIFACT_KEY'},
            'kbcs-analysis-read':{'KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_READ_APP_PRIVATE_KEY','KBCS_DEV_SOURCE_SHA'},
            'kbcs-analysis-tests':{'KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID','KBCS_READ_APP_PRIVATE_KEY','KBCS_DEV_SOURCE_SHA'},
            'kbcs-analysis-write':{'KBCS_DEV_SOURCE_SHA','KBCS_ANALYSIS_WRITE_TOKEN','BATTLECATS_APK_READ_TOKEN','KBCS_PUBLIC_DEV_WRITE_PEM','KBCS_PUBLIC_APK_READ_PEM','KBCS_PRIVATE_RELEASE_TARGET_SHA'}}
        actual={}
        import re
        for item in doc.values():
            for job in item['jobs'].values():
                if 'steps' not in job:continue
                env=job['environment']
                actual.setdefault(env,set())
                for step in job['steps']:
                    for value in step.get('env',{}).values():
                        actual[env].update(re.findall(r'secrets\.([A-Z0-9_]+)',str(value)))
        self.assertEqual(actual,expected)
        self.assertEqual(analysis['on']['workflow_dispatch']['inputs']['stage']['options'],
            ['all','analyze','references','backfill','match','stage-reference'])
        self.assertIn("inputs.stage != 'stage-reference'",analysis['jobs']['analyze']['steps'][-2]['env']['BATTLECATS_APK_READ_TOKEN'])
        self.assertEqual(build['jobs']['publish']['permissions'],{'contents':'write'})
        verify=build['jobs']['verify']
        self.assertEqual(verify['permissions'],{'contents':'read'})
        self.assertIn('!inputs.publish',verify['if'])
        self.assertIn('build',verify['needs'])
        self.assertEqual(verify['steps'][-1]['run'],'node .github/scripts/secure-ci.mjs verify-only')
        self.assertNotIn('KBCS_PUBLIC_PUBLISH_TOKEN',str(verify))
        self.assertNotIn('KBCS_READ_APP_PRIVATE_KEY',str(verify))
        self.assertNotIn('KBCS_ANALYSIS_WRITE_TOKEN',str(verify))
        self.assertEqual(verify['steps'][-1]['env']['KBCS_PUBLISH'],'false')
        self.assertEqual(len([step for step in verify['steps'] if step.get('uses','').startswith('actions/download-artifact')]),3)
        self.assertNotIn('KBCS_READ_APP_PRIVATE_KEY',str(build['jobs']['publish']))
        self.assertNotIn('KBCS_ANALYSIS_WRITE_TOKEN',str(build))
        self.assertIn('tests',analysis['jobs']['analyze']['needs'])
        for n in ('tests','analyze'):self.assertIn("needs.arrival.outputs.build_id != ''",analysis['jobs'][n]['if'])
        for n in ('phone','build','verify','publish'):self.assertIn("needs.prepare.outputs.build_id != ''",build['jobs'][n]['if'])
        stages=[step.get('run','').split()[-1] for step in analysis['jobs']['arrival']['steps'] if step.get('run','').startswith('node .github/scripts/secure-ci.mjs ')]
        self.assertEqual(stages,['analysis-arrival-bootstrap','analysis-arrival','analysis-arrival-revoke'])
    def test_public_analyzer_lane_default_off_and_no_private_source_bootstrap(self):
        analysis=dict(self.docs())['native-analysis.yml']
        for name in ('arrival','tests','analyze'):
            cond=analysis['jobs'][name]['if']
            self.assertIn("KBCS_PUBLIC_ANALYSIS_TOOL_MODE != 'verify'",cond)
            self.assertIn("KBCS_PUBLIC_ANALYSIS_TOOL_MODE != 'checkpoint'",cond)
        for name in ('public-arrival','public-tests','public-analyze'):
            job=analysis['jobs'][name];cond=job['if']
            self.assertIn("KBCS_PUBLIC_ANALYSIS_TOOL_MODE == 'verify'",cond)
            self.assertIn("KBCS_PUBLIC_ANALYSIS_TOOL_MODE == 'checkpoint'",cond)
            body=str(job)
            self.assertNotIn('KBCS_READ_APP_PRIVATE_KEY',body)
            self.assertNotIn('KBCS_DEV_SOURCE_SHA',body)
            self.assertNotIn('KBCS_ANALYSIS_WRITE_TOKEN',body)
            self.assertNotIn('actions/upload-artifact',body)
            self.assertNotIn('analysis-arrival-bootstrap',body)
            for step in job['steps']:
                env=step.get('env',{});action=(step.get('run','').split() or [''])[-1]
                keys={k for k in env if k in ('KBCS_PUBLIC_DEV_WRITE_PEM','KBCS_PUBLIC_APK_READ_PEM')}
                if action=='acquire':self.assertEqual(keys,{'KBCS_PUBLIC_APK_READ_PEM'})
                elif action in ('restore','publish'):self.assertEqual(keys,{'KBCS_PUBLIC_DEV_WRITE_PEM'})
                else:self.assertFalse(keys)
                if action in ('plan','compute','finish','cleanup'):
                    self.assertFalse(any('secrets.' in v or 'github.token' in v for v in env.values()))
        job=analysis['jobs']['public-analyze']
        self.assertIn("KBCS_PUBLIC_ANALYSIS_POLICY == 'owner-reviewed-sliced-nonproduction-v2'",job['if'])
        self.assertFalse(any('secrets.' in v or 'github.token' in v for v in job['env'].values()))
        phases=[s for s in job['steps'] if s.get('run','').startswith('node .github/scripts/public-analysis.mjs ')]
        commands=[s['run'].split()[-1] for s in phases]
        self.assertEqual(commands,['cache','network-preflight','prepare','acquire','plan','restore']+['compute','publish']*16+['finish','cleanup'])
        for n in range(1,17):
            idx=f'{n:02d}';prev='restore' if n==1 else f'publish{n-1:02d}'
            compute=next(s for s in phases if s.get('id')=='compute'+idx)
            publish=next(s for s in phases if s.get('id')=='publish'+idx)
            self.assertEqual(compute['if'],f"steps.{prev}.outputs.state == 'ready'")
            self.assertEqual(publish['if'],f"steps.compute{idx}.outputs.state == 'pending'")
            self.assertEqual(set(publish['env']),{'KBCS_PUBLIC_DEV_WRITE_PEM','KBCS_PRIVATE_RELEASE_TARGET_SHA','KBCS_PUBLIC_READ_TOKEN'})
        self.assertEqual(analysis['jobs']['public-tests']['cache-mode'],'write')
        self.assertEqual(analysis['jobs']['public-analyze']['cache-mode'],'read')
        self.assertEqual(analysis['jobs']['public-analyze']['environment'],'kbcs-analysis-write')
        self.assertIn('public-tests',analysis['jobs']['public-analyze']['needs'])

    def test_direct_platform_jobs_keep_protected_environment_and_identical_build_steps(self):
        docs=dict(self.docs())
        top=docs['build.yml']
        legacy=docs['build-platform.yml']['jobs']['build']
        build=top['jobs']['build']
        self.assertNotIn('uses',build)
        self.assertNotIn('secrets',build)
        self.assertNotIn('with',build)
        self.assertEqual(build['environment'],'kbcs-build-compile')
        self.assertEqual(build['runs-on'],'${{ matrix.runner }}')
        self.assertEqual(build['permissions'],{'contents':'read'})
        self.assertEqual(build['cache-mode'],'none')
        self.assertEqual(build['timeout-minutes'],legacy['timeout-minutes'])
        self.assertEqual(build['env'],{
            'KBCS_REQUESTED_VERSION':'${{ needs.prepare.outputs.version }}',
            'KBCS_EXPECTED_BUILD_ID':'${{ needs.prepare.outputs.build_id }}'})
        self.assertEqual(build['needs'],['prepare','phone'])
        self.assertEqual(build['strategy']['matrix']['include'],[
          {'platform':'windows-x64','runner':'windows-2022','target':'x86_64-pc-windows-gnullvm'},
          {'platform':'macos-arm64','runner':'macos-15','target':'aarch64-apple-darwin'},
          {'platform':'macos-x64','runner':'macos-15-intel','target':'x86_64-apple-darwin'}])
        def replace(x):
            if isinstance(x,str):
                for a,b in [('inputs.platform','matrix.platform'),('inputs.target','matrix.target'),('inputs.version','needs.prepare.outputs.version')]:
                    x=x.replace(a,b)
                return x
            if isinstance(x,list):return [replace(y) for y in x]
            if isinstance(x,dict):return {k:replace(v) for k,v in x.items()}
            return x
        self.assertEqual(build['steps'],replace(legacy['steps']))
        bootstrap=next(step for step in build['steps'] if step.get('id')=='bootstrap')
        self.assertEqual(set(bootstrap['env']),{'KBCS_DEV_SOURCE_SHA','KBCS_READ_APP_ID','KBCS_READ_INSTALLATION_ID',
          'KBCS_READ_APP_PRIVATE_KEY','KBCS_PUBLIC_READ_TOKEN'})
        self.assertTrue(all(v.startswith('${{ secrets.') for k,v in bootstrap['env'].items() if k!='KBCS_PUBLIC_READ_TOKEN'))
        for name in ('prepare','phone','verify'):
            self.assertEqual(top['jobs'][name]['environment'],build['environment'])
        self.assertEqual(top['jobs']['publish']['environment'],'kbcs-release-publish')

    def test_real_zipfile_layout_and_all_platform_format(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'fixture.zip'
            for platform in AUDIT.ALLOW:
                makezip(p,platform)
                AUDIT.verify(p,platform,'0.1.76')
                # Same archive entry bytes, names, CRC; non-binary content must still fail.
                makezip(p,platform,lambda z,i,data: CANARY if i.filename.endswith(('kbcs.exe','/MacOS/kbcs')) else data)
                with self.assertRaises(ValueError):AUDIT.verify(p,platform,'0.1.76')
                makezip(p,platform)
                with zipfile.ZipFile(p,'a') as z:z.writestr('.source-canary',CANARY)
                with self.assertRaises(ValueError):AUDIT.verify(p,platform,'0.1.76')
    def test_metadata_and_container_hidden_bytes(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'fixture.zip'
            for mode in ('archive-comment','entry-comment','entry-extra','prefix','suffix','orphan-local'):
                def mutate(z,i,raw):
                    if mode=='archive-comment':z.comment=CANARY
                    if mode=='entry-comment' and i.filename=='kbcs.exe':i.comment=CANARY
                    if mode=='entry-extra' and i.filename=='kbcs.exe':i.extra=struct.pack('<HH',0xbeef,len(CANARY))+CANARY
                    return raw
                makezip(p,'windows-x64',mutate)
                data=p.read_bytes()
                if mode=='prefix':p.write_bytes(CANARY+data)
                if mode=='suffix':p.write_bytes(data+CANARY)
                if mode=='orphan-local':
                    cd,=struct.unpack_from('<I',data,len(data)-6)
                    extra=struct.pack('<4s5H3I2H',b'PK\x03\x04',20,0,0,0,0,zlib.crc32(CANARY),len(CANARY),len(CANARY),1,0)+b'x'+CANARY
                    data=bytearray(data[:cd]+extra+data[cd:]);struct.pack_into('<I',data,len(data)-6,cd+len(extra));p.write_bytes(data)
                with self.assertRaises(ValueError,msg=mode):AUDIT.verify(p,'windows-x64','0.1.76')
    def test_hidden_bytes_in_deflate_members_and_extra_binary_plist_fields(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'fixture.zip'
            makezip(p,'windows-x64')
            data=p.read_bytes()
            with zipfile.ZipFile(p) as z:entries=z.infolist()
            first=entries[0];cd,=struct.unpack_from('<I',data,len(data)-6)
            nlen,xlen=struct.unpack_from('<HH',data,26)
            insert=30+nlen+xlen+first.compress_size
            x=bytearray(data[:insert]+CANARY+data[insert:])
            struct.pack_into('<I',x,18,first.compress_size+len(CANARY))
            pos=cd+len(CANARY)
            struct.pack_into('<I',x,pos+20,first.compress_size+len(CANARY))
            for i,e in enumerate(entries):
                n,extra,comment=struct.unpack_from('<HHH',x,pos+28)
                if i:struct.pack_into('<I',x,pos+42,e.header_offset+len(CANARY))
                pos+=46+n+extra+comment
            struct.pack_into('<I',x,len(x)-6,cd+len(CANARY));p.write_bytes(x)
            with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76')
            makezip(p,'windows-x64',lambda z,i,raw:raw+CANARY if i.filename=='kbcs.exe' else raw)
            with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76')
            makezip(p,'windows-x64',lambda z,i,raw:CANARY if i.filename.endswith('.dll') else raw)
            with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76')
            makezip(p,'macos-arm64',lambda z,i,raw:plistlib.dumps(plistlib.loads(raw)|{'extra':CANARY}) if i.filename.endswith('Info.plist') else raw)
            with self.assertRaises(ValueError):AUDIT.verify(p,'macos-arm64','0.1.76')
    def test_duplicate_plist_keys_processing_instruction_entities_and_exact_version(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'fixture.zip'
            def mutate_plist(z,i,raw):
                if not i.filename.endswith('Info.plist'):return raw
                return transform(raw)
            for transform in (
                lambda r:r.replace(b'<key>CFBundleName</key>',b'<key>CFBundleName</key><string>PRIVATE_SOURCE_CANARY</string><key>CFBundleName</key>',1),
                lambda r:r.replace(b'<plist version="1.0">',b'<?canary PRIVATE_SOURCE_CANARY?><plist version="1.0">'),
                lambda r:r.replace(b'<dict>',b'<dict><!-- PRIVATE_SOURCE_CANARY -->',1),
                lambda r:r.replace(b'<dict>',b'<dict><key>bad</key><string><![CDATA[PRIVATE_SOURCE_CANARY]]></string>',1),
                lambda r:r.replace(b'PropertyList-1.0.dtd">',b'PropertyList-1.0.dtd" [ <!ENTITY x "PRIVATE_SOURCE_CANARY"> ]>'),
                lambda r:r+b'<?canary PRIVATE_SOURCE_CANARY?>',
                lambda r:r.replace(b'0.1.76',b'0.1.77'),
            ):
                makezip(p,'macos-arm64',mutate_plist)
                with self.assertRaises(ValueError):AUDIT.verify(p,'macos-arm64','0.1.76')
            # Nested CodeResources dict duplicate independent of Info.plist.
            makezip(p,'macos-arm64',lambda z,i,r:r.replace(b'<key>files2</key>',b'<key>files2</key><string>PRIVATE_SOURCE_CANARY</string><key>files2</key>',1) if i.filename.endswith('/CodeResources') else r)
            with self.assertRaises(ValueError):AUDIT.verify(p,'macos-arm64','0.1.76')
            makezip(p,'macos-arm64')
            with self.assertRaises(ValueError):AUDIT.verify(p,'macos-arm64','0.1.77')
    def test_private_source_revision_inside_format_valid_binary_and_cli_required_context(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'fixture.zip'
            pin='0123456789abcdef'*2+'01234567'
            rawpins=[bytes.fromhex(pin)]
            for text in (pin,pin.upper()):
                rawpins.extend(text.encode(enc) for enc in ('ascii','utf-16-le','utf-16-be'))
            for needle in rawpins:
                def mutate(z,i,raw):
                    if i.filename=='kbcs.exe':
                        raw=bytearray(raw);raw[600:600+len(needle)]=needle
                    return raw
                makezip(p,'windows-x64',mutate)
                AUDIT.verify(p,'windows-x64','0.1.76')
                with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76',pin)
            for platform in AUDIT.ALLOW:
                makezip(p,platform)
                AUDIT.verify(p,platform,'0.1.76',pin)
            with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76','wrong')
            makezip(p,'windows-x64')
            cmd=[sys.executable,str(Path(__file__).with_name('audit-zip.py')),str(p),'windows-x64','0.1.76']
            env=os.environ.copy();env.pop('KBCS_AUDIT_PRIVATE_PIN',None)
            r=subprocess.run(cmd,env=env,capture_output=True);self.assertEqual(r.returncode,1)
            env['KBCS_AUDIT_PRIVATE_PIN']=pin
            r=subprocess.run(cmd,env=env,capture_output=True);self.assertEqual(r.returncode,0)
            self.assertNotIn(pin.encode(),r.stdout+r.stderr)

    def test_traversal_links_duplicates_and_binary_mismatch(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'fixture.zip'
            makezip(p,'windows-x64',lambda z,i,raw: (setattr(i,'external_attr',stat.S_IFLNK<<16) or raw) if i.filename=='kbcs.exe' else raw)
            with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76')
            for bad in ('../source.rs','KBCS.app/Contents/MacOS/kbcs','kbcs.exe'):
                makezip(p,'windows-x64')
                with zipfile.ZipFile(p,'a') as z,warnings.catch_warnings():
                    warnings.simplefilter('ignore');z.writestr(bad,CANARY)
                with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76')
            for platform in ('macos-arm64','macos-x64'):
                other='macos-x64' if platform=='macos-arm64' else 'macos-arm64'
                makezip(p,other)
                with self.assertRaises(ValueError):AUDIT.verify(p,platform,'0.1.76')
            makezip(p,'windows-x64',lambda z,i,raw:pe(True) if i.filename=='kbcs.exe' else raw)
            with self.assertRaises(ValueError):AUDIT.verify(p,'windows-x64','0.1.76')

if __name__=='__main__':unittest.main()
