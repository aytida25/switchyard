import bpy,math,pathlib
from mathutils import Vector
root=pathlib.Path(__file__).resolve().parent
bpy.ops.wm.open_mainfile(filepath=str(root/'switchyard-rolling-stock.blend'))
sc=bpy.context.scene
src={o.name:o for o in bpy.data.objects if o.type=='MESH'}
for o in src.values(): o.hide_render=True;o.hide_set(True)
sc.render.engine='CYCLES';sc.cycles.samples=32;sc.cycles.use_denoising=False
sc.render.resolution_x=1120;sc.render.resolution_y=570;sc.render.resolution_percentage=100
sc.world.use_nodes=True;bg=sc.world.node_tree.nodes.get('Background');bg.inputs['Color'].default_value=(.60,.72,.82,1);bg.inputs['Strength'].default_value=.7
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.5
def mat(name,c,rough=.8,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*c,1);n.inputs['Roughness'].default_value=rough;n.inputs['Metallic'].default_value=metal;return m
def cube(loc,scale,m):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=scale;o.data.materials.append(m);return o
base=mat('Studio floor',(.14,.17,.20)); sleeper=mat('Sleepers',(.18,.12,.075)); rail=mat('Rail',(.47,.48,.5),.3,.7);ballast=mat('Ballast',(.20,.21,.215))
cube((0,0,-.19),(200,200,.35),base)
for x in (-2.1,2.1):
 cube((x,0,.03),(2.1,7,.12),ballast)
 for j in range(13):cube((x,(j-6)*.52,.14),(1.9,.18,.10),sleeper)
 for s in (-1,1):cube((x+s*.68,0,.21),(.12,7,.14),rail)
for i,name in enumerate(['diesel-express','electric-intercity']):
 o=src[name];o.hide_render=False;o.hide_set(False);o.location=((-1 if i==0 else 1)*2.1,0,.28)
def light(name,typ,loc,power,size):
 d=bpy.data.lights.new(name,typ);o=bpy.data.objects.new(name,d);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler();d.energy=power
 if typ=='AREA':d.shape='DISK';d.size=size
 else:d.angle=math.radians(size)
light('sun','SUN',(-6,8,12),2.8,11);light('soft fill','AREA',(8,-6,8),1300,10)
d=bpy.data.cameras.new('cam');cam=bpy.data.objects.new('cam',d);sc.collection.objects.link(cam);sc.camera=cam;d.type='ORTHO';d.ortho_scale=13.0
cam.location=(8.8,11,12);cam.rotation_euler=(Vector((0,0,.9))-cam.location).to_track_quat('-Z','Y').to_euler()
sc.render.filepath=str(root/'renders'/'new-engine-lineup.png')
bpy.ops.render.render(write_still=True)
