"""Builds the still life of the scale.

    blender --background --factory-startup --python src/model.py

Writes assets/model/terazi.glb (geometry with named materials; the page supplies the shading),
assets/model/oda.hdr (the lit room the brass reflects) and 1k copies of the CC0 textures from
Poly Haven (weathered_planks, hessian_230, rusty_metal_02).
"""
import math
import os

import bmesh
import bpy
from mathutils import Matrix, Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'model')
TEXTURES = os.environ.get('POLYHAVEN', '')   # folder with the downloaded 2k Poly Haven textures
os.makedirs(OUT, exist_ok=True)

ARM = 2.35      # beam half length
PIVOT = 2.55    # beam height
CHAIN = 1.55    # beam end down to the pan floor

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

MATERIALS = {}


def material(name, color):
    if name not in MATERIALS:
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        bsdf = m.node_tree.nodes['Principled BSDF']
        bsdf.inputs['Base Color'].default_value = (*color, 1)
        MATERIALS[name] = m
    return MATERIALS[name]


BRASS = lambda: material('brass', (0.55, 0.36, 0.13))
IRON = lambda: material('iron', (0.04, 0.04, 0.045))
WOOD = lambda: material('wood', (0.09, 0.04, 0.02))
PAPER = lambda: material('paper', (0.75, 0.66, 0.48))
WAX = lambda: material('wax', (0.28, 0.015, 0.01))
IVORY = lambda: material('ivory', (0.8, 0.72, 0.55))
INK = lambda: material('ink', (0.008, 0.006, 0.006))


def finish(obj, mat, sharp=38):
    mesh = obj.data
    mesh.materials.clear()
    mesh.materials.append(mat)
    for poly in mesh.polygons:
        poly.use_smooth = True
    mesh.set_sharp_from_angle(angle=math.radians(sharp))
    return obj


def make(name, bm, mat, sharp=38):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    return finish(obj, mat, sharp)


def lathe(name, profile, mat, segments=64, sharp=38, uv_scale=0.5):
    """Turn a (radius, height) profile around the vertical axis."""
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    length = [0.0]
    for (r0, z0), (r1, z1) in zip(profile, profile[1:]):
        length.append(length[-1] + math.hypot(r1 - r0, z1 - z0))
    reach = max(r for r, _ in profile)
    rings = []
    for r, z in profile:
        if r <= 1e-4:
            v = bm.verts.new((0, 0, z))
            rings.append([v] * segments)
        else:
            rings.append([bm.verts.new((r * math.cos(a), r * math.sin(a), z))
                          for a in (2 * math.pi * i / segments for i in range(segments))])
    for k in range(len(profile) - 1):
        low, high = rings[k], rings[k + 1]
        for i in range(segments):
            j = (i + 1) % segments
            corners = [(low[i], i, k), (low[j], i + 1, k), (high[j], i + 1, k + 1), (high[i], i, k + 1)]
            unique = []
            for vert, col, row in corners:
                if all(vert is not other for other, _, _ in unique):
                    unique.append((vert, col, row))
            if len(unique) < 3:
                continue
            face = bm.faces.new([c[0] for c in unique])
            for loop, (_, col, row) in zip(face.loops, unique):
                loop[uv].uv = (col / segments * 2 * math.pi * reach * uv_scale, length[row] * uv_scale)
    return make(name, bm, mat, sharp)


def box(name, size, mat, bevel=0.02, center=(0, 0, 0), uv_scale=0.5):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    if bevel:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=3, profile=0.5, affect='EDGES')
    bmesh.ops.translate(bm, vec=center, verts=bm.verts)
    uv = bm.loops.layers.uv.new('UVMap')
    for face in bm.faces:
        n = face.normal
        axis = max(range(3), key=lambda i: abs(n[i]))
        u, v = [i for i in range(3) if i != axis]
        for loop in face.loops:
            loop[uv].uv = (loop.vert.co[u] * uv_scale, loop.vert.co[v] * uv_scale)
    return make(name, bm, mat, 40)


def torus(name, major, minor, mat, around=32, across=10, arc=2 * math.pi, start=0.0):
    """A ring lying in the XZ plane (facing the camera)."""
    bm = bmesh.new()
    closed = abs(arc - 2 * math.pi) < 1e-6
    steps = around if closed else around + 1
    rings = []
    for i in range(steps):
        a = start + arc * i / around
        ring = []
        for j in range(across):
            b = 2 * math.pi * j / across
            r = major + minor * math.cos(b)
            ring.append(bm.verts.new((r * math.cos(a), minor * math.sin(b), r * math.sin(a))))
        rings.append(ring)
    for i in range(around if closed else steps - 1):
        a, b = rings[i], rings[(i + 1) % steps]
        for j in range(across):
            k = (j + 1) % across
            bm.faces.new((a[j], b[j], b[k], a[k]))
    if not closed:
        bm.faces.new(rings[0])
        bm.faces.new(rings[-1])
    return make(name, bm, mat, 60)


def move(obj, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
    """Bake a placement into the mesh so joined groups keep a clean origin."""
    obj.data.transform(Matrix.LocRotScale(Vector(loc), __import__('mathutils').Euler(rot, 'XYZ'), Vector(scale)))
    return obj


def join(name, parts):
    for o in bpy.context.selected_objects:
        o.select_set(False)
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    parts[0].name = name
    parts[0].data.name = name
    return parts[0]


# ---------------------------------------------------------------- the stand

def build_stand():
    parts = [
        box('plinth', (2.3, 1.25, 0.2), WOOD(), 0.05, (0, 0, 0.1)),
        box('plinth_step', (1.95, 1.0, 0.09), WOOD(), 0.035, (0, 0, 0.235)),
    ]
    # a turned brass column: foot, beads, a long taper, the urn that carries the knife edge
    parts.append(move(lathe('column', [
        (0.0, 0.27), (0.62, 0.27), (0.64, 0.31), (0.6, 0.35), (0.4, 0.38), (0.27, 0.43), (0.19, 0.5),
        (0.17, 0.55), (0.24, 0.59), (0.25, 0.63), (0.17, 0.68), (0.115, 0.74), (0.105, 0.9),
        (0.14, 0.93), (0.14, 0.96), (0.095, 1.0), (0.082, 1.7), (0.072, PIVOT - 0.42),
        (0.11, PIVOT - 0.38), (0.11, PIVOT - 0.34), (0.075, PIVOT - 0.3), (0.13, PIVOT - 0.19),
        (0.155, PIVOT - 0.07), (0.14, PIVOT + 0.04), (0.08, PIVOT + 0.13), (0.055, PIVOT + 0.2),
        (0.09, PIVOT + 0.24), (0.1, PIVOT + 0.3), (0.075, PIVOT + 0.36), (0.03, PIVOT + 0.4),
        (0.04, PIVOT + 0.45), (0.055, PIVOT + 0.49), (0.04, PIVOT + 0.535), (0.012, PIVOT + 0.57),
        (0.0, PIVOT + 0.62)], BRASS()), loc=(0, 0.1, 0)))
    # the reading arc the needle swings over, with its ticks
    radius = 1.08
    spread = math.radians(27)
    arc = torus('arc', radius, 0.022, BRASS(), 48, 8, spread * 2, -math.pi / 2 - spread)
    parts.append(move(arc, loc=(0, -0.14, PIVOT)))
    for i in range(-8, 9):
        a = -math.pi / 2 + spread * i / 8
        long = 0.11 if i % 4 == 0 else 0.065
        tick = box('tick%d' % i, (0.012, 0.016, long), INK() if i % 4 else BRASS(), 0.003)
        move(tick, rot=(0, math.pi / 2 - (a + math.pi), 0))
        move(tick, loc=(math.cos(a) * (radius - long / 2), -0.15, PIVOT + math.sin(a) * (radius - long / 2)))
        parts.append(tick)
    for side in (-1, 1):
        a = -math.pi / 2 + side * spread
        end = Vector((math.cos(a) * radius, -0.14, PIVOT + math.sin(a) * radius))
        root = Vector((0, 0.02, 1.2))
        along = end - root
        strut = lathe('strut%d' % side, [(0.0, 0), (0.018, 0), (0.018, along.length), (0.0, along.length)], BRASS(), 10)
        strut.data.transform(Matrix.Translation(root) @ along.to_track_quat('Z', 'Y').to_matrix().to_4x4())
        parts.append(strut)
        knob = lathe('knob%d' % side, [(0, -0.045), (0.035, -0.02), (0.035, 0.02), (0, 0.045)], BRASS(), 16)
        parts.append(move(knob, loc=tuple(end)))
    return join('stand', parts)


# ---------------------------------------------------------------- the beam (origin on the pivot)

def build_beam():
    profile = []
    steps = 60
    for i in range(steps + 1):
        t = i / steps * 2 - 1          # -1 .. 1 along the beam
        r = 0.075 - 0.038 * abs(t) ** 0.8
        for bead, width, height in ((0.0, 0.1, 0.03), (0.86, 0.035, 0.022), (-0.86, 0.035, 0.022),
                                    (0.33, 0.03, 0.012), (-0.33, 0.03, 0.012)):
            if abs(t - bead) < width:
                r += height * math.cos((t - bead) / width * math.pi / 2)
        profile.append((r, t * ARM))
    bar = lathe('bar', [(0.0, -ARM)] + profile + [(0.0, ARM)], BRASS(), 32)
    parts = [move(bar, rot=(0, math.pi / 2, 0))]
    for side in (-1, 1):
        ball = lathe('ball%d' % side, [(0, -0.09), (0.05, -0.075), (0.085, 0), (0.06, 0.06), (0.022, 0.085), (0.04, 0.115), (0, 0.15)], BRASS(), 24)
        move(ball, rot=(0, side * math.pi / 2, 0))
        parts.append(move(ball, loc=(side * (ARM + 0.07), 0, 0)))
        parts.append(move(torus('hook%d' % side, 0.065, 0.018, BRASS(), 24, 8), loc=(side * ARM, 0, -0.085)))
    boss = lathe('boss', [(0, -0.06), (0.17, -0.06), (0.19, -0.035), (0.19, 0.035), (0.17, 0.06), (0.08, 0.075), (0.05, 0.1), (0, 0.11)], BRASS(), 40)
    parts.append(move(boss, rot=(math.pi / 2, 0, 0), loc=(0, -0.09, 0)))
    needle = lathe('needle', [(0, -1.16), (0.012, -1.02), (0.02, -0.9), (0.017, -0.45), (0.045, -0.34), (0.02, -0.22), (0.03, 0), (0, 0.02)], INK(), 12)
    parts.append(move(needle, loc=(0, -0.19, 0), scale=(1, 0.45, 1)))
    return join('beam', parts)


# ---------------------------------------------------------------- one pan (origin on its floor)

def chain(name, top, bottom):
    along = top - bottom
    length = along.length
    count = int(length / 0.082)
    spacing = length / count
    links = []
    turn = along.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    for i in range(count):
        link = torus('%s_%d' % (name, i), 0.036, 0.0105, BRASS(), 14, 6)
        move(link, scale=(0.72, 1, 1.32))
        move(link, rot=(0, 0, 0 if i % 2 else math.pi / 2))
        link.data.transform(Matrix.Translation(bottom + along * ((i + 0.5) / count)) @ turn)
        links.append(link)
    assert spacing > 0
    return links


def build_pan():
    parts = [lathe('dish', [
        (0.0, -0.1), (0.3, -0.105), (0.55, -0.1), (0.8, -0.07), (0.95, -0.025), (1.02, 0.03), (1.055, 0.048),
        (1.06, 0.07), (1.035, 0.082), (1.005, 0.07), (0.985, 0.045), (0.92, 0.012), (0.8, -0.022),
        (0.55, -0.044), (0.3, -0.048), (0.0, -0.05)], BRASS(), 96)]
    parts.append(lathe('foot', [(0.0, -0.17), (0.04, -0.155), (0.06, -0.13), (0.09, -0.105), (0.0, -0.104)], BRASS(), 24))
    top = Vector((0, 0, CHAIN - 0.09))
    for deg in (196, 344, 90):
        a = math.radians(deg)
        rim = Vector((math.cos(a) * 1.02, math.sin(a) * 1.02, 0.09))
        parts.append(move(torus('eye%d' % deg, 0.04, 0.012, BRASS(), 16, 6), loc=tuple(rim)))
        parts.extend(chain('c%d' % deg, top, rim))
    parts.append(move(torus('ring', 0.07, 0.017, BRASS(), 24, 8), loc=(0, 0, CHAIN - 0.085)))
    pan = join('pan', parts)
    pan.data.transform(Matrix.Translation((0, 0, 0.05)))
    return pan


# ---------------------------------------------------------------- things that are weighed (origin at the bottom)

def build_weight():
    body = lathe('body', [
        (0.0, 0.0), (0.34, 0.0), (0.365, 0.02), (0.365, 0.09), (0.34, 0.12), (0.3, 0.44), (0.29, 0.49),
        (0.25, 0.52), (0.13, 0.54), (0.085, 0.575), (0.08, 0.62), (0.115, 0.65), (0.135, 0.71),
        (0.115, 0.765), (0.06, 0.8), (0.0, 0.805)], IRON(), 64, 32)
    band = lathe('band', [(0.335, 0.125), (0.352, 0.14), (0.35, 0.165), (0.329, 0.175)], BRASS(), 64)
    return join('weight', [body, band])


def silhouette(points, depth, mat, name='head'):
    bm = bmesh.new()
    front = [bm.verts.new((x, -depth, z)) for x, z in points]
    back = [bm.verts.new((x, 0, z)) for x, z in points]
    bm.faces.new(front)
    bm.faces.new(back[::-1])
    for i in range(len(points)):
        j = (i + 1) % len(points)
        bm.faces.new((front[i], back[i], back[j], front[j]))
    bm.normal_update()
    return make(name, bm, mat, 30)


def build_portrait():
    """A silhouette miniature in an oval brass frame: somebody in particular."""
    disc = lathe('disc', [(0, -0.03), (0.3, -0.03), (0.3, 0.012), (0, 0.016)], IVORY(), 56)
    move(disc, rot=(math.pi / 2, 0, 0), scale=(1, 1, 1.3))
    frame = move(torus('frame', 0.325, 0.045, BRASS(), 64, 14), scale=(1, 1, 1.28))
    beads = move(torus('beads', 0.29, 0.011, BRASS(), 64, 8), loc=(0, -0.032, 0), scale=(1, 1, 1.3))
    # a profile facing left, drawn point by point
    face = [(0.17, -0.3), (0.155, -0.19), (0.075, -0.155), (0.062, -0.095), (0.11, -0.04), (0.165, 0.005),
            (0.19, 0.055), (0.165, 0.09), (0.195, 0.125), (0.18, 0.185), (0.13, 0.235), (0.055, 0.262),
            (-0.025, 0.252), (-0.085, 0.215), (-0.112, 0.16), (-0.113, 0.118), (-0.132, 0.085),
            (-0.17, 0.028), (-0.125, 0.01), (-0.127, -0.012), (-0.107, -0.024), (-0.122, -0.045),
            (-0.103, -0.064), (-0.104, -0.092), (-0.075, -0.108), (-0.035, -0.103), (-0.042, -0.17),
            (-0.15, -0.21), (-0.18, -0.3), (-0.08, -0.34), (0.06, -0.342)]
    head = silhouette(face, 0.02, INK())
    move(head, loc=(0, -0.018, 0.01), scale=(1.05, 1, 1.05))
    bow = move(torus('loop', 0.055, 0.017, BRASS(), 24, 8), loc=(0, 0, 0.47))
    portrait = join('portrait', [frame, disc, beads, head, bow])
    portrait.data.transform(Matrix.Translation((0, 0, 0.46)))
    stand = box('stay', (0.34, 0.22, 0.07), WOOD(), 0.02, (0, 0.04, 0.035))
    return join('portrait', [portrait, stand])


def build_key():
    """The key to your own door."""
    parts = []
    for x, z in ((0, 0.93), (-0.135, 0.77), (0.135, 0.77)):
        parts.append(move(torus('bow', 0.115, 0.036, BRASS(), 32, 12), loc=(x, 0, z)))
    shaft = lathe('shaft', [(0, 0.0), (0.038, 0.0), (0.052, 0.025), (0.052, 0.5), (0.085, 0.53), (0.085, 0.57),
                            (0.055, 0.6), (0.055, 0.64), (0.1, 0.67), (0.1, 0.7), (0.05, 0.73), (0, 0.735)], BRASS(), 32)
    parts.append(shaft)
    parts.append(box('tooth1', (0.19, 0.06, 0.07), BRASS(), 0.012, (0.13, 0, 0.07)))
    parts.append(box('tooth2', (0.13, 0.06, 0.055), BRASS(), 0.012, (0.1, 0, 0.165)))
    parts.append(box('tooth3', (0.19, 0.06, 0.065), BRASS(), 0.012, (0.13, 0, 0.26)))
    key = join('key', parts)
    base = box('rest', (0.4, 0.26, 0.07), WOOD(), 0.02, (0, 0, 0.035))
    key.data.transform(Matrix.Translation((0, 0, 0.05)))
    return join('key', [key, base])


def build_letter():
    """Your decision: a folded letter closed with a wax seal."""
    body = box('sheet', (1.04, 0.17, 0.72), PAPER(), 0.022, (0, 0, 0.36))
    flap = silhouette([(-0.505, 0.705), (0.505, 0.705), (0.05, 0.33), (0.0, 0.31), (-0.05, 0.33)], 0.012, PAPER(), 'flap')
    move(flap, loc=(0, -0.083, 0))
    seal = bmesh.new()
    ring = []
    steps = 48
    for i in range(steps):
        a = 2 * math.pi * i / steps
        r = 0.175 + 0.012 * math.sin(a * 5 + 1) + 0.008 * math.sin(a * 11)
        ring.append(seal.verts.new((r * math.cos(a), 0, r * math.sin(a))))
    face = seal.faces.new(ring)
    extruded = bmesh.ops.extrude_face_region(seal, geom=[face])
    top = [v for v in extruded['geom'] if isinstance(v, bmesh.types.BMVert)]
    bmesh.ops.translate(seal, vec=(0, -0.045, 0), verts=top)
    wax = make('wax', seal, WAX(), 50)
    wax_edges = move(torus('press', 0.13, 0.016, WAX(), 48, 8), loc=(0, -0.047, 0))
    for part in (wax, wax_edges):
        move(part, loc=(0, -0.09, 0.34))
    return join('letter', [body, flap, wax, wax_edges])


def export_models():
    build_stand()
    beam = build_beam()
    beam.location = (0, 0, PIVOT)
    build_pan().location = (4.2, 0, 0)
    build_weight().location = (6.2, 0, 0)
    build_portrait().location = (7.4, 0, 0)
    build_key().location = (8.6, 0, 0)
    build_letter().location = (10.0, 0, 0)
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(OUT, 'terazi.glb'), export_format='GLB', export_apply=True,
        export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT',
        export_animations=False, export_cameras=False, export_lights=False,
    )
    return sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in scene.objects)


# ---------------------------------------------------------------- the room the brass reflects

def room_hdr():
    for o in list(scene.objects):
        bpy.data.objects.remove(o)
    world = bpy.data.worlds.new('room')
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes['Background']
    bg.inputs['Color'].default_value = (0.045, 0.032, 0.024, 1)

    def panel(name, loc, size, color, power):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        nodes = m.node_tree.nodes
        nodes.clear()
        out = nodes.new('ShaderNodeOutputMaterial')
        em = nodes.new('ShaderNodeEmission')
        em.inputs['Color'].default_value = (*color, 1)
        em.inputs['Strength'].default_value = power
        m.node_tree.links.new(em.outputs['Emission'], out.inputs['Surface'])
        obj = box(name, (size[0], 0.05, size[1]), m, 0)
        obj.location = loc
        obj.rotation_euler = Vector(loc).to_track_quat('Y', 'Z').to_euler()

    # a leaded window high on the left, four panes
    for dx in (-0.62, 0.62):
        for dz in (-0.85, 0.85):
            panel('pane', (-4.4 + dx * 0.5, -2.6 - dx * 0.85, 3.0 + dz), (1.1, 1.55), (1.0, 0.86, 0.66), 11)
    panel('ceiling', (0, 0, 6), (5, 5), (0.9, 0.7, 0.5), 0.5)
    panel('fill', (5.5, -1.5, 1.0), (2.2, 3.5), (0.45, 0.55, 0.8), 0.9)
    panel('floor', (0, -3, -4), (8, 5), (0.5, 0.25, 0.12), 0.45)

    cam_data = bpy.data.cameras.new('eye')
    cam_data.type = 'PANO'
    cam_data.panorama_type = 'EQUIRECTANGULAR'
    cam = bpy.data.objects.new('eye', cam_data)
    cam.rotation_euler = (math.pi / 2, 0, 0)
    cam.location = (0, 0, 1.5)
    scene.collection.objects.link(cam)
    scene.camera = cam
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = 96
    scene.render.resolution_x = 512
    scene.render.resolution_y = 256
    scene.render.image_settings.file_format = 'HDR'
    scene.view_settings.view_transform = 'Raw'
    scene.render.filepath = os.path.join(OUT, 'oda.hdr')
    bpy.ops.render.render(write_still=True)


def textures():
    wanted = {
        'masa-renk.jpg': ('weathered_planks', 'Diffuse'),
        'masa-normal.jpg': ('weathered_planks', 'nor_gl'),
        'masa-puruz.jpg': ('weathered_planks', 'Rough'),
        'keten-normal.jpg': ('hessian_230', 'nor_gl'),
        'metal-puruz.jpg': ('rusty_metal_02', 'Rough'),
    }
    for out, (folder, kind) in wanted.items():
        source = os.path.join(TEXTURES, folder, '%s_%s_2k.jpg' % (folder, kind))
        if not os.path.exists(source):
            print('texture source missing, keeping the committed copy:', source)
            continue
        image = bpy.data.images.load(source)
        size = 512 if kind == 'Rough' or folder == 'hessian_230' else 1024
        image.scale(size, size)
        image.filepath_raw = os.path.join(OUT, out)
        image.file_format = 'JPEG'
        scene.render.image_settings.quality = 82
        image.save(filepath=os.path.join(OUT, out), quality=82)


triangles = export_models()
room_hdr()
textures()
print('MODEL OK triangles=%d' % triangles)
