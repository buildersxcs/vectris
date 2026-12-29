"""Each illustration alone, centred on a roomy transparent canvas. Object and ground shadow are separate layers."""
from PIL import Image,ImageFilter
import numpy as np,glob,os,sys
OUT="Vectris assets/2 Illustrations/"
for d in("Dark ink","Light ink"): os.makedirs(OUT+d,exist_ok=True)
FILL=.6
def path(k,ox,oy,s):
    p=[]
    for y,x in zip(*np.nonzero(k>.01)):
        r=float(k[y,x])**.6*s*.54
        if r>=s*.055: p.append(f"M{ox+x*s+s/2-r:.1f} {oy+y*s+s/2:.1f}a{r:.1f} {r:.1f} 0 1 0 {2*r:.1f} 0a{r:.1f} {r:.1f} 0 1 0 {-2*r:.1f} 0")
    return "".join(p)
def put(name,obj,shadow,light,wide):
    W,H=(4800,3200) if wide else (4000,4000);h,w=obj.shape;s=min(W*(FILL+.06)/w,H*FILL/h);ox,oy=(W-w*s)/2,(H-h*s)/2
    for d,c,k,sh in(("Dark ink","#2A1A11",obj,shadow),("Light ink","#F4F2F1",light,None)):
        # The shadow reaches past the object, so it is drawn in the object's own coordinates.
        g=(f'<path id="shadow" fill="{c}" d="{path(sh[0],ox-sh[1]*s,oy-sh[2]*s,s)}"/>' if sh is not None else "")+f'<path id="object" fill="{c}" d="{path(k,ox,oy,s)}"/>'
        open(f"{OUT}{d}/{name}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{g}</svg>')
for f in sorted(glob.glob(f"x-{sys.argv[1]}.png" if len(sys.argv)>1 else "x-*.png")):
    n=f[2:-4];wide=n in("power-network","power-line");im=Image.open(f).convert("RGB");m=im.split()[1];bb=m.point(lambda v:255 if v>9 else 0).getbbox()
    edge=min(bb[0],bb[1],im.width-bb[2],im.height-bb[3]);print(n,"room to frame edge:",edge,"" if edge>20 else "<<< CUT")
    cells=340 if wide else 200;step=max(bb[2]-bb[0],(bb[3]-bb[1]))/cells;pad=round(.2*cells)
    box=(bb[0]-pad*step,bb[1]-pad*step,bb[2]+pad*step,bb[3]+pad*step);cw=round((box[2]-box[0])/step);ch=round((box[3]-box[1])/step)
    big=Image.new("RGB",(round(box[2]-box[0]),round(box[3]-box[1])),(255,0,0));big.paste(im,(-round(box[0]),-round(box[1])));a=np.asarray(big.resize((cw,ch),Image.BOX))/255.;l,mk,e=a[...,0],a[...,1],a[...,2]
    dark=np.maximum(0,(1-l)**1.15*1.06-.03)+(.1+.3*e)*mk;near=np.asarray(Image.fromarray((mk>.3).astype("uint8")*255).filter(ImageFilter.GaussianBlur(cells*.055)))/255.
    solid=mk>.3;obj=np.clip(np.where(solid,dark,0),0,1);sh=np.clip(np.where(solid,0,dark)*np.clip(near*2.6,0,1),0,1)
    lt=np.clip((.05+.95*l**1.7+.2*e)*mk,0,1)
    ys,xs=np.nonzero(solid);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    put(n,obj[y0:y1,x0:x1],(sh,x0,y0),lt[y0:y1,x0:x1],wide)
from PIL import ImageOps
for n in("sand","copper","iron","clay"):
    a=1-np.asarray(Image.open(f"public/dots/{n}.png").crop((0,30,300,330)).resize((180,180),Image.BOX))/255.
    put("texture-"+n,1-a,None,a,False)
