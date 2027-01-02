import bpy,math,pathlib
from mathutils import Vector
ROOT=pathlib.Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(ROOT/'switchyard-rolling-stock.blend'))
src={o.name:o for o in bpy.data.objects if o.type=='MESH'}
for o in src.values(): o.hide_render=True;o.hide_set(True)
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.samples=48; sc.cycles.use_denoising=False
sc.render.resolution_x=1320;sc.render.resolution_y=610;sc.render.resolution_percentage=100
sc.world.color=(.38,.48,.56)
sc.world.use_nodes=True; bg=sc.world.node_tree.nodes.get('Background');bg.inputs['Color'].default_value=(.64,.76,.86,1);bg.inputs['Strength'].default_value=.6
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.5
def mat(name,rgb,rough=.75,metal=0):
 m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*rgb,1);n.inputs['Roughness'].default_value=rough;n.inputs['Metallic'].default_value=metal;return m
ground=mat('scene ground',(.21,.29,.215)); gravel=mat('scene gravel',(.17,.19,.18)); wood=mat('scene sleepers',(.20,.135,.077)); steel=mat('scene steel',(.43,.49,.49),.28,.7)
def cube(loc,scale,m):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=scale;o.data.materials.append(m);return o
cube((0,-11,-.28),(80,80,.5),ground);cube((0,-10,.005),(2.70,38,.08),gravel)
for i in range(45):cube((0,-31+i*.82,.11),(1.95,.22,.14),wood)
for side in (-1,1):
 cube((side*.68,-10,.20),(.18,38,.15),steel);cube((side*.68,-10,.286),(.12,38,.06),steel)
def light(name,typ,loc,power,size,target):
 d=bpy.data.lights.new(name,typ);o=bpy.data.objects.new(name,d);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler();d.energy=power
 if typ=='AREA': d.shape='DISK';d.size=size
 else:d.angle=math.radians(size)
light('warm sun','SUN',(-10,9,18),2.2,15,(0,0,0))
light('fill','AREA',(7,-5,9),1300,14,(0,-4,0))
d=bpy.data.cameras.new('camera');cam=bpy.data.objects.new('camera',d);sc.collection.objects.link(cam);sc.camera=cam;d.type='ORTHO'
names=[('diesel-express','diesel-coach'),('electric-intercity','electric-coach'),('heavy-freight','freight-wagon')]
for i,(a,b) in enumerate(names):
 copies=[]
 for j in range(5):
  o=src[a if j==0 else b].copy();o.data=src[a if j==0 else b].data;sc.collection.objects.link(o);o.hide_set(False);o.hide_render=False;o.location=(0,-j*5.32,.31);copies.append(o)
  if j:
   copies.append(cube((0,-j*5.32+2.66,.76),(.18,.38,.16),steel))
 cam.location=(11.5,11.5,11.5);target=Vector((0,-3.2,1.0));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();d.ortho_scale=15.0
 sc.render.filepath=str(ROOT/'renders'/('actual-'+str(i)+'.png'));bpy.ops.render.render(write_still=True)
 # Full overhead render for first consist.
 if i==0:
  cam.location=(13,-.6,30);target=Vector((0,-10.6,.9));cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler();d.ortho_scale=28.2
  sc.render.resolution_x=1080;sc.render.resolution_y=800;sc.render.filepath=str(ROOT/'renders'/'actual-overhead.png');bpy.ops.render.render(write_still=True)
  sc.render.resolution_x=1320;sc.render.resolution_y=610
 for o in copies:bpy.data.objects.remove(o,do_unlink=True)
print('RENDER COMPLETED')
