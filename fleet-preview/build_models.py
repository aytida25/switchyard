"""Original Switchyard rolling stock, Blender 4.3. All dimensions in game units.
X across the track; Y forward; Z up. glTF export maps forward to -Z.
All detail geometry is baked into a low-poly mesh and grouped by PBR material.
"""
import bpy, bmesh, math, json, pathlib, sys
from mathutils import Vector
from math import sin,cos,pi
ROOT=pathlib.Path(__file__).resolve().parent
OUT=ROOT/'models'; OUT.mkdir(exist_ok=True)

PALETTE = {
 'rubber':('#252b2c',0.05,0.72), 'frame':('#353d42',0.34,0.55),
 'steel':('#747d80',0.58,0.38), 'darksteel':('#4c5659',0.54,0.42),
 'roof':('#9ba3a5',0.48,0.39), 'roofdark':('#535d62',0.52,0.46),
 'glass':('#25434e',0.16,0.20), 'glasslight':('#456c77',0.17,0.25),
 'glassdark':('#183039',0.14,0.23), 'gasket':('#262d30',0.0,0.80),
 'headlight':('#ffdb94',0.1,0.26), 'redlight':('#d95549',0.0,0.28),
 'cream':('#e2cc9a',0.05,0.43), 'green':('#28513f',0.08,0.4),
 'greenlight':('#396b52',0.1,0.44), 'greenDark':('#173a2d',0.08,0.48),
 'blue':('#345f91',0.13,0.36), 'blueDark':('#204267',0.14,0.44),
 'silver':('#adb9c1',0.44,0.38), 'white':('#e6e4d9',0.09,0.42),
 'freight':('#793931',0.10,0.48), 'freightlight':('#9d4d40',0.11,0.48),
 'freightdark':('#4d2926',0.08,0.52), 'gold':('#d1b16a',0.4,0.36),
 'cargo':('#945d47',0.1,0.62), 'cargo2':('#72493c',0.1,0.60)
}
def srgb(x):
    return x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4
def col(h): return tuple(srgb(int(h[i:i+2],16)/255) for i in (1,3,5))
mats = {}
for name,(h,metal,rough) in PALETTE.items():
    m=bpy.data.materials.new(name); m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF'); rgb=col(h)
    bs.inputs['Base Color'].default_value=(*rgb,1); bs.inputs['Metallic'].default_value=metal; bs.inputs['Roughness'].default_value=rough
    m.diffuse_color=(*rgb,1)
    if name in ('headlight','redlight'):
        bs.inputs['Emission Color'].default_value=(*rgb,1)
        bs.inputs['Emission Strength'].default_value=0.45 if name=='headlight' else 0.1
    mats[name]=m

class Builder:
    def __init__(self): self.v=[]; self.f=[]; self.m=[]
    def mesh(self,vs,fs,mat):
        k=len(self.v); self.v.extend(vs); self.f.extend(tuple(k+i for i in f) for f in fs); self.m.extend([mat]*len(fs))
    def loft(self,rings,mat):
        n=len(rings[0]); vs=[v for ring in rings for v in ring]; fs=[tuple(range(n-1,-1,-1))]
        for i in range(len(rings)-1):
            for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
        fs.append(tuple(range((len(rings)-1)*n,len(rings)*n)))
        self.mesh(vs,fs,mat)
    def cross(self,x,y,z,w,h,b):
        # eight corners in the cross-section, bevel shoulders consistent with rail car shells
        a=w/2; c=h/2; b=min(b,a*0.8,c*0.8)
        return [(x+dx,y,z+dz) for dx,dz in [(-a+b,-c),(a-b,-c),(a,-c+b),(a,c-b),(a-b,c),(-a+b,c),(-a,c-b),(-a,-c+b)]]
    def box(self,x,y,z,w,l,h,mat,b=0.014):
        if min(w,l,h)<=0: return
        bb=min(b,l*0.22,w*0.22,h*0.22)
        if bb<0.003:
            rings=[self.cross(x,y-l/2,z,w,h,0.0001),self.cross(x,y+l/2,z,w,h,0.0001)]
        else:
            rings=[self.cross(x,y-l/2,z,w-bb*1.1,h-bb*1.1,bb/2),self.cross(x,y-l/2+bb,z,w,h,bb),self.cross(x,y+l/2-bb,z,w,h,bb),self.cross(x,y+l/2,z,w-bb*1.1,h-bb*1.1,bb/2)]
        self.loft(rings,mat)
    def hull(self,spec,mat):
        # [forward y,width,low,high,bevel]
        self.loft([self.cross(0,y,(lo+hi)/2,w,hi-lo,b) for y,w,lo,hi,b in spec],mat)
    def cylinder(self,center,r,depth,axis,mat,n=14,r2=None):
        c=Vector(center); a=Vector(axis).normalized(); temp=Vector((0,0,1)) if abs(a.z)<.9 else Vector((0,1,0))
        u=a.cross(temp).normalized(); v=a.cross(u).normalized()
        rings=[]
        for sign,rr in [(-1,r),(1,r if r2 is None else r2)]:
            rings.append([tuple(c+a*(depth/2*sign)+rr*(u*cos(2*pi*j/n)+v*sin(2*pi*j/n))) for j in range(n)])
        self.loft(rings,mat)
    def rod(self,p,q,r,mat,n=8):
        p,q=Vector(p),Vector(q); d=q-p
        if d.length>.0001: self.cylinder(tuple((p+q)/2),r,d.length,tuple(d),mat,n)
    def quad(self,verts,mat):
        self.mesh(verts,[(0,1,2,3)],mat)
    def make(self,name):
        me=bpy.data.meshes.new(name); me.from_pydata(self.v,[],self.f); me.update()
        o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o)
        used=list(dict.fromkeys(self.m))
        for m in used: me.materials.append(mats[m])
        ix={m:i for i,m in enumerate(used)}
        for face,m in zip(me.polygons,self.m): face.material_index=ix[m]
        bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
        return o

L=5.04
def chassis(b,passenger=False):
    b.box(0,0,.49,1.55,4.91,.22,'frame',.035)
    b.box(0,0,.59,1.58,4.99,.075,'darksteel',.018)
    for z in (-1.57,1.57):
        b.box(0,z,.33,1.15,1.18,.26,'frame',.04)
        for a in (-.43,.43):
            y=z+a
            b.cylinder((0,y,.25),.06,1.37,(1,0,0),'darksteel',10)
            for side in (-1,1):
                # Rail head center is +/- 0.68. Wheel tread extends beyond rail; flange is inboard.
                b.cylinder((side*.681,y,.25),.25,.105,(1,0,0),'darksteel',16)
                b.cylinder((side*.621,y,.25),.266,.028,(1,0,0),'steel',16)
                b.cylinder((side*.743,y,.25),.195,.03,(1,0,0),'frame',14)
                b.cylinder((side*.762,y,.25),.071,.04,(1,0,0),'steel',12)
                # axle boxes and vertical dampers
                b.box(side*.59,y,.355,.19,.27,.13,'frame',.018)
                b.cylinder((side*.58,y,.46),.065,.17,(0,0,1),'steel',10)
        for s in (-1,1):
            b.box(s*.62,z,.38,.16,1.17,.11,'frame',.018)
            b.box(s*.66,z,.405,.12,.28,.11,'darksteel',.013)
    # equipment underneath, inset from wheels
    b.box(0,0,.335,.95,1.55,.24,'frame',.035)
    for s in (-1,1):
        b.box(s*.5,.13,.38,.20,.74,.18,'darksteel',.02)
        for y in (-.17,.05,.27,.49):
            b.box(s*.61,y,.38,.015,.012,.13,'steel',0)
    for y in (-2.46,2.46):
        e=1 if y>0 else -1
        b.box(0,y,.48,1.37,.13,.23,'frame',.022)
        for s in (-1,1):
            b.cylinder((s*.49,y+e*.093,.50),.087,.12,(0,1,0),'steel',12)
            b.cylinder((s*.49,y+e*.154,.50),.112,.044,(0,1,0),'frame',12)
        b.box(0,y+e*.12,.42,.23,.27,.15,'darksteel',.035)

def side_window(b,side,y,z,width,height,x=.785,glass='glass'):
    b.box(side*x,y,z,.025,width+.06,height+.065,'gasket',.014)
    b.box(side*(x+.016),y,z,.015,width,height,glass,.011)
    b.box(side*(x+.026),y,z+height*.36,.011,width*.86,.017,'glasslight',.003)
def side_vent(b,s,y,z,span,height,x,mat='frame'):
    b.box(s*x,y,z,.025,span,height,'gasket',.016)
    for j in range(7):
        zz=z-height*.40+j*height*.8/6
        b.box(s*(x+.017),y,zz,.015,span*.88,.011,mat,.002)
def roof_vent(b,y,w=.66,l=.45,z=1.88):
    b.box(0,y,z,w,l,.12,'roofdark',.025)
    for j in range(7):
        b.box(0,y-l*.39+j*l*.78/6,z+.064,w*.83,.016,.017,'frame',.002)
def passenger_ends(b,c,roof):
    for s in (-1,1):
        b.box(0,s*2.42,1.15,.86,.16,1.02,'gasket',.06)
        # folded corridor connection
        for i in range(3):
            b.box(0,s*(2.49+i*.07),1.15,.78-i*.047,.044,.96-i*.057,'frame',.035)
        b.box(0,s*2.64,1.15,.58,.045,.80,'gasket',.025)
        for x in (-.54,.54):
            b.box(x,s*2.51,1.22,.16,.025,.27,'glassdark',.01)
            b.box(x,s*2.528,.83,.08,.018,.08,'redlight',.012)

def coach(paint,stripe,roof):
    b=Builder();chassis(b,True)
    b.hull([(-2.47,1.42,.62,1.69,.08),(-2.32,1.55,.62,1.70,.08),(2.32,1.55,.62,1.70,.08),(2.47,1.42,.62,1.69,.08)],paint)
    b.hull([(-2.48,1.35,1.66,1.83,.075),(-2.34,1.59,1.66,1.91,.115),(2.34,1.59,1.66,1.91,.115),(2.48,1.35,1.66,1.83,.075)],roof)
    for s in (-1,1):
        b.box(s*.778,0,1.29,.016,4.58,.64,stripe,.006)
        b.box(s*.786,0,.93,.017,4.55,.035,'gold' if paint=='green' else 'silver',.005)
        b.box(s*.786,0,.69,.019,4.62,.066,paint,.004)
        for j in range(7):
            yy=(j-3)*.47
            side_window(b,s,yy,1.29,.365,.38,.795,'glasslight' if j%3==1 else 'glass')
            # tiny dark seat/divider visible in smoked glazing
            b.box(s*.822,yy-.081,1.19,.007,.027,.12,'glassdark',.002)
        for yy in (-2.02,2.02):
            b.box(s*.79,yy,1.14,.026,.38,1.02,paint,.019)
            b.box(s*.808,yy,1.14,.012,.35,.98,'gasket',.006)
            b.box(s*.818,yy,1.14,.012,.326,.94,paint,.009)
            side_window(b,s,yy,1.46,.22,.22,.831,'glassdark')
            b.box(s*.841,yy+.104,1.03,.013,.07,.028,'steel',.003)
            b.box(s*.83,yy,.69,.11,.46,.05,'darksteel',.005)
    passenger_ends(b,paint,roof)
    for y in (-1.55,.0,1.55): roof_vent(b,y,.64,.35,1.91)
    for s in (-1,1):
        b.box(s*.41,0,1.914,.028,4.15,.019,'darksteel',.004)
    return b

def round_roof(b,y0,y1,w,z,mat):
    # A curved barrel roof rather than the electric's flat equipment deck.
    rings=[]
    for y,scale in [(y0,.92),(y0+.12,1),(y1-.12,1),(y1,.92)]:
        a=w/2*scale
        rings.append([(-a,y,z),(a,y,z)]+[(a*cos(pi*j/12),y,z+.20*sin(pi*j/12)*scale) for j in range(1,12)])
    b.loft(rings,mat)

def diesel(paint,stripe,roof):
    """Heritage passenger diesel: raised cab, round nose, long engine bonnet."""
    b=Builder();chassis(b)
    # Broad running board and rounded nose. Nose sits well below the cab windows.
    b.hull([(-2.47,1.35,.62,1.42,.10),(-2.30,1.57,.62,1.48,.11),
            (1.56,1.57,.62,1.43,.11),(2.13,1.54,.64,1.34,.13),
            (2.39,1.32,.67,1.25,.14),(2.49,.95,.72,1.13,.13)],paint)
    # Separate long diesel engine compartment, tucked inside the sill.
    b.hull([(-2.37,1.20,1.33,1.68,.09),(-2.22,1.36,1.33,1.77,.10),
            (.48,1.36,1.33,1.77,.10),(.62,1.43,1.32,1.77,.08)],paint)
    round_roof(b,-2.36,.62,1.39,1.73,roof)
    # Full-height cab, set back from the bonnet: unmistakable stepped silhouette.
    b.hull([(.50,1.40,1.34,1.89,.08),(.65,1.56,1.34,1.97,.08),
            (1.73,1.56,1.32,1.97,.08),(1.87,1.49,1.31,1.94,.07),
            (2.09,1.32,1.30,1.72,.06),(2.17,1.22,1.29,1.51,.06)],paint)
    round_roof(b,.57,1.89,1.59,1.91,roof)
    # High-mounted twin panes on the cab's sloping face.
    for s in (-1,1):
        x0,x1=sorted([s*.048,s*.546])
        b.quad([(x0,2.104,1.704),(x1,2.104,1.704),(x1,1.891,1.945),(x0,1.891,1.945)],'gasket')
        b.quad([(x0+.026,2.088,1.748),(x1-.026,2.088,1.748),(x1-.026,1.934,1.923),(x0+.026,1.934,1.923)],'glass')
        b.rod((s*.44,2.085,1.762),(s*.23,1.956,1.900),.010,'gasket',6)
        side_window(b,s,1.28,1.71,.65,.38,.786,'glass')
        # Cab access door and wide running-board step.
        b.box(s*.783,.77,1.41,.024,.30,.93,'gasket',.013)
        b.box(s*.799,.77,1.41,.018,.26,.88,paint,.008)
        side_window(b,s,.77,1.70,.155,.26,.814,'glassdark')
        b.box(s*.832,.84,1.45,.015,.045,.023,'steel',.003)
        b.box(s*.806,.76,.65,.16,.44,.06,'darksteel',.008)
        b.rod((s*.824,.57,.77),(s*.824,.57,1.37),.014,'steel',8)
        # Cream horizontal belt and broad black radiator louvres.
        b.box(s*.791,-.31,1.21,.014,3.96,.18,stripe,.004)
        b.box(s*.796,-.31,1.06,.016,3.96,.025,'gold',.003)
        b.quad([(s*.792,1.67,1.12),(s*.674,2.38,1.07),(s*.674,2.38,1.23),(s*.792,1.67,1.30)],stripe)
        for y in (-1.95,-1.31,-.67,-.03):
            side_vent(b,s,y,1.51,.49,.27,.694,'darksteel')
            b.box(s*.785,y,.82,.015,.47,.14,'greenDark',.01)
        # Fuel tank hanging between bogies, distinct from electrical equipment.
        b.box(s*.43,0,.37,.32,1.34,.31,'darksteel',.07)
        b.cylinder((s*.604,.48,.43),.070,.035,(1,0,0),'steel',12)
        for y in (-.45,.43): b.box(s*.60,y,.36,.035,.065,.28,'frame',.009)
    # Rounded front lamp cluster, cream nose band, and red marker lamps.
    b.hull([(2.46,1.05,.92,1.11,.08),(2.492,.95,.92,1.10,.06)],stripe)
    b.cylinder((0,2.502,1.075),.140,.042,(0,1,0),'gasket',20)
    b.cylinder((0,2.530,1.075),.105,.030,(0,1,0),'headlight',20)
    for s in (-1,1):
        b.cylinder((s*.35,2.502,.938),.065,.032,(0,1,0),'gasket',14)
        b.cylinder((s*.35,2.524,.938),.044,.021,(0,1,0),'headlight',14)
    # Large circular diesel cooling fans recessed into the rear roof.
    for y in (-1.78,-.99,-.20):
        b.cylinder((0,y,1.948),.27,.07,(0,0,1),'frame',24)
        b.cylinder((0,y,1.989),.226,.018,(0,0,1),'gasket',24)
        for j in range(6):
            a=pi*j/6
            b.rod((.207*cos(a),y+.207*sin(a),2.005),(-.207*cos(a),y-.207*sin(a),2.005),.008,'steel',6)
        b.cylinder((0,y,2.01),.045,.018,(0,0,1),'darksteel',12)
    # Twin metallic exhaust stacks immediately behind cab.
    for x in (-.30,.30):
        b.cylinder((x,.36,1.96),.065,.19,(0,0,1),'darksteel',14)
        b.cylinder((x,.36,2.058),.050,.015,(0,0,1),'gasket',14)
    b.box(0,-2.43,1.14,.76,.14,.86,'gasket',.045)
    return b

def electric_engine():
    """Modern bidirectional electric: long wedge cabs and HV roof equipment."""
    b=Builder();chassis(b)
    # Low side skirts and longer unbroken monocoque — no bonnet or external walkways.
    b.hull([(-2.49,1.08,.63,1.24,.065),(-2.29,1.39,.62,1.44,.085),
            (-1.81,1.57,.61,1.87,.075),(1.81,1.57,.61,1.87,.075),
            (2.29,1.39,.62,1.44,.085),(2.49,1.08,.63,1.24,.065)],'blue')
    b.hull([(-1.79,1.38,1.83,1.96,.045),(-1.61,1.51,1.84,2.00,.06),
            (1.61,1.51,1.84,2.00,.06),(1.79,1.38,1.83,1.96,.045)],'roofdark')
    for s in (-1,1):
        b.box(s*.789,0,.89,.022,3.56,.31,'silver',.008)
        b.box(s*.801,0,1.07,.016,3.55,.037,'white',.004)
        b.box(s*.785,0,.65,.020,3.54,.074,'blueDark',.006)
        # Wide clean equipment sections, with discreet intake grilles near center.
        for y in (-.86,.86):
            side_vent(b,s,y,1.49,.67,.29,.793,'darksteel')
        b.box(s*.788,0,1.47,.014,.85,.47,'blueDark',.006)
        b.box(s*.804,0,1.47,.014,.78,.40,'blue',.007)
        for y in (-.395,.395):
            b.box(s*.816,y,1.50,.014,.015,.32,'darksteel',.003)
        # Two matching driving cabs, one at each end, with wrap-around corner glazing.
        for e in (-1,1):
            y=e*1.48
            side_window(b,s,y,1.54,.47,.35,.797,'glassdark')
            b.quad([(s*.789,e*1.72,1.38),(s*.698,e*2.23,1.23),(s*.698,e*2.23,1.42),(s*.789,e*1.72,1.72)],'gasket')
            b.quad([(s*.802,e*1.77,1.41),(s*.715,e*2.16,1.29),(s*.715,e*2.16,1.42),(s*.802,e*1.77,1.68)],'glass')
            b.box(s*.803,e*1.12,1.26,.018,.28,.95,'gasket',.009)
            b.box(s*.815,e*1.12,1.26,.015,.245,.91,'blue',.008)
            b.box(s*.83,e*1.12,1.44,.011,.16,.22,'glassdark',.008)
            b.box(s*.838,e*1.18,1.17,.012,.047,.027,'steel',.004)
            b.quad([(s*.788,e*1.80,.75),(s*.552,e*2.49,.78),(s*.552,e*2.49,1.015),(s*.788,e*1.80,1.08)],'silver')
    for e in (-1,1):
        # Continuous wide dark windscreen follows the wedge's sloping upper face.
        # These positions sit just beyond the hull surface rather than inside it.
        b.quad([(-.58,e*2.283,1.476),(.58,e*2.283,1.476),(.61,e*1.847,1.864),(-.61,e*1.847,1.864)],'gasket')
        b.quad([(-.52,e*2.257,1.511),(.52,e*2.257,1.511),(.55,e*1.891,1.838),(-.55,e*1.891,1.838)],'glassdark')
        b.quad([(-.53,e*1.939,1.799),(.53,e*1.939,1.799),(.54,e*1.905,1.830),(-.54,e*1.905,1.830)],'glasslight')
        b.rod((0,e*2.258,1.52),(0,e*1.887,1.847),.014,'gasket',8)
        # Low light bar and angular silver nose panel.
        b.hull([(min(e*2.49,e*2.515),1.04,.79,1.02,.05),(max(e*2.49,e*2.515),1.04,.79,1.02,.05)],'silver')
        for s in (-1,1):
            b.box(s*.34,e*2.529,.984,.29,.024,.095,'gasket',.012)
            b.box(s*.34,e*2.545,.984,.234,.016,.044,'headlight' if e>0 else 'redlight',.009)
    # Two electrical collectors. One raised diamond, one lowered; roof busbar and insulators.
    for y,raised in [(-1.04,True),(1.02,False)]:
        b.box(0,y,2.036,1.02,.70,.075,'roofdark',.015)
        for x in (-.36,.36):
            for yy in (y-.23,y+.23):
                b.cylinder((x,yy,2.10),.065,.11,(0,0,1),'freight',12)
                b.cylinder((x,yy,2.147),.031,.045,(0,0,1),'steel',10)
        bottom=2.16; mid=2.34 if raised else 2.19; top=2.53 if raised else 2.25
        for x in (-.26,.26):
            for sign in (-1,1):
                b.rod((x,y,bottom),(x,y+sign*.30,mid),.018,'steel',8)
                b.rod((x,y+sign*.30,mid),(x,y,top),.018,'steel',8)
        for yy in (y-.065,y+.065):
            b.rod((-.52,yy,top),(.52,yy,top),.023,'darksteel',10)
        b.rod((-.32,y,top),(.32,y,top),.020,'steel',8)
    b.box(0,.0,2.07,.53,.70,.14,'roofdark',.019)
    for x in (-.43,.43):
        for y in (-.49,0,.49):
            b.cylinder((x,y,2.09),.065,.13,(0,0,1),'freight',12)
            for z in (2.06,2.10,2.14): b.cylinder((x,y,z),.079,.021,(0,0,1),'freight',12)
        b.rod((x,-.59,2.17),(x,.59,2.17),.018,'gold',8)
    return b

def freight_engine():
    b=Builder();chassis(b)
    b.box(0,0,.65,1.63,4.97,.16,'frame',.025)
    b.box(0,-.86,1.24,1.05,2.94,1.03,'freight',.065)
    b.hull([(-2.26,.98,1.69,1.81,.055),(-2.12,1.09,1.69,1.84,.07),(.57,1.09,1.69,1.84,.07)],'roofdark')
    b.box(0,1.09,1.28,1.43,1.06,1.23,'freightlight',.066)
    b.box(0,1.09,1.89,1.53,1.14,.16,'roofdark',.055)
    b.box(0,2.03,1.00,.94,.77,.65,'freight',.065)
    b.box(0,2.03,1.33,.92,.73,.11,'roofdark',.025)
    for s in (-1,1):
        side_window(b,s,1.15,1.59,.66,.42,.728)
        b.box(s*.74,.84,1.14,.018,.28,.75,'gasket',.012)
        b.box(s*.75,.84,1.14,.016,.24,.71,'freightlight',.01)
        for y in (-1.68,-.92,-.18):
            side_vent(b,s,y,1.32,.55,.51,.535)
            b.box(s*.541,y,.88,.016,.55,.16,'freightdark',.006)
        b.box(s*.812,0,.70,.016,4.77,.035,'gold',.005)
        # railings above catwalk
        for y in (-2.28,-1.7,-.83,.05,.6,1.58,2.32):
            b.rod((s*.75,y,.73),(s*.75,y,1.06),.014,'gold')
        b.rod((s*.75,-2.28,1.06),(s*.75,.6,1.06),.018,'gold')
        b.rod((s*.75,1.58,1.06),(s*.75,2.32,1.06),.018,'gold')
        for y in (-2.37,2.37):
            b.box(s*.64,y,.72,.23,.28,.065,'darksteel',.005)
            b.box(s*.64,y,.57,.23,.22,.065,'darksteel',.005)
    for x in (-.36,.36):
        b.box(x,1.634,1.62,.55,.026,.42,'gasket',.016)
        b.box(x,1.651,1.62,.47,.016,.35,'glass',.011)
        b.box(x,1.663,1.741,.40,.011,.022,'glasslight',.004)
    b.box(0,2.43,1.12,.32,.04,.14,'gasket',.017)
    b.box(0,2.455,1.12,.24,.026,.09,'headlight',.009)
    for y in (-1.8,-1.22,-.62): roof_vent(b,y,.81,.34,1.85)
    for y in (-.18,.1): b.cylinder((.17,y,1.94),.09,.20,(0,0,1),'frame',12)
    return b

def freight_car():
    b=Builder();chassis(b)
    b.box(0,0,1.16,1.52,4.83,1.15,'cargo',.04)
    # curved steel roof: a segmented arch gives a graceful silhouette.
    roofring=[]
    for y in (-2.44,-2.30,2.30,2.44):
        w=.76 if abs(y)<2.4 else .72
        pts=[(-w,y,1.69),(w,y,1.69)]
        pts += [(w*cos(a),y,1.69+.21*sin(a)) for a in [pi*j/8 for j in range(1,8)]]
        roofring.append(pts)
    b.loft(roofring,'roofdark')
    for s in (-1,1):
        # Structural steel uprights and panel ribs, sliding cargo door.
        for y in (-2.30,-1.66,-.90,.90,1.66,2.30):
            b.box(s*.778,y,1.17,.044,.047,1.08,'frame',.005)
        b.box(s*.78,0,1.18,.042,1.51,1.08,'freightdark',.02)
        b.box(s*.809,0,1.18,.026,1.37,.94,'cargo2',.01)
        for j in range(11): b.box(s*.833,0,.76+j*.08,.022,1.22,.025,'cargo',.004)
        b.box(s*.85,.48,1.19,.022,.06,.39,'darksteel',.003)
        for y,sgn in [(-1.66,-1),(1.66,1)]:
            b.rod((s*.79,y-.48*sgn,.67),(s*.79,y+.48*sgn,1.67),.026,'frame',6)
        b.box(s*.788,0,.65,.036,4.68,.063,'frame',.007)
        b.box(s*.788,0,1.69,.035,4.68,.055,'frame',.007)
        for y in (-2.24,2.24): b.box(s*.795,y,.71,.027,.12,.058,'gold',.004)
    for yy in (-1.8,-.9,0,.9,1.8):
        # narrow ribs follow roof's curved cross-section.
        for j in range(8):
            a,c=pi*j/8,pi*(j+1)/8
            b.rod((.76*cos(a),yy,1.7+.21*sin(a)),(.76*cos(c),yy,1.7+.21*sin(c)),.012,'steel',6)
    for e in (-1,1):
        for x in (-.48,0,.48): b.box(x,e*2.427,1.18,.052,.03,1.05,'frame',.005)
    return b

def export(name,b):
    bpy.ops.object.select_all(action='DESELECT')
    obj=b.make(name); obj.select_set(True); bpy.context.view_layer.objects.active=obj
    bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),export_format='GLB',use_selection=True,export_apply=True,export_cameras=False,export_lights=False,export_yup=True)
    obj.hide_render=True; obj.hide_set(True)
    return obj

bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
specs={
 'diesel-express':diesel('green','cream','roof'),
 'diesel-coach':coach('green','cream','roof'),
 'electric-intercity':electric_engine(),
 'electric-coach':coach('blue','silver','roof'),
 'heavy-freight':freight_engine(), 'freight-wagon':freight_car()
}
objs={k:export(k,b) for k,b in specs.items()}
# Save editable original source scene for future integration and refinements.
for o in objs.values(): o.hide_set(False); o.hide_render=False
for i,(k,o) in enumerate(objs.items()): o.location.x=(i%2)*3.0; o.location.y=(i//2)*7.0
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'switchyard-rolling-stock.blend'))
print('FLEET COMPLETE',[(k,len(b.v),len(b.f)) for k,b in specs.items()])
