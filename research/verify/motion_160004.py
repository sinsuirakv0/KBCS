"""JP 16.0.4 ARM64の原本SOとKBCSの姿勢・描画データを比較する。"""

import argparse
import ctypes as c
import hashlib
import json
import os
from pathlib import Path
import re
import struct
import sys

SHA = "5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e"
i32 = c.c_int32
u32 = c.c_uint32
Q = struct.Struct("<Q")
PAGE = 4096
CHUNK = 0xb0
DRAW_TEXTURE_SIZE = 819, 1241
DRAW_VERTEX_ORDER = 0, 1, 3, 2
TRACE_SIZE = 22


class PoseInput(c.Structure):
    _fields_ = [
        ("units", i32 * 3),
        *[(key, i32) for key in ("frame", "loop", "anchor", "facing")],
        ("config", i32 * 6), ("root_override", i32), ("root", c.c_double * 5),
    ]


class Part(c.Structure):
    _fields_ = [("cells", i32 * 13)]


class Cut(c.Structure):
    _fields_ = [(key, i32) for key in ("x", "y", "width", "height")]


class Key(c.Structure):
    _fields_ = [(key, i32) for key in ("frame", "value", "easing", "power")]


class Track(c.Structure):
    _fields_ = [(key, i32) for key in ("part", "property", "loop", "first", "count")]


class Packet(c.Structure):
    _fields_ = [
        ("part", i32), ("cut", i32), ("blend", i32), ("texture", i32), ("opacity", c.c_double),
        ("points", i32 * 8),
    ]


class Geometry(c.Structure):
    _fields_ = [("matrix",c.c_float*6),("points",i32*8)]


class Texture(c.Structure):
    _fields_ = [(name,i32) for name in ("first","count","width","height","whole")]


class Textures(c.Structure):
    _fields_ = [("slots",c.POINTER(Texture)),("count",i32),("direct",i32),("group_zero",i32)]


class Warp(c.Structure):
    _fields_ = [("scale",c.c_float),("y",i32),("alpha",i32)]


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def columns(line, n):
    return [int(v) for v in line.split(",")[:n]]


def lines(text):
    return iter(line for line in text.lstrip("\ufeff").splitlines() if line.strip())


class Motion:
    def __init__(self, cut_text, model_text, animation_text=None):
        source = lines(cut_text)
        for _ in range(3):
            next(source)
        cut_count = int(next(source))
        self.cut_rows = [columns(next(source), 4) for _ in range(cut_count)]
        self.cuts = (Cut * cut_count)(*(Cut(*row) for row in self.cut_rows))
        source = lines(model_text)
        next(source)
        version, self.count = int(next(source)), int(next(source))
        self.model_rows = [columns(next(source), 13) for _ in range(self.count)]
        self.parts = (Part * self.count)(*(Part((i32 * 13)(*row)) for row in self.model_rows))
        self.geometry = (Geometry * self.count)()
        self.textures = None
        self.units = columns(next(source), 3) if version >= 1 else [100, 360, 255]
        self.config = None
        if version >= 3 and int(next(source, "0")) > 0:
            self.config = columns(next(source), 6)
        self.set_animation(animation_text)

    def set_animation(self, text):
        tracks, keys = [], []
        self.last, self.viewer_last, self.cycle = 0, 1, []
        if text:
            source = lines(text)
            next(source)
            version, track_count = int(next(source)), int(next(source))
            for _ in range(track_count):
                part, kind, loop = columns(next(source), 3)
                count = int(next(source))
                track = Track(part, kind, loop, len(keys), count)
                tracks.append(track)
                for _ in range(count):
                    keys.append(Key(*columns(next(source), 4 if version else 3)))
                if count:
                    first, last = keys[track.first].frame, keys[-1].frame
                    self.last = max(self.last, last)
                    self.viewer_last = max(self.viewer_last, last)
                    if loop != -1:
                        self.viewer_last = max(self.viewer_last, first+(last-first)*loop)
                    elif last > first:
                        self.cycle.append(last - first)
        self.tracks = (Track * len(tracks))(*tracks)
        self.keys = (Key * len(keys))(*keys)


class Original:
    memory = 0x20000000
    model = memory + 0x100
    animation = memory + 0x200
    configuration = memory + 0x300
    part_list = memory + 0x10000
    track_list = memory + 0x100000
    key_list = memory + 0x300000
    order = memory + 0x740000
    depth = memory + 0x750000
    textures = memory + 0x780000
    texture = memory + 0x840000
    rects = memory + 0x850000
    heap = memory + 0x900000
    stack = 0x30000000
    stop = 0x60000000

    def __init__(self, game, libm, stubs, instruction_limit=2000000):
        from elftools.elf.elffile import ELFFile
        from unicorn import Uc, UC_ARCH_ARM64, UC_MODE_ARM
        from unicorn import arm64_const as reg

        if digest(game) != SHA:
            raise ValueError("JP 16.0.4 ARM64のlibnative-lib.soのSHA-256が一致しません")
        self.cpu, self.reg = Uc(UC_ARCH_ARM64, UC_MODE_ARM), reg
        self.instruction_limit = instruction_limit
        self.elf_type = ELFFile
        self.load(game, 0x100000)
        libm_symbols = self.load(libm, 0x5000000)
        base = 0x5100000
        self.cpu.mem_map(base, PAGE)
        self.cpu.mem_write(base, stubs.read_bytes())

        def jump(address, target):
            # LDR X16, [PC+8] / BR X16 / 64bitの転送先。
            self.cpu.mem_write(address, bytes.fromhex("5000005800021fd6") + Q.pack(target))

        for address, name in [(0xc59710, "sin"), (0xc59720, "cos"), (0xc59770, "pow")]:
            jump(address, libm_symbols[name])
        for address, offset in [(0xc591c0, 0), (0xc591e0, 0x40), (0xc59330, 0x80),
                                (0xc59780, 0x100), (0xc59210, 0x140), (0xc59270, 0x80)]:
            jump(address, base + offset)
        self.cpu.mem_map(self.memory, 0xb00000)
        self.cpu.mem_map(self.stack, 0x10000)
        self.cpu.reg_write(reg.UC_ARM64_REG_TPIDR_EL0, self.stack)

    def load(self, path, base):
        with path.open("rb") as stream:
            elf = self.elf_type(stream)
            if elf["e_machine"] != "EM_AARCH64":
                raise ValueError(f"ARM64 ELFが必要です: {path}")
            segments = [s for s in elf.iter_segments() if s["p_type"] == "PT_LOAD"]
            size = max(s["p_vaddr"] + s["p_memsz"] for s in segments)
            self.cpu.mem_map(base, (size + PAGE - 1) & -PAGE)
            for segment in segments:
                self.cpu.mem_write(base + segment["p_vaddr"], segment.data())
            for section in elf.iter_sections():
                if section["sh_type"] == "SHT_RELA":
                    for row in section.iter_relocations():
                        if row["r_info_type"] == 1027:
                            self.cpu.mem_write(base+row["r_offset"], Q.pack(base+row["r_addend"]))
            return {sym.name: base + sym["st_value"] for sym in elf.get_section_by_name(".dynsym").iter_symbols()
                    if sym["st_value"]}

    def run(self, address, *args):
        reg = self.reg
        self.cpu.reg_write(reg.UC_ARM64_REG_SP, self.stack+0x8000)
        self.cpu.reg_write(reg.UC_ARM64_REG_LR, self.stop)
        for i, value in enumerate(args):
            self.cpu.reg_write(getattr(reg, f"UC_ARM64_REG_X{i}"), value & ((1 << 64)-1))
        try:
            self.cpu.emu_start(address, self.stop, count=self.instruction_limit)
        except self.error as error:
            registers = {i: hex(self.cpu.reg_read(getattr(reg, f"UC_ARM64_REG_X{i}"))) for i in range(28)}
            pc = self.cpu.reg_read(reg.UC_ARM64_REG_PC)
            raise ValueError(f"{error} ({pc:08x}) {registers}") from error
        pc = self.cpu.reg_read(reg.UC_ARM64_REG_PC)
        if pc != self.stop:
            raise ValueError(f"原本の命令実行上限: {pc:08x}")
        return c.c_int32(self.cpu.reg_read(reg.UC_ARM64_REG_W0)).value

    def write_model(self, motion):
        motion.geometry = (Geometry * motion.count)()
        data = bytearray(motion.count * CHUNK)
        for i, row in enumerate(motion.model_rows):
            p = i*CHUNK
            for field, offset in enumerate((0x1c,0x24,0x2c,0x34,0x3c,0x40,0x4c,0x50,0x5c,0x68,0x74,0x7c,0x8c)):
                struct.pack_into("<i", data, p+offset, row[field])
        self.cpu.mem_write(self.part_list, bytes(data))
        self.cpu.mem_write(self.model, bytes(0x80))
        self.cpu.mem_write(self.model+0x10, struct.pack("<QQQ", self.textures,self.part_list,self.part_list+len(data)))
        self.cpu.mem_write(self.model+0x30, Q.pack(self.order))
        self.cpu.mem_write(self.model+0x48, Q.pack(self.depth))
        self.cpu.mem_write(self.model+0x60, struct.pack("<iii", *motion.units))
        specs = motion.textures
        self.draw_slots = [(0,len(motion.cuts),*DRAW_TEXTURE_SIZE,0)] if not specs else [
            (t.first,t.count,t.width,t.height,t.whole) for t in specs.slots[:specs.count]]
        for i,(first,count,width,height,whole) in enumerate(self.draw_slots):
            texture=self.texture+i*0x100
            self.cpu.mem_write(texture+0x30,struct.pack("<2i",width,height))
            self.cpu.mem_write(texture+0x48,Q.pack(texture))
            self.cpu.mem_write(texture+0x58,struct.pack("<2Q",self.rects+first*16,self.rects+(first+count)*16))
            self.cpu.mem_write(texture+0x8c,bytes([whole]))
        if specs:
            self.cpu.mem_write(self.textures,b"".join(struct.pack("<2Q",self.texture+i*0x100,0) for i in range(specs.count)))
            if specs.direct>=0:
                self.cpu.mem_write(self.model,Q.pack(self.texture+specs.direct*0x100))
            self.cpu.mem_write(self.model+0x6d,bytes([specs.group_zero]))
        else:
            self.cpu.mem_write(self.textures, struct.pack("<QQ", self.texture,0)*4096)
        self.cpu.mem_write(self.rects, bytes(motion.cuts))
        self.cut_count = len(motion.cuts)

    def write_animation(self, motion):
        tracks = b"".join(struct.pack("<iiiiQ16x", t.part,t.property,t.loop,t.count,self.key_list+t.first*16)
                          for t in motion.tracks)
        self.cpu.mem_write(self.animation, struct.pack("<Q16xi", self.track_list,len(motion.tracks)))
        if tracks:
            self.cpu.mem_write(self.track_list, tracks)
            self.cpu.mem_write(self.key_list, bytes(motion.keys))

    def pose(self, motion, frame, facing, use_anchor, raw=False, flags=0):
        self.cpu.mem_write(self.memory, Q.pack(self.heap))
        self.cpu.mem_write(self.model+0x6c, bytes([int(facing<0)]))
        self.run(0x46facc, self.model, self.animation, frame, 0, 1, flags)
        states = self.cpu.mem_read(self.part_list, motion.count*CHUNK)
        order = self.cpu.mem_read(self.order,motion.count*4)
        if not raw:
            order=struct.unpack(f"<{motion.count}i",order)
        if use_anchor and motion.config:
            index, _, x, y, *_ = motion.config
            self.run(0x46ea9c, self.part_list+max(0,index)*CHUNK, self.model, x,y,self.configuration)
            anchor = struct.unpack("<ii",self.cpu.mem_read(self.configuration,8))
        else:
            anchor = [0,0]
        return states, order, anchor

    def packets(self, motion, states, order, anchor):
        blend = 0
        packets = []
        for part in order:
            p = part * CHUNK
            group = c.c_int32(sum(struct.unpack_from("<2i",states,p+0x24))).value
            cut = c.c_int32(sum(struct.unpack_from("<2i",states,p+0x2c))).value
            if group == -1:
                continue
            if motion.textures:
                specs = motion.textures
                texture = specs.direct if specs.direct >= 0 else 0 if specs.group_zero else group
                if not 0 <= texture < specs.count:
                    continue
                first, count, _, _, whole = self.draw_slots[texture]
            else:
                texture, first, count, whole = 0, 0, self.cut_count, 0
            candidate, = struct.unpack_from("<i",states,p+0x8c)
            if 0 <= candidate < 4:
                blend = candidate
            alpha, = struct.unpack_from("<i",states,p+0x80)
            alpha = int(c.c_int32(255*alpha).value / motion.units[2])
            if not alpha or (not whole and not 0 <= cut < count):
                continue
            corners = struct.unpack_from("<8i",states,p+0x90)
            points = [c.c_int32(value-anchor[j%2]).value for j,value in enumerate(corners)]
            packets.append((part, -1 if whole else first+cut, blend, alpha, points, texture))
        return packets

    def capture_draws(self):
        from unicorn import UC_HOOK_CODE

        self.draws = []
        self.draw_context = self.memory + 0x400
        graphics = self.draw_context + 0x100
        renderer = self.memory + 0x800
        batches = self.memory + 0x760000
        self.cpu.mem_write(self.draw_context, Q.pack(graphics))
        self.cpu.mem_write(self.draw_context+0x40,struct.pack("<4i",255,255,255,255))
        self.cpu.mem_write(graphics,struct.pack("<4Q",batches,batches,batches+0x20000,renderer))
        # 原本の色付き頂点を収集し、GPU用コンテナへの書き込みだけを止める。
        self.cpu.mem_write(0x55d0f0, bytes.fromhex("e0031faa c0035fd6"))

        def capture(cpu, address, size, user_data):
            vertices = cpu.reg_read(self.reg.UC_ARM64_REG_X1)
            blend = cpu.mem_read(graphics + 0x54, 4)
            alpha = cpu.mem_read(graphics + 0x64, 4)
            texture, = struct.unpack("<Q",cpu.mem_read(graphics+0x30,8))
            self.draws.append(bytes(blend + alpha + struct.pack("<i",(texture-self.texture)//0x100)
                                    + cpu.mem_read(vertices,128)))

        self.cpu.hook_add(UC_HOOK_CODE, capture, begin=0x55d0f0, end=0x55d0f0)

    def draw_geometry(self, order, anchor):
        self.draws.clear()
        self.cpu.mem_write(self.memory + 0x500 + 0x08, Q.pack(self.memory + 0x760000))
        self.cpu.mem_write(self.memory + 0x500 + 0x54, bytes(20))
        for part in order:
            self.run(0x46e8f8, self.part_list + part * CHUNK, self.model, self.draw_context, -anchor[0], -anchor[1])
        return self.draws

    def triangle_indices(self):
        first, second = struct.unpack("<2i", self.cpu.mem_read(0x2c4498, 8))
        return [DRAW_VERTEX_ORDER[index] for index in (0, 1, first, second, first, 1)]


class Kbcs:
    def __init__(self, library):
        self.library = c.CDLL(str(library.resolve()))
        self.library.kbcs_core_motion_lengths.argtypes = [c.POINTER(Track),i32,c.POINTER(Key),i32,c.POINTER(i32)]
        self.library.kbcs_verify_native_trace.argtypes = [
            c.c_void_p,c.c_void_p,i32,i32,i32,c.POINTER(i32),c.POINTER(i32),
            c.POINTER(Packet),i32,c.POINTER(i32),
        ]
        self.library.kbcs_verify_pose_textures.argtypes = [
            c.POINTER(PoseInput), c.POINTER(Part), i32, c.POINTER(Cut),i32,
            c.POINTER(Track),i32,c.POINTER(Key),i32,c.POINTER(Textures),c.POINTER(Geometry),
            c.POINTER(Packet),c.POINTER(i32),c.POINTER(i32),
        ]
        self.library.kbcs_verify_tracks.argtypes = [c.POINTER(PoseInput),c.POINTER(Part),i32,
                                                   c.POINTER(Track),i32,c.POINTER(Key),i32,c.POINTER(i32)]

    def pose(self, motion, frame, facing, use_anchor, repeat=False, raw=False, root=None):
        req = PoseInput((i32*3)(*motion.units),frame,repeat,int(bool(use_anchor and motion.config)),facing,
                        (i32*6)(*(motion.config or [0]*6)))
        if root:
            req.root_override, values = root
            req.root[:] = values
        count = motion.count
        result, written, trace = (Packet*count)(), i32(), (i32*(count*TRACE_SIZE))()
        status = self.library.kbcs_verify_pose_textures(c.byref(req),motion.parts,count,motion.cuts,len(motion.cuts),
            motion.tracks,len(motion.tracks),motion.keys,len(motion.keys),motion.textures,motion.geometry,
            result,c.byref(written),trace)
        if status:
            raise ValueError(f"KBCS姿勢の状態コード: {status}")
        if raw:
            return result, written.value, trace
        packets = [(p.part,p.cut,p.blend,round(p.opacity*255),list(p.points),p.texture) for p in result[:written.value]]
        return packets, trace


def compare_fast(native,kbcs,motion,frame,facing):
    states, order, anchor = native.pose(motion,frame,facing,True,raw=True)
    packets, written, trace = kbcs.pose(motion,frame,facing,True,raw=True)
    parts=(c.c_uint8*len(states)).from_buffer(states)
    ordering=(i32*motion.count).from_buffer(order)
    found=i32()
    flags=kbcs.library.kbcs_verify_native_trace(parts,ordering,motion.count,len(motion.cuts),
        motion.units[2],(i32*2)(*anchor),trace,packets,written,c.byref(found))
    return found.value,flags


def compare(native, kbcs, motion, frame, facing, anchored, repeat=False, draw=False, root=None):
    at = frame % (motion.viewer_last+1) if repeat else frame
    states, order, point = native.pose(motion,at,facing,anchored)
    expected = native.packets(motion,states,order,point)
    actual, trace = kbcs.pose(motion,frame,facing,anchored,repeat,root=root)
    mismatch = {}
    if actual != expected:
        pairs = next(((left,right) for left,right in zip(actual,expected) if left!=right),None)
        mismatch["packets"] = [len(actual),len(expected),pairs]
    if draw:
        geometry = []
        for _,cut,blend,alpha,points,texture in actual:
            _,_,width,height,_ = native.draw_slots[texture]
            x, y, w, h = motion.cut_rows[cut] if cut>=0 else (0,0,width,height)
            uv = ((x,y),(x,y+h),(x+w,y+h),(x+w,y))
            channel=c.c_float(i32(255*alpha).value).value/65025
            color=(channel,channel,channel,c.c_float(alpha).value/255)
            vertices=[component for i in DRAW_VERTEX_ORDER
                      for component in (*points[2*i:2*i+2],uv[i][0]/width,uv[i][1]/height,*color)]
            geometry.append(struct.pack("<3i32f", blend, alpha, texture, *vertices))
        original = native.draw_geometry(order, point)
        if original != geometry:
            mismatch["geometry"] = [len(original),len(geometry),next(
                (index for index, pair in enumerate(zip(original,geometry)) if pair[0] != pair[1]),None)]
    for i in range(motion.count):
        start = i*CHUNK
        parent = c.c_int32(sum(struct.unpack_from("<2i",states,start+0x1c))).value
        sx,sy,alpha = [struct.unpack_from("<i",states,start+offset)[0] for offset in [0x60,0x6c,0x80]]
        actual_state = trace[i*TRACE_SIZE:(i+1)*TRACE_SIZE]
        flip, = struct.unpack_from("<i",states,start+0x88)
        group = i32(sum(struct.unpack_from("<2i",states,start+0x24))).value
        cut = i32(sum(struct.unpack_from("<2i",states,start+0x2c))).value
        state = [parent,sx,sy,alpha,flip,group,cut,int(i32(255*alpha).value/motion.units[2])]
        if actual_state[:4]+actual_state[18:] != state:
            mismatch.setdefault("state", [i,actual_state[:4]+actual_state[18:],state])
        matrix = struct.unpack_from("<6i",states,start+4)
        if tuple(actual_state[4:10]) != matrix:
            mismatch.setdefault("matrix", [i,actual_state[4:10],matrix])
        vertices = struct.unpack_from("<8i",states,start+0x90)
        if tuple(actual_state[10:18]) != vertices:
            mismatch.setdefault("vertices", [i,actual_state[10:18],vertices])
    return expected,mismatch


def run_fixture(args,native,kbcs):
    data = json.loads(args.fixture.read_text(encoding="utf-8-sig"))
    differences = []
    checked, packets_checked = 0, 0
    for case in data["cases"]:
        inputs = case["input"]
        motion = Motion(inputs["cut"],inputs["model"],inputs["animation"])
        native.write_model(motion)
        native.write_animation(motion)
        for vector in case["vectors"]:
            frame, facing, repeat = vector["frame"],vector["facing"],vector["loop"]
            packets,mismatch = compare(native,kbcs,motion,frame,facing,True,repeat,draw=True)
            checked += 1
            packets_checked += len(packets)
            if mismatch:
                differences.append([case["stem"],frame,facing,repeat,mismatch])
            vector["packets"] = [dict(part=p,cut=c,blend=b,opacity=a/255,points=v) for p,c,b,a,v,_ in packets]
    indices = native.triangle_indices()
    print(json.dumps({"frames":checked,"packets":packets_checked,"triangleIndices":indices,
                      "casesWithDifferences":len(differences),"fixtureDifferences":differences[:15]},ensure_ascii=False))
    if args.output and not differences:
        data.update(reference="JP 16.0.4 ARM64 (Unicorn + Android SDK libm)",nativeSha256=SHA,
                    libmSha256=digest(args.libm), triangleIndices=indices)
        args.output.write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),encoding="utf-8-sig")
    return int(bool(differences))


def run_boundaries(native, kbcs):
    motion = Motion(
        "[imgcut]\n0\ntextures\n2\n0,0,11,19\n4,3,27,31\n",
        "[mamodel]\n1\n3\n-1,0,0,0,0,0,1,2,100,100,0,255,2\n"
        "0,1,0,1,7,11,0,0,100,100,0,255,7\n1,-1,-2,0,13,0,0,0,100,100,0,255,0\n100,360,255\n",
        "[maanim]\n1\n7\n0,2,1\n4\n0,0,1,0\n1,-1,1,0\n2,77,1,0\n3,0,1,0\n"
        "0,4,1\n4\n0,3,1,0\n1,80,1,0\n2,110,1,0\n3,11,1,0\n"
        "1,12,1\n4\n0,300,1,0\n1,-120,1,0\n2,0,1,0\n3,600,1,0\n"
        "1,13,1\n2\n0,0,1,0\n2,1,1,0\n"
        "2,5,-1\n3\n-3,-42,3,0\n-3,-50,3,0\n7,25,1,0\n"
        "1,11,-1\n4\n-5,0,2,0\n4,-30,0,0\n1,137,2,-2\n17,45,1,0\n"
        "2,4,3\n3\n-4,-2147483648,0,0\n-2,2147483647,4,0\n19,17,1,0\n",
    )
    atlases = (Texture*2)(Texture(0,1,64,65,0),Texture(1,1,83,59,0))
    drawable = 0
    for whole,direct,group_zero in ((0,-1,0),(1,-1,0),(1,1,0),(0,-1,1)):
        atlases[1].whole = whole
        motion.textures = Textures(atlases,2,direct,group_zero)
        native.write_model(motion)
        native.write_animation(motion)
        for frame in (-9,-4,-1,0,1,2,3,4,7,17,19,22,29,43,65,66):
            for facing in (1,-1):
                packets, differences = compare(native,kbcs,motion,frame,facing,False,draw=True)
                if differences:
                    raise AssertionError((whole,direct,group_zero,frame,facing,differences))
                drawable += len(packets)

    motion.textures = Textures(atlases,2,-1,0)
    native.write_model(motion)
    tracks = motion.tracks
    req = PoseInput((i32*3)(*motion.units))
    req.facing = 1
    traces = 0
    for frame in (-9,-4,0,1,2,3,4,7,19,22,43,66):
        req.frame = frame
        for count in range(1,len(tracks)+1):
            motion.tracks = (Track*count)(*tracks[:count])
            native.write_animation(motion)
            states,_,_ = native.pose(motion,frame,1,False,flags=2)
            got = (i32*(14*motion.count))()
            if kbcs.library.kbcs_verify_tracks(c.byref(req),motion.parts,motion.count,tracks,count,
                                                 motion.keys,len(motion.keys),got):
                raise AssertionError((frame,count,"track status"))
            for part in range(motion.count):
                offset=part*CHUNK
                offsets = ((0x1c,0x20),(0x24,0x28),(0x2c,0x30),(0x34,0x38),
                           (0x3c,0x44),(0x40,0x48),(0x4c,0x54),(0x50,0x58))
                expected = [i32(sum(struct.unpack_from('<i',states,offset+x)[0] for x in pair)).value
                            for pair in offsets]
                expected += [struct.unpack_from('<i',states,offset+x)[0] for x in (0x64,0x70)]
                expected += [i32(sum(struct.unpack_from('<2i',states,offset+0x74))).value]
                expected += [struct.unpack_from('<i',states,offset+0x84)[0],states[offset+0x88],states[offset+0x8a]]
                assert got[14*part:14*(part+1)] == expected, (frame,count,part,got[14*part:14*(part+1)],expected)
                traces += 1
    motion.tracks = tracks
    motion.textures = None
    native.write_model(motion)
    native.write_animation(motion)
    root_checks = 0
    for root in ((1,(1.0,-1.03,2.04,18.75,-81.0)),(1,(0.63,0.89,1.74,-96.0,628.0)),
                 (2,(-578,1674,0,0,0)),(2,(1923,-808,0,0,0))):
        mode,(magnification,x,y,degrees,opacity) = root
        part=native.part_list
        if mode==1:
            scale=c.c_float(c.c_float(magnification).value*motion.units[0]).value
            sx,sy=(int(c.c_float(scale*c.c_float(value).value).value) for value in (x,y))
            angle=int(c.c_float(c.c_float(c.c_float(degrees).value*motion.units[1]).value / 360).value)
            raw=int(c.c_float(c.c_float(c.c_float(opacity).value*motion.units[2]).value / 255).value)
        else:
            sx,sy=(int(i32(motion.model_rows[0][8+i]*value).value/1000) for i,value in enumerate((magnification,x)))
            angle,raw=motion.model_rows[0][10:12]
        native.run(0x46eb10,part,sx,sy)
        native.run(0x46eb08,part,angle)
        native.run(0x46eb00,part,raw)
        for frame in (0,1,3):
            for facing in (1,-1):
                _, differences = compare(native,kbcs,motion,frame,facing,False,draw=True,root=root)
                assert not differences,(root,frame,facing,differences)
                root_checks += 1
    print(json.dumps(dict(boundaryPoses=128,tracksApplied=traces,drawCalls=drawable,rootOverrides=root_checks,
                          warpCases=run_warp_boundaries(native,kbcs))))


def run_warp_boundaries(native,kbcs):
    import random

    rng=random.Random(160004)
    native.cpu.mem_write(native.model+0x20,Q.pack(native.part_list+CHUNK))
    native.cpu.mem_write(native.order,bytes(4))
    native.cpu.mem_write(native.part_list,bytes(CHUNK))
    native.cpu.mem_write(native.stack+0x8000,bytes(8))
    evaluate=kbcs.library.kbcs_core_warp_packets
    evaluate.argtypes=[c.POINTER(Warp),c.POINTER(i32),c.POINTER(i32),c.POINTER(Packet),i32,c.POINTER(Packet)]
    skipped=0
    for _ in range(128):
        warp=Warp(rng.choice([0,.1,.963,1.,1.02,2.26]),rng.choice([-350,-73,0,20]),
                  rng.choice([-300,-1,0,1,32,127,255,420]))
        base=rng.choice([-300,-1,0,1,2,32,128,255,410])
        anchor=[rng.randrange(-500,500) for _ in range(4)]
        origin=[rng.randrange(-10000,10000),rng.randrange(-2000,2000)]
        points=[rng.randrange(-1000,1000) for _ in range(8)]
        native.cpu.mem_write(native.model+0x68,struct.pack('<i',255))
        native.cpu.mem_write(native.part_list+0x80,struct.pack('<i',base))
        native.cpu.mem_write(native.part_list+0x90,struct.pack('<8i',*points))
        native.cpu.reg_write(native.reg.UC_ARM64_REG_S0,struct.unpack('<I',struct.pack('<f',warp.scale))[0])
        native.draws.clear()
        native.run(0x46c1e8,native.draw_context,native.model,origin[0]-anchor[0],origin[1]-anchor[3]+warp.y,
                   anchor[2],anchor[3],warp.alpha,0)
        actual=Packet()
        packet=Packet(0,0,0,0,base/255,(i32*8)(*points))
        assert evaluate(c.byref(warp),(i32*4)(*anchor),(i32*2)(*origin),c.byref(packet),1,c.byref(actual))==0
        combined=round(actual.opacity*255)
        assert len(native.draws)==int(combined!=0),(base,warp.alpha,combined)
        if not combined:
            skipped+=1
            continue
        _, alpha, _ = struct.unpack_from('<3i',native.draws[0])
        coords=[struct.unpack_from('<2f',native.draws[0],12+i*32) for i in range(4)]
        assert alpha==combined and coords==[tuple(actual.points[i*2:i*2+2]) for i in DRAW_VERTEX_ORDER]
    return dict(total=128,omitted=skipped)


def run_corpus(args,native,kbcs):
    directory = args.assets
    sources = sorted(directory.glob("*.mamodel"))
    stats = dict(models=len(sources),checkedModels=0,clips=0,frames=0,parts=0,packets=0,
                 packetDiffs=0,matrixDiffs=0,stateDiffs=0,clockDiffs=0,errors=0,missingCut=0,emptyModel=0,examples=[])
    stems = {p.stem for p in sources}
    animations = {}
    for path in directory.glob("*.maanim"):
        if path.stem in stems:
            animations.setdefault(path.stem,[]).append(path)
        elif path.stem[:-2] in stems and path.stem[-2:].isdigit():
            animations.setdefault(path.stem[:-2],[]).append(path)
    for index,path in enumerate(sources):
        if index < args.start_index or index % args.shards != args.shard or not re.search(args.select,path.stem):
            continue
        if not path.stat().st_size:
            stats["emptyModel"]+=1
            continue
        image = path.with_suffix(".imgcut")
        if not image.exists():
            # 末尾のモデル番号を共有アトラス名から分離する。
            image=directory/(re.sub(r"(?<=[a-z])\d+$","",path.stem)+".imgcut")
        if not image.exists():
            stats["missingCut"]+=1
            if len(stats["examples"])<35:
                stats["examples"].append([path.name,"imgcutなし"])
            continue
        motion = Motion(image.read_text(encoding="utf-8-sig"),path.read_text(encoding="utf-8-sig"))
        native.write_model(motion)
        stats["checkedModels"]+=1
        for clip in [None,*sorted(animations.get(path.stem,[]))]:
            motion.set_animation(clip.read_text(encoding="utf-8-sig") if clip else None)
            native.write_animation(motion)
            stats["clips"]+=1
            expected = [native.run(address,native.animation) for address in (0x46f0fc,0x46f174)]
            encoded = (i32*2)()
            status = kbcs.library.kbcs_core_motion_lengths(motion.tracks,len(motion.tracks),motion.keys,len(motion.keys),encoded)
            if status or list(encoded)!=expected:
                stats["clockDiffs"]+=1
                print(json.dumps([path.name,clip.name if clip else None,"clock",expected,list(encoded),status]),flush=True)
            if args.frames=="clocks":
                continue
            options = {0,motion.viewer_last,max(0,motion.viewer_last//2)}
            if args.frames=="all":
                options = set(range(motion.viewer_last+1)) if clip else {0}
            if motion.cycle:
                options.update(motion.last + period for period in set(motion.cycle))
            for frame in sorted(options):
                for facing in (1,-1):
                    try:
                        packets, flags = compare_fast(native,kbcs,motion,frame,facing)
                    except (ValueError,RuntimeError, native.error) as error:
                        stats["errors"]+=1
                        if len(stats["examples"])<35:
                            stats["examples"].append([path.name,clip.name if clip else None,frame,facing,str(error)])
                        continue
                    stats["frames"]+=1
                    stats["parts"]+=motion.count
                    stats["packets"]+=packets
                    if flags:
                        for key,flag in [("state",1),("matrix",2),("packet",4)]:
                            stats[key+"Diffs"]+=bool(flags&flag)
                        if len(stats["examples"])<35:
                            _,diff=compare(native,kbcs,motion,frame,facing,True)
                            example=[path.name,clip.name if clip else None,frame,facing,diff]
                            stats["examples"].append(example)
                            print(json.dumps(example,ensure_ascii=False),flush=True)
        if stats["checkedModels"]%100==0:
            print(json.dumps({key:value for key,value in stats.items() if key!="examples"}),flush=True)
    print(json.dumps(stats,ensure_ascii=False))
    if args.output:
        args.output.write_text(json.dumps(stats,ensure_ascii=False,indent=2),encoding="utf-8-sig")
    return int(any(stats[key] for key in ("packetDiffs","matrixDiffs","stateDiffs","clockDiffs","errors","missingCut")))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    for name in ("binary","libm","stubs","library","python-libs"):
        parser.add_argument("--"+name,type=Path,required=True)
    mode=parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--fixture",type=Path)
    mode.add_argument("--assets",type=Path)
    mode.add_argument("--boundaries",action="store_true")
    parser.add_argument("--select",default=".")
    parser.add_argument("--frames",choices=("sample","all","clocks"),default="sample")
    parser.add_argument("--shard",type=int,default=0)
    parser.add_argument("--shards",type=int,default=1)
    parser.add_argument("--start-index",type=int,default=0)
    parser.add_argument("--output",type=Path)
    parser.add_argument("--dll-dir",type=Path)
    parser.add_argument("--uncapped",action="store_true",help="検証済み素材の命令数制限を解除する")
    args=parser.parse_args()
    dll_dir=os.add_dll_directory(str(args.dll_dir)) if args.dll_dir else None
    sys.path.insert(0,str(args.python_libs))
    from unicorn import UcError
    native=Original(args.binary,args.libm,args.stubs,0 if args.uncapped else 2000000)
    native.error=UcError
    kbcs=Kbcs(args.library)
    if args.fixture:
        native.capture_draws()
        return run_fixture(args,native,kbcs)
    if args.boundaries:
        native.capture_draws()
        return run_boundaries(native,kbcs)
    return run_corpus(args,native,kbcs)


if __name__=="__main__":
    sys.exit(main())
