"""Original painted backgrounds: warped colour field + brush strokes (line integral convolution) + canvas weave."""
import numpy as np, os
from PIL import Image
from scipy.ndimage import gaussian_filter as G, map_coordinates as M, zoom
OUT=os.path.join(os.path.dirname(__file__),'../site/assets/img/')
def noise(rng,h,w,cell):
    a=rng.standard_normal((h//cell+4,w//cell+4)); b=zoom(a,cell,order=3)[:h,:w]; return b/b.std()
def fbm(rng,h,w,c): return sum(noise(rng,h,w,max(4,c>>i))*.5**i for i in range(4))
def lic(tex,vx,vy,L):
    h,w=tex.shape; yy,xx=np.mgrid[:h,:w].astype(np.float32); acc=tex.copy(); n=1
    for s in(1,-1):
        x,y=xx.copy(),yy.copy()
        for _ in range(L):
            u=M(vx,[y,x],order=0,mode='nearest'); v=M(vy,[y,x],order=0,mode='nearest'); x+=s*u*2; y+=s*v*2
            acc+=M(tex,[y,x],order=1,mode='reflect'); n+=1
    return acc/n
def pal(t,stops):
    t=np.clip(t,0,1); p=np.linspace(0,1,len(stops)); c=np.array([[int(s[i:i+2],16) for i in(1,3,5)] for s in stops],float)
    return np.stack([np.interp(t,p,c[:,k]) for k in range(3)],-1)
def paint(name,seed,stops,w=1280,h=960,brush=1.,weave=1.,angle=.3,cell=420):
    rng=np.random.default_rng(seed); f=fbm(rng,h,w,cell); g=fbm(rng,h,w,cell)
    yy,xx=np.mgrid[:h,:w].astype(float)
    t=M(fbm(rng,h,w,cell),[yy+g*70,xx+f*110],order=1,mode='reflect'); t=(t-np.percentile(t,2))/(np.percentile(t,98)-np.percentile(t,2))
    a=angle+f*.55; vx,vy=np.cos(a),np.sin(a)
    st=lic(rng.standard_normal((h,w)).astype(np.float32),vx,vy,26); st=G(st,2.4); st/=st.std()
    big=lic(G(rng.standard_normal((h,w)),5).astype(np.float32),vx,vy,34); big/=big.std()
    img=pal(t+G(big,3)*.07*brush,stops)
    gy,gx=np.gradient(st*.7+big*.9); light=(gx*.6-gy*.9); light/=light.std()
    img+=light[...,None]*4.2*brush+st[...,None]*1.5*brush
    wv=(np.sin(xx*np.pi/1.9)*.5+np.sin(yy*np.pi/1.9)*.5)*(1+.5*noise(rng,h,w,30))
    img+=wv[...,None]*2.6*weave+rng.standard_normal((h,w,1))*2.2
    Image.fromarray(np.clip(img,0,255).astype('uint8')).save(OUT+name+'.webp',quality=80,method=6)
os.makedirs(OUT,exist_ok=True)
paint('paint-dawn',11,['#8FA3C8','#B9BDD6','#E7CDBE','#F5DFC6','#C9B6C4','#93A5CB'],angle=.15)
paint('paint-blue',5,['#3F7FBF','#77B3E0','#A9D4EF','#D7ECF7','#7DB4DF'],angle=1.0)
paint('paint-meadow',21,['#24624F','#4D9474','#A7C98B','#F0D98C','#E99B62','#3C7F6B'],angle=.5)
paint('paint-coral',33,['#C95B4A','#E98B63','#F4BE8A','#F3D7C0','#B9A3CF','#6C78B8'],angle=-.4)
def sky(name,seed,top,mid,low,puffs,w=1600,h=1100):
    """soft pastel sky: vertical wash with rounded clouds, no streaks"""
    rng=np.random.default_rng(seed); yy,xx=np.mgrid[:h,:w].astype(float); y=yy/h; x=xx/w
    n=G(fbm(rng,h,w,300),9); n2=G(fbm(rng,h,w,140),6)
    img=pal(np.clip(y+n*.05,0,1),[top,top,mid,low,low])
    for cx,cy,rx,ry,col,a in puffs:
        d=np.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2)+n*.13+n2*.05
        m=np.clip((1.05-d)/.5,0,1); m=m*m*(3-2*m)*a; c=np.array([int(col[i:i+2],16) for i in(1,3,5)],float)
        img=img*(1-m[...,None])+c*m[...,None]
    img=np.stack([G(img[...,k],7) for k in range(3)],-1)+rng.standard_normal((h,w,1))*1.6
    Image.fromarray(np.clip(img,0,255).astype('uint8')).save(OUT+name+'.webp',quality=96,method=6)
sky('sky-hero',4,'#BFF3F8','#F4FAF2','#FFF0DC',[(.80,.62,.42,.34,'#FFEBD0',.95),(.62,.36,.30,.12,'#FFF9EE',.9),(.10,.62,.30,.36,'#FFD3C6',.95),(.02,.50,.16,.22,'#E3CDF6',.95),(.22,.40,.18,.12,'#FFF3EA',.95),(.42,.88,.34,.22,'#FFE0D2',.9),(.95,.92,.22,.24,'#DCD3FA',.8)])
sky('sky-close',9,'#8FCDF6','#DDF2FC','#FFF3E4',[(.86,.70,.36,.30,'#FFE6D2',.95),(.10,.80,.34,.34,'#FFF6EC',.95),(.04,.34,.20,.20,'#DAD6FA',.85),(.50,.92,.44,.24,'#FFFDF8',.95),(.94,.30,.16,.16,'#FFFFFF',.7)],h=900)
