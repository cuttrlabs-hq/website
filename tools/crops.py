import os,numpy as np
from PIL import Image
B=os.path.join(os.path.dirname(__file__),'../'); O=B+'site/assets/img/'
s=Image.open(B+'brief/Five_Programmes_Sheet.jpeg').convert('RGB')
for n,b in dict(talkx=(6,6,762,504),jr=(6,519,510,1018),high=(525,519,1012,1018),uni=(1027,519,1530,1018)).items(): s.crop(b).save(O+f'prog-{n}.webp',quality=90)
p=Image.open(B+'brief/CuttrRAGA_Poster.jpeg').convert('RGB'); p.save(O+'prog-raga.webp',quality=90)
c=np.asarray(p.crop((186,1078,852,1192))).astype(float)
mx=c.max(-1); bg=np.percentile(mx,25); a=np.clip((mx-bg-46)/(90),0,1)
from scipy.ndimage import label,maximum
L,n=label(a>.04); top=maximum(a,L,range(1,n+1)); edge=set(np.unique(np.r_[L[0],L[:,0],L[:,-1],L[-1]]))
for i in range(1,n+1):
    if top[i-1]<.75 or i in edge: a[L==i]=0
sat=(mx-c.min(-1))/np.maximum(mx,1); gold=np.clip((sat-.18)/.2,0,1)
x=np.arange(c.shape[1])[None,:]; gold=np.where(x>300,1,0)*1.
yy=np.linspace(0,1,c.shape[0])[:,None]
for name,ink in (('dark',(255,255,255)),('light',(20,20,22))):
    g=np.stack([np.full_like(mx,v) for v in ink],-1); go=np.stack([np.broadcast_to(np.interp(yy,[0,1],v),mx.shape) for v in ((236,214),(176,128),(80,28))],-1)
    if name=='light': go=np.stack([np.broadcast_to(np.interp(yy,[0,1],v),mx.shape) for v in ((214,176),(140,98),(30,10))],-1)
    im=np.where(gold[...,None]>0,go,g); Image.fromarray(np.dstack([im,a*255]).astype('uint8'),'RGBA').save(O+f'raga-{name}.webp',lossless=True)
