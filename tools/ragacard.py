# square RAGA card: poster from the top to just under its lettering, sides feathered into the same tones
from PIL import Image, ImageFilter
import numpy as np, os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/../site/assets/img')
p=Image.open('prog-raga.webp').convert('RGB'); W,H=p.size
c=p.crop((0,0,W,int(H*.825))); s=1100; w=round(s*c.width/c.height); c=c.resize((w,s),Image.LANCZOS)
a=np.asarray(c).astype(float); L=(s-w)//2; R=s-w-L
bg=np.zeros((s,s,3)); bg[:,L:L+w]=a
bg[:,:L]=a[:,:L][:,::-1]; bg[:,L+w:]=a[:,-R:][:,::-1]            # mirrored sides
bl=np.asarray(Image.fromarray(bg.astype('uint8')).filter(ImageFilter.GaussianBlur(38))).astype(float)
x=np.arange(s); m=np.clip(np.minimum(x-L,L+w-1-x)/46,0,1); m=(m*m*(3-2*m))[None,:,None]
Image.fromarray((bg*m+bl*(1-m)).clip(0,255).astype('uint8')).save('prog-raga-card.webp',quality=90,method=6)
