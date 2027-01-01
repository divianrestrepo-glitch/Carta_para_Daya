from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import numpy as np,json,math,collections,argparse,subprocess
parser=argparse.ArgumentParser(description='Regenerate the original chibi atlas from the wardrobe art.')
parser.add_argument('--repo',type=Path,default=Path(__file__).resolve().parent.parent)
parser.add_argument('--preview',type=Path,default=None)
args=parser.parse_args();ROOT=args.repo.resolve();OUT=ROOT/'assets/adventure'
OUT.mkdir(parents=True,exist_ok=True)
CAT=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm');const c={window:{}};vm.runInNewContext(fs.readFileSync(process.argv[1],'utf8'),c);console.log(JSON.stringify(c.window.DAYA_WARDROBE))",str(ROOT/'assets/wardrobe.js')],text=True))
TW,TH=40,48;CX=20
DIRS=range(4);FRAMES=range(3)
# 0 front, 1 back, 2 right, 3 left. Ground/foot anchor: (20,45).
Y_SRC=np.array([0,20,52,58,94,110,144,173,186,192],float)
Y_DST=np.array([-4,6,22,24,32,35,40,44,46,47],float)
def blank():return Image.new('RGBA',(TW,TH))
def poly(im,pts,color):ImageDraw.Draw(im).polygon(pts,fill=color)
def rect(im,x,y,w,h,c):
 if w>0 and h>0:ImageDraw.Draw(im).rectangle((x,y,x+w-1,y+h-1),fill=c)
def line(im,pts,c,w=1):ImageDraw.Draw(im).line(pts,fill=c,width=w)
def pixel(im,x,y,c):
 if 0<=x<TW and 0<=y<TH:ImageDraw.Draw(im).point((x,y),fill=c)
def paste(im,src,x=0,y=0):im.alpha_composite(src,(int(x),int(y)))
def mirror(im):return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
def dark(c,t=.73):return tuple(round(v*t) for v in c[:3])+(255,)
def light(c,t=.24):return tuple(round(v+(255-v)*t) for v in c[:3])+(255,)
def logical(file):
 path=file.split('?')[0]
 f=ROOT/path
 return Image.open(f).convert('RGBA').resize((128,192),Image.Resampling.NEAREST)
def color_of(im,region=None,default=(125,91,119,255)):
 a=np.array(im.crop(region) if region else im)
 a=a[a[:,:,3]>=150][:,:3]
 if not len(a):return default
 # Choose main chromatic colors; avoid black outline pixels and incidental glints.
 l=a.mean(1);mid=a[(l>np.percentile(l,25))&(l<np.percentile(l,85)+1)]
 if not len(mid):mid=a
 q=(mid//12)*12+6; c=collections.Counter(map(tuple,q)).most_common(1)[0][0]
 near=mid[np.abs(mid-c).sum(1)<42]
 if len(near):c=tuple(np.median(near,axis=0).astype(int))
 return tuple(map(int,c))+(255,)
def warp(im,kind='body',clip=None):
 # Source pixel art retains actual textures, bangs, trims and patterns.
 a=np.array(im);dst=np.zeros((TH,TW,4),np.uint8)
 for y in range(TH):
  sy=int(np.interp(y,Y_DST,Y_SRC)+.5)
  if not 0<=sy<192:continue
  if clip and not clip[0]<=sy<clip[1]:continue
  if kind=='head':scale=.55 if sy<=52 else .45
  elif kind=='torso':scale=.34
  elif kind=='leg':scale=.38
  else:scale=.40
  for x in range(TW):
   sx=round(63.5+(x-19.5)/scale)
   if 0<=sx<128:
    dst[y,x]=a[sy,sx]
 # Keep transparent blanks sharp.
 dst[dst[:,:,3]<22]=0
 return Image.fromarray(dst,'RGBA')
def crop_alpha(im,box):
 out=im.copy();m=Image.new('L',im.size,0);ImageDraw.Draw(m).rectangle(box,fill=255)
 out.putalpha(Image.fromarray(np.minimum(np.array(m),np.array(out.getchannel('A')))))
 return out
def horizontal(im,width,offset=0):
 # Centered projection for profile, without changing the vertical pixel scale.
 out=blank();piece=im.resize((width,TH),Image.Resampling.NEAREST);paste(out,piece,(TW-width)//2+offset,0);return out
def step_legs(im,frame,dir):
 if frame==0:return im.copy()
 out=im.copy();out.paste((0,0,0,0),(0,38,TW,TH))
 sign=1 if frame==1 else -1
 # A small alternating stride; upper torso stays stable.
 for side,(x0,x1) in enumerate([(0,20),(20,TW)]):
  part=im.crop((x0,38,x1,TH));dy=(sign if side==0 else -sign)
  dx=0
  if dir in (2,3):dx=dy*(1 if dir==2 else -1)
  # Start below hemline. The 1-pixel overlap keeps knees connected.
  if dy>0:
   paste(out,im.crop((x0,38,x1,39)),x0,38)
  paste(out,part,x0+dx,38+dy)
 return out
SKIN=(248,205,199,255);SKIN_LIGHT=(255,224,218,255);SKIN_SHADE=(221,157,158,255);SKIN_OUT=(128,82,91,255);OUTLINE=(71,44,66,255)
EYES=(98,60,43,255)
BASE_LOG=Image.open(ROOT/'assets/avatar-base.webp').convert('RGBA').resize((128,192),Image.Resampling.NEAREST)
BASE_HEAD=warp(BASE_LOG,'head',(0,57))
# An original miniature chibi body, face derived from the supplied model and rebuilt in profile.
def head(dir):
 if dir==0:
  im=BASE_HEAD.copy()
  # Tiny shaded, expressive eyes and cheeks rather than a blank rectangular face.
  rect(im,15,16,2,2,EYES);rect(im,23,16,2,2,EYES);pixel(im,15,16,'#FFF3E1');pixel(im,23,16,'#FFF3E1')
  rect(im,13,19,2,1,'#E9A2A7');rect(im,25,19,2,1,'#E9A2A7');rect(im,19,20,2,1,'#AC6F7B')
  return im
 im=blank()
 if dir==1:
  poly(im,[(14,7),(25,7),(28,10),(29,15),(27,20),(23,23),(16,23),(12,20),(10,15),(11,10)],SKIN_OUT)
  poly(im,[(14,8),(25,8),(27,11),(28,15),(26,19),(23,22),(16,22),(13,19),(11,15),(12,11)],SKIN)
  rect(im,11,15,2,3,SKIN_SHADE);rect(im,27,15,2,3,SKIN_SHADE);rect(im,17,22,6,3,SKIN_SHADE)
  return im
 poly(im,[(15,7),(24,7),(27,10),(28,13),(28,16),(29,17),(28,19),(26,20),(23,23),(16,23),(13,20),(12,16),(12,11)],SKIN_OUT)
 poly(im,[(15,8),(24,8),(26,10),(27,14),(27,16),(28,17),(27,19),(23,22),(16,22),(14,20),(13,16),(13,11)],SKIN)
 rect(im,14,14,3,4,SKIN_SHADE);rect(im,15,15,2,2,SKIN_LIGHT)
 rect(im,25,15,2,2,EYES);pixel(im,25,15,'#FFF4E7');pixel(im,26,19,'#D68E96');rect(im,17,22,6,3,SKIN_SHADE)
 return mirror(im) if dir==3 else im
def body(dir,frame):
 im=blank();side=dir in (2,3)
 # Legs and default fitted shorts, with the correct pale complexion.
 if not side:
  for x in (15,21):
   poly(im,[(x,33),(x+5,33),(x+4,40),(x+4,44),(x+1,45),(x,43)],SKIN_OUT)
   rect(im,x+1,35,3,8,SKIN);rect(im,x+1,42,3,2,SKIN_SHADE)
  poly(im,[(14,30),(25,30),(26,33),(25,35),(21,35),(20,34),(19,35),(14,35),(13,33)],'#817985')
  rect(im,15,31,10,2,'#C8C5CE')
 else:
  poly(im,[(16,33),(24,33),(25,39),(24,44),(21,45),(19,44),(18,40),(16,44),(13,44),(14,39)],SKIN_OUT)
  rect(im,17,35,6,7,SKIN);rect(im,14,40,3,3,SKIN_SHADE);rect(im,21,42,3,2,SKIN_LIGHT);rect(im,16,32,9,3,'#B8B2C0')
 # A narrow torso and articulated arms. The clothes layer sits on top of it.
 poly(im,[(16,23),(23,23),(26,25),(26,30),(25,32),(14,32),(13,29),(13,25)],SKIN_OUT)
 poly(im,[(16,24),(23,24),(25,26),(25,31),(14,31),(14,26)],SKIN)
 rect(im,16,25,7,4,'#C9C8CF');rect(im,15,26,1,4,'#A6A2AE');rect(im,23,26,1,4,'#A6A2AE');rect(im,16,29,7,1,'#92909D')
 # Arms swing along the body; this avoids the outstretched pose of the large dressing doll.
 if not side:
  arm_y=25
  for x in (11,26):
   poly(im,[(x+1,arm_y),(x+3,arm_y),(x+4,arm_y+2),(x+3,arm_y+6),(x+2,arm_y+8),(x,arm_y+7),(x,arm_y+3)],SKIN_OUT)
   rect(im,x+1,arm_y+2,2,5,SKIN)
 else:
  poly(im,[(18,24),(22,24),(23,26),(22,32),(20,34),(18,32),(18,26)],SKIN_OUT)
  rect(im,19,26,3,6,SKIN)
 paste(im,head(dir))
 im=step_legs(im,frame,dir)
 if dir==3: # profile body is symmetric except the head, so the head is already facing left
  pass
 return im
def silhouette_fill(back,front,dir):
 # Actual outer silhouette is preserved for every hairstyle; closed head shape and loose locks
 # are reconstructed for the unseen back using the original palette, not a generic hairstyle.
 c=color_of(back);sh=dark(c,.74);hi=light(c,.28)
 bw=warp(back,'head');fw=warp(front,'head')
 if dir==0:return bw,fw
 out=blank()
 if dir==1:
  # Fill skull behind the original hair rim.
  poly(out,[(14,7),(24,7),(27,10),(28,14),(27,19),(24,22),(16,22),(12,19),(11,15),(12,10)],sh)
  poly(out,[(14,8),(24,8),(26,11),(27,15),(26,19),(23,21),(16,21),(13,19),(12,15),(13,11)],c)
  return bw,out
 # Profile: narrow the true silhouette and move it toward the nape.
 rear=horizontal(bw,34,-2)
 if dir==3:rear=mirror(rear)
 return rear,fw
def hair_layers(item,dir):
 src=logical(item['src']);back=logical(item['backSrc']);b=warp(back,'head');f=warp(src,'head')
 c=color_of(back);lo=dark(c,.68);shadow=dark(c,.86);hi=light(c,.24)
 if dir==0:return b,f
 if dir==1:
  out=blank()
  # Fill inside the scalp, retaining the real silhouette's shape/volume.
  poly(out,[(14,7),(24,7),(27,10),(28,14),(27,19),(24,22),(16,22),(12,19),(11,15),(12,10)],lo)
  poly(out,[(14,8),(24,8),(26,11),(27,15),(26,19),(23,21),(16,21),(13,19),(12,15),(13,11)],c)
  # Loose long hair has a continuous back; pigtails/ponytails keep their separated silhouette.
  idx=int(item['id'][:2]);ends=b.getbbox()[3] if b.getbbox() else 22
  if idx in list(range(21,31))+[33,34,44,45,46,47] and ends>25:
   for y in range(19,ends):
    xs=np.where(np.asarray(b)[y,:,3]>80)[0]
    if len(xs):
     left=max(8,int(xs.min())+1);right=min(31,int(xs.max())-1)
     if right>left:rect(out,left,y,right-left+1,1,lo if y==ends-1 else c)
   for x in (15,20,24):
    line(out,[(x,20),(x-1,min(ends-2,26)),(x,min(ends-2,30))],shadow)
  paste(out,b)
  # Original highlights at the crown, with a subtle original back sheen.
  line(out,[(14,11),(17,9),(21,9),(24,11)],hi);line(out,[(14,12),(16,11),(19,10)],light(c,.13))
  h=blank();tone=light(c,.11);deep=dark(c,.80)
  line(h,[(15,12),(14,15),(14,18),(15,min(ends-1,23))],tone)
  line(h,[(19,12),(18,16),(18,20),(19,min(ends-1,24))],tone)
  line(h,[(24,12),(25,16),(24,20),(24,min(ends-1,24))],deep)
  if ends>25:
   line(h,[(15,23),(14,26),(16,min(ends-2,30))],tone);line(h,[(22,23),(23,26),(22,min(ends-2,30))],deep)
  h.putalpha(Image.fromarray(np.minimum(np.array(h.getchannel('A')),np.array(out.getchannel('A')))));paste(out,h)
  return blank(),out
 # Profile facing right: transformed actual rear outline and side-swept cap.
 # The front face remains visible at the nose/eye; no mirrored front-facing eyes.
 rear=horizontal(b,34,-2);cap=blank()
 poly(cap,[(14,7),(23,7),(26,9),(26,12),(23,13),(22,15),(20,16),(20,20),(17,22),(13,20),(11,17),(11,11)],lo)
 poly(cap,[(14,8),(23,8),(25,10),(25,12),(22,13),(21,15),(19,16),(19,20),(16,21),(13,19),(12,16),(12,11)],c)
 # Use the real front fringe at the forehead, but never cover the profile eye.
 ff=horizontal(f,32,-1);ff=crop_alpha(ff,(0,0,26,14));paste(cap,ff)
 # On styles with long front locks, preserve the side-lock at the nape.
 idx=int(item['id'][:2])
 if idx in list(range(21,35))+[41,42,43,44,45,46,47,48,49,50]:
  tail=horizontal(f,34,-3);tail=crop_alpha(tail,(0,19,19,47));paste(cap,tail)
 line(cap,[(14,11),(16,9),(20,9),(23,10)],hi)
 if dir==3:return mirror(rear),mirror(cap)
 return rear,cap
def sleeve_color(src):
 return color_of(src,(29,65,46,90),color_of(src))
def top_layer(src,item,dir):
 # Torso/neckline, sampled from the exact garment. Original stripe/trim details survive.
 a=warp(src,'torso',(52,105));a=crop_alpha(a,(12,21,27,35))
 c=color_of(src,(47,56,81,93));s=sleeve_color(src);sl=dark(s,.76);sh=light(s,.18)
 idx=int(item['id'][:2])
 if dir==0:
  out=blank()
  if idx in [1,2,8,9,10]:
   for x in (11,26):
    poly(out,[(x+1,25),(x+3,25),(x+4,27),(x+3,32),(x+2,33),(x,32),(x,27)],sl)
    rect(out,x+1,27,2,5,s);pixel(out,x+1,29,sh)
  elif idx not in [4,5,7]:
   for x in (12,25):rect(out,x,25,3,3,sl);rect(out,x+1,25,2,2,s)
  paste(out,a);return out
 if dir==1:
  out=blank()
  # Turn the garment around: preserve neckline and color, no front graphic on the back.
  poly(out,[(15,24),(24,24),(27,26),(26,31),(25,33),(14,33),(13,31),(12,26)],dark(c,.71))
  poly(out,[(15,25),(24,25),(26,26),(25,31),(24,32),(15,32),(14,31),(13,26)],c)
  if idx in [1,2,8,9,10]:
   for x in (11,26):rect(out,x,26,3,7,sl);rect(out,x+1,27,2,5,s)
  elif idx not in [4,5,7]:
   rect(out,12,25,3,3,s);rect(out,25,25,3,3,s)
  if idx in [6,8,9]:
   for y in (27,29,31):rect(out,15,y,10,1,dark(c,.82))
  if idx==3:
   rect(out,15,30,10,3,'#F0E4E6');rect(out,15,25,2,5,s);rect(out,23,25,2,5,s)
  line(out,[(15,25),(17,25),(18,26),(21,26),(22,25),(24,25)],light(c,.28))
  return out
 out=horizontal(a,32);out=crop_alpha(out,(14,21,26,35))
 if idx in [1,2,8,9,10]:
  poly(out,[(18,25),(22,25),(23,27),(22,32),(18,33),(17,31),(17,27)],sl);rect(out,18,27,4,4,s);pixel(out,18,27,sh)
 elif idx not in [4,5,7]:
  rect(out,18,25,5,3,sl);rect(out,19,26,3,2,s)
 return mirror(out) if dir==3 else out
def lower_layer(src,kind,dir,frame,item):
 a=warp(src,'leg',(88,192))
 if kind=='socks':a=warp(src,'leg',(100,192))
 if kind=='shoes':a=warp(src,'leg',(130,192))
 # In a side profile, both legs are closer to one another; collapse width gently.
 if dir in (2,3):
  a=horizontal(a,31)
  if dir==3:a=mirror(a)
 elif dir==1:a=mirror(a)
 # Move the lower legs only, leaving skirt/waist intact. Long jeans follow the stride.
 if kind in ['socks','shoes'] or (kind=='bottom' and int(item['id'][:2])>=8):a=step_legs(a,frame,dir)
 return a
def accessory_layers(item,src,dir):
 a=warp(src,'head')
 idx=int(item['id'][:2]);hat=idx>=15
 if dir==0:return a
 if dir==1:
  if hat and item.get('backSrc'):
   b=warp(logical(item['backSrc']),'head')
   if b.getbbox():return b
  return mirror(a)
 if hat:
  a=horizontal(a,34,1)
  return mirror(a) if dir==3 else a
 box=a.getbbox()
 if not box:return a
 # An accessory shows on its actual side; a back-facing piece stays at the hair edge.
 v=a.crop(box);w,h=v.size
 center=(box[0]+box[2])/2;left=center<20
 # Right-facing profile exposes the character's left cheek (viewer right in frontal view).
 near=(not left) if dir==2 else left
 out=blank()
 if near:
  v=v.resize((max(2,w-1),h),Image.Resampling.NEAREST)
  paste(out,v,16 if dir==2 else 18,box[1])
 else:
  v=v.resize((max(1,w//3),max(2,h-2)),Image.Resampling.NEAREST)
  paste(out,v,25 if dir==2 else 12,box[1]+1)
 return out
def necklace(src,dir):
 a=warp(src,'torso',(53,80))
 if dir==0:
  # Preserve the pendant in miniature; a single bright pixel is still visible as jewelry.
  c=color_of(src,(57,61,72,78));pixel(a,20,27,c);return a
 if dir==1:
  out=blank();line(out,[(17,24),(20,25),(22,24)],'#94848D');return out
 return horizontal(a,32,1) if dir==2 else mirror(horizontal(a,32,1))
def bag_layer(item,src,dir):
 idx=int(item['id'][:2]);left=idx in (1,4,6);shoulder=idx in (5,6);cross=idx in (2,3);hand=not(shoulder or cross)
 # Resize the authentic illustrated bag body, excluding its long human-scale strap.
 boxes={1:(13,114,48,135),2:(77,97,115,125),3:(79,99,116,124),4:(14,114,48,137),5:(70,85,104,111),6:(27,85,61,107),7:(78,110,113,138)}
 b=src.crop(boxes[idx]);bb=b.getbbox()
 if bb:b=b.crop(bb)
 size=(10,7 if idx!=7 else 9);b=b.resize(size,Image.Resampling.NEAREST)
 c=color_of(src);strapc=dark(c,.70);out=blank()
 if dir==1:left=not left
 x=7 if left else 25;y=31 if hand else 29
 if shoulder:x=8 if left else 23;y=28
 if cross:x=7 if left else 24;y=29
 if dir in (2,3):
  near=(not left) if dir==2 else left
  x=(23 if dir==2 else 7) if near else (10 if dir==2 else 20)
  y=31 if hand else 29
 if hand:
  line(out,[(x+2,y+1),(x+2,y-2),(x+4,y-3),(x+7,y-2),(x+7,y+1)],strapc)
 elif shoulder:
  sx=15 if x<20 else 25
  line(out,[(x+2,y+1),(sx,25),(sx,23),(sx+1,23),(x+8,y+1)],strapc)
 else:
  sx=25 if x<20 else 15
  line(out,[(sx,24),(20,27),(x+5,y+1)],strapc)
 paste(out,b,x,y)
 return out
# Sprite atlas packer. Identical tiles are deduplicated and every ID has a 4-direction lookup;
# walking frames are generated per lower-body piece and the base.
class Atlas:
 def __init__(self):self.tiles=[];self.hashes={}
 def add(self,img):
  k=img.tobytes()
  if k not in self.hashes:self.hashes[k]=len(self.tiles);self.tiles.append(img)
  return self.hashes[k]
 def static(self,fun):return [[self.add(fun(d))]*3 for d in DIRS]
 def animated(self,fun):return [[self.add(fun(d,f)) for f in FRAMES] for d in DIRS]
 def save(self,name):
  cols=16;rows=math.ceil(len(self.tiles)/cols);sheet=Image.new('RGBA',(cols*TW,rows*TH))
  for i,t in enumerate(self.tiles):paste(sheet,t,(i%cols)*TW,(i//cols)*TH)
  sheet.save(OUT/(name+'.png'),optimize=True)
  return {'file':'assets/adventure/'+name+'.png','cols':cols,'tiles':len(self.tiles)}
M={'width':TW,'height':TH,'anchor':[20,45],'atlases':{},'items':{}}
A=Atlas();M['base']=A.animated(body);M['atlases']['base']=A.save('base')
for key,items in CAT.items():
 A=Atlas();M['items'][key]={}
 for item in items:
  ident=item['id'];src=logical(item['src'])
  if key=='hair':
   pair=[hair_layers(item,d) for d in DIRS]
   rear=[[A.add(pair[d][0])]*3 for d in DIRS];front=[[A.add(pair[d][1])]*3 for d in DIRS]
   M['items'][key][ident]={'rear':rear,'front':front}
  elif key=='hairAccessory':
   entry={'front':A.static(lambda d:accessory_layers(item,src,d))}
   if item.get('oppositeSrc'):
    opp=logical(item['oppositeSrc']);entry['opposite']=A.static(lambda d:accessory_layers(item,opp,d))
   M['items'][key][ident]=entry
  elif key=='top':M['items'][key][ident]=A.static(lambda d:top_layer(src,item,d))
  elif key in ('bottom','shoes','socks'):M['items'][key][ident]=A.animated(lambda d,f:lower_layer(src,key,d,f,item))
  elif key=='necklace':M['items'][key][ident]=A.static(lambda d:necklace(src,d))
  elif key=='bag':M['items'][key][ident]=A.static(lambda d:bag_layer(item,src,d))
 M['atlases'][key]=A.save(key)
(OUT/'manifest.js').write_text('/* Original chibi sprite atlas — Daya, 4 direcciones y 3 fotogramas. */\nwindow.DAYA_ADVENTURE_ATLAS='+json.dumps(M,separators=(',',':'),ensure_ascii=False)+';\n',encoding='utf-8')
if args.preview:
 # Visual test sheet: composites using the same paint order as the runtime.
 atlases={k:Image.open(OUT/(k+'.png')).convert('RGBA') for k in M['atlases']}
 def tile(k,index):
  a=atlases[k];cols=M['atlases'][k]['cols'];x=index%cols*TW;y=index//cols*TH;return a.crop((x,y,x+TW,y+TH))
 def draw_sample(sel,d,f=0,side='original'):
  out=blank()
  def add(k,ref):
   if ref is not None:paste(out,tile(k,ref[d][f]))
  h=M['items']['hair'].get(sel.get('hair'),{});ac=M['items']['hairAccessory'].get(sel.get('hairAccessory'),{})
  add('hair',h.get('rear'));add('base',M['base'])
  for k in ['socks','shoes','bottom','top','bag','necklace']:add(k,M['items'][k].get(sel.get(k)))
  add('hair',h.get('front'))
  add('hairAccessory',ac.get('opposite') if side=='opposite' and ac.get('opposite') else ac.get('front'))
  if side=='both':add('hairAccessory',ac.get('opposite'))
  return out
 def selection(ids):return {k:CAT[k][i-1]['id'] for k,i in ids.items()}
 sels=[selection({'hair':22,'hairAccessory':14,'necklace':12,'top':3,'bottom':7,'socks':6,'shoes':2,'bag':5}),selection({'hair':49,'hairAccessory':1,'necklace':8,'top':10,'bottom':3,'socks':7,'shoes':5,'bag':7}),selection({'hair':3,'hairAccessory':20,'necklace':11,'top':1,'bottom':8,'socks':9,'shoes':4,'bag':4}),selection({'hair':37,'hairAccessory':15,'necklace':14,'top':9,'bottom':10,'socks':4,'shoes':1,'bag':3}),selection({'hair':30,'hairAccessory':16,'necklace':3,'top':5,'bottom':2,'socks':8,'shoes':6,'bag':6})]
 sheet=Image.new('RGB',(4*125+20,len(sels)*155+45),'#EFE1F3');dr=ImageDraw.Draw(sheet);font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
 for d,label in enumerate(['Frente','Espalda','Derecha','Izquierda']):dr.text((10+d*125,12),label,font=font,fill='#4B3255')
 for r,sel in enumerate(sels):
  for d in DIRS:
   im=draw_sample(sel,d).resize((TW*3,TH*3),Image.Resampling.NEAREST)
   bg=Image.new('RGBA',im.size,'#F9F0F7');bg.alpha_composite(im);sheet.paste(bg.convert('RGB'),(10+d*125,40+r*155))
 sheet.save(args.preview)
print('Atlas', {k:v['tiles'] for k,v in M['atlases'].items()})
print('Total',sum(len(v) for v in M['items'].values()))
