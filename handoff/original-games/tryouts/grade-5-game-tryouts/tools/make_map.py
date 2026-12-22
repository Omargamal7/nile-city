# Rasterise a simplified Egypt map (0.5 degree blocks) for the Egypt Craft game.
EG=[(25.0,31.6),(25.2,31.55),(26.5,31.45),(27.25,31.35),(28.95,30.85),(29.9,31.2),(30.35,31.5),(31.0,31.55),(31.85,31.52),(32.3,31.28),(33.0,31.1),(33.8,31.13),(34.22,31.32),(34.9,29.5),(34.66,29.03),(34.52,28.5),(34.33,27.9),(34.25,27.73),(33.6,28.24),(33.18,28.9),(32.7,29.6),(32.55,29.97),(32.35,29.6),(32.65,29.1),(33.08,28.35),(33.35,27.9),(33.81,27.26),(33.94,26.75),(34.28,26.1),(34.89,25.07),(35.47,23.95),(35.8,23.9),(35.6,23.14),(36.2,22.6),(36.6,22.22),(36.9,22.0),(25.0,22.0)]
SINAI=[(32.35,31.3),(33.0,31.1),(33.8,31.13),(34.22,31.32),(34.9,29.5),(34.66,29.03),(34.52,28.5),(34.33,27.9),(34.25,27.73),(33.6,28.24),(33.18,28.9),(32.7,29.6),(32.55,29.97),(32.4,30.5),(32.35,31.3)]
DELTA=[(31.25,30.0),(29.85,31.35),(32.35,31.35)]
NILE=[(31.25,30.05),(31.1,29.1),(30.75,28.1),(31.2,27.2),(31.7,26.55),(32.7,26.15),(32.65,25.7),(32.9,24.98),(32.9,24.09)]
LAKE=[(32.88,23.97),(32.6,23.3),(31.9,22.6),(31.35,22.0)]
def inside(pt,poly):
    x,y=pt; c=False; n=len(poly)
    for i in range(n):
        x1,y1=poly[i]; x2,y2=poly[(i+1)%n]
        if (y1>y)!=(y2>y):
            xi=x1+(y-y1)*(x2-x1)/(y2-y1)
            if x<xi: c=not c
    return c
def dseg(p,a,b):
    (px,py),(ax,ay),(bx,by)=p,a,b
    dx,dy=bx-ax,by-ay; t=max(0,min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy)))
    return ((px-ax-t*dx)**2+(py-ay-t*dy)**2)**0.5
def dline(p,line): return min(dseg(p,line[i],line[i+1]) for i in range(len(line)-1))
def lon_at(line,lat):
    for i in range(len(line)-1):
        (x1,y1),(x2,y2)=line[i],line[i+1]
        if min(y1,y2)<=lat<=max(y1,y2): return x1+(lat-y1)*(x2-x1)/(y2-y1)
    return line[-1][0] if lat<line[-1][1] else line[0][0]
COLS,ROWS=24,20
rows=[]
for r in range(ROWS):
    lat=31.75-0.5*r; s=''
    for c in range(COLS):
        lon=25.25+0.5*c; p=(lon,lat)
        if inside(p,EG):
            if inside(p,DELTA) or (lat<=30.25 and lat>=24.0 and dline(p,NILE)<0.27) or (abs(lon-30.75)<0.01 and abs(lat-29.25)<0.01): ch='N'
            elif lat<24.2 and dline(p,LAKE)<0.3: ch='L'
            elif inside(p,SINAI): ch='S'
            else:
                ref = 31.6 if lat>30.05 else (lon_at(LAKE,lat) if lat<24.0 else lon_at(NILE,lat))
                ch='E' if lon>ref else 'W'
        else:
            if lat>=31.0 and lon<34.3: ch='M'
            elif lat>=29.5 and lon>=34.2: ch='X'
            elif lon>=35.0 and lat>=27.9: ch='X'
            else: ch='R'
        s+=ch
    rows.append(s)
for i,s in enumerate(rows): print(f"{i:2d} {31.75-0.5*i:5.2f} {s}")
import json; import os; json.dump(rows,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','map.json'),'w'))
def cell(lon,lat): return (int(round((31.75-lat)/0.5)), int(round((lon-25.25)/0.5)))
for name,(lon,lat) in {'bahariya':(28.9,28.35),'sukari':(34.74,24.95),'abutartur':(30.1,25.4),'ummbogma':(33.4,29.0),'maghara':(33.4,30.7),'benban':(32.74,24.45),'highdam':(32.88,23.97),'zeit':(33.3,27.95),'zafarana':(32.65,29.1),'qattara':(28.0,29.8),'siwa':(25.5,29.2),'cairo':(31.25,30.05),'portsaid':(32.3,31.26)}.items():
    r,c=cell(lon,lat); print(name,(r,c),rows[r][c])
