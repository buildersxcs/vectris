# Turns lit renders and photos into small "how big is the dot here" images.
from PIL import Image,ImageOps,ImageFilter
import numpy as np,sys,os
out="public/dots";os.makedirs(out,exist_ok=True)
def save(k,n): Image.fromarray((np.clip(k,0,1)*255).astype("uint8")).save(f"{out}/{n}.png",optimize=True)
for n in ["solar","battery","village","lines","meter","truck","controller","land","landm","tower","towerm"]:
    im=Image.open(n+".png").convert("RGB");big=n[:4]=="land" or n[:5]=="tower";light=n[:5]=="tower"
    if not big:
        x0,y0,x1,y1=Image.eval(im.split()[1],lambda v:255 if v>9 else 0).getbbox();m=int(im.width*.05)
        im=im.crop((max(0,x0-m),max(0,y0-m),min(im.width,x1+m),min(im.height,y1+m*2)))
    W=440 if n in("land","tower") else 250 if big else 300
    im=im.resize((W,round(W*im.height/im.width)),Image.BOX);a=np.asarray(im).astype(float)/255;l,m,e=a[...,0],a[...,1],a[...,2]
    k=(.1+1.3*l**1.25+.35*e)*m if light else np.maximum(0,(1-l)**1.15*1.06-.03)*(1 if not big else np.where(m>.3,1,.8))+(.1+.3*e)*m
    if not light:
        # Floor shadows fade out before the edge, so nothing ends in a straight cut.
        h,w=k.shape;y,x=np.mgrid[0:h,0:w];d=np.minimum.reduce([x,w-1-x,y,h-1-y])/(min(h,w)*.12);f=np.clip(d,0,1);k=np.where(m>.3,k,k*f)
    save(k,n);print(n,im.size,os.path.getsize(f"{out}/{n}.png")//1024,"KB")
for n,box in dict(sand=None,copper=None,iron=None,clay=None).items():
    im=ImageOps.fit(Image.open(f"public/photos/{n}.jpg").convert("L").crop((0,0,900,1080) if n=="iron" else None),(300,360),Image.LANCZOS)
    im=ImageOps.autocontrast(im,cutoff=2);a=np.asarray(ImageOps.equalize(im)).astype(float)/255*.5+np.asarray(im)/255*.5
    save(np.clip((1-a)*1.05-.04,0,1),n)
