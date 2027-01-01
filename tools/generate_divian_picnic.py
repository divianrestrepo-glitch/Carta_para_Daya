"""Divian's compact seated adventure sprite. Uses the same original chibi
face and hair templates as Daya, recolored and dressed as the reference."""
from pathlib import Path
from PIL import Image,ImageDraw
import json,argparse
P=argparse.ArgumentParser();P.add_argument('--repo',type=Path,default=Path(__file__).resolve().parent.parent);P.add_argument('--out',type=Path,default=None)
args=P.parse_args();root=args.repo.resolve();p=root/'assets/adventure'
m=json.loads((p/'manifest.js').read_text().split('window.DAYA_ADVENTURE_ATLAS=')[1].strip().rstrip(';'))
def tile(k,n):
 a=Image.open(p/(k+'.png')).convert('RGBA');c=m['atlases'][k]['cols'];x=n%c*40;y=n//c*48
 return a.crop((x,y,x+40,y+48))
def blank():return Image.new('RGBA',(40,48))
base=tile('base',m['base'][0][0])
# Daya's same 16-pixel head and shoulder-level hairstyle provide the proportions.
hair=m['items']['hair']['27_ondas_elegantes']
rear=tile('hair',hair['rear'][0][0]);front=tile('hair',hair['front'][0][0])
# Bring the side waves in by just two pixels, while retaining the full head silhouette.
bbox=rear.getbbox();piece=rear.crop(bbox);piece=piece.resize((25,piece.height),Image.Resampling.NEAREST);hairrear=blank();hairrear.alpha_composite(piece,(7,bbox[1]))
im=blank();im.alpha_composite(hairrear);d=ImageDraw.Draw(im)
def poly(pts,c):d.polygon(pts,fill=c)
def rect(x,y,w,h,c):d.rectangle((x,y,x+w-1,y+h-1),fill=c)
def line(pts,c):d.line(pts,fill=c,width=1)
def dot(x,y,c):d.point((x,y),fill=c)
# The same compact 12-pixel torso and shoulder width as the walking doll.
skin='#D99B80';skinshade='#B87868';skinlit='#F0B49A'
ink='#3B293D';vest='#443446';vesthl='#6A4E65';fabric='#F6DCE3';light='#FFF0EB';fold='#BCA2B9';skirt='#3C2D41';skirthl='#654B62'
# Folded skirt and seated knees are kept under the torso, not spread sideways.
poly([(15,31),(24,31),(26,34),(28,36),(29,38),(27,39),(13,39),(11,38),(12,36),(14,34)],ink)
poly([(15,32),(24,32),(25,34),(27,36),(28,38),(26,38),(14,38),(12,37),(14,35)],skirt)
line([(16,34),(15,36),(13,37)],skirthl);line([(23,34),(24,36),(26,37)],'#59445B')
line([(17,36),(20,35),(23,36)],'#4C394D')
rect(13,38,4,1,'#2C212F');rect(23,38,4,1,'#2C212F');dot(14,38,'#685264');dot(24,38,'#685264')
# Ruffled high collar and blouse. Small sleeves bend inward to the lap.
poly([(15,23),(24,23),(27,25),(27,30),(25,33),(14,33),(12,30),(12,25)],ink)
poly([(15,24),(24,24),(26,25),(26,30),(24,32),(15,32),(13,30),(13,25)],fabric)
# Compact white puff sleeves with one bright ruffle and one shadow.
poly([(13,24),(15,25),(15,29),(15,31),(17,32),(16,34),(12,33),(11,31),(11,26)],ink)
poly([(13,25),(14,25),(14,29),(14,31),(16,32),(15,33),(12,32),(12,26)],fabric)
line([(12,26),(13,25),(13,28),(12,30),(14,32)],light)
poly([(24,25),(26,24),(28,26),(28,31),(27,33),(23,34),(22,32),(24,30),(24,27)],ink)
poly([(25,25),(26,25),(27,26),(27,31),(26,32),(24,33),(23,32),(25,30)],fabric)
line([(26,26),(26,28),(25,30),(26,31),(24,32)],light)
# Dark fitted vest with a narrow ivory waterfall of ruffles.
poly([(15,23),(17,23),(17,26),(19,29),(20,30),(22,27),(22,23),(24,23),(25,27),(24,32),(23,34),(20,33),(17,34),(15,32),(14,27)],ink)
poly([(15,24),(16,24),(17,27),(20,31),(23,27),(23,24),(24,24),(24,27),(23,32),(22,33),(20,32),(18,33),(16,32),(15,27)],vest)
line([(15,25),(16,27),(18,29)],vesthl);line([(24,25),(23,27),(21,29)],vesthl)
rect(17,23,6,1,fold);rect(17,24,6,1,light)
poly([(17,25),(22,25),(22,27),(20,30),(18,28)],fabric)
line([(17,26),(19,27),(21,26),(22,27)],fold);line([(18,28),(20,29),(21,28)],light)
# Small beaded necklace and cross, plus waistcoat buttons.
line([(16,24),(18,26),(20,27),(22,26),(23,24)],'#513C50')
dot(18,26,'#997C93');dot(22,26,'#997C93')
rect(20,27,1,3,'#9C8B9F');rect(19,28,3,1,'#D6CCD7');dot(20,27,'#F6E9F3')
dot(20,31,'#92718C');dot(20,32,'#92718C')
# Folded hands rest at the center of the lap; sleeves remain distinct.
line([(15,32),(17,33),(19,33)],fold);line([(24,32),(22,33),(20,33)],fold)
rect(16,33,3,1,skinlit);rect(21,33,3,1,skin);dot(19,34,skinshade);dot(20,34,skinshade)
# Recolor the original face to match Divian's warm complexion, preserving
# every contour and the proportions of Daya's miniature head.
head=base.crop((0,0,40,24))
for y in range(head.height):
 for x in range(head.width):
  r,g,b,a=head.getpixel((x,y))
  if not a:continue
  # Dark lashes and pupils remain dark; skin and contour use a warm palette.
  if r>185 and g>130 and b>125:
   new=(max(0,r-22),max(0,g-48),max(0,b-64),a)
  elif r>155 and g>100:
   new=(max(0,r-15),max(0,g-30),max(0,b-37),a)
  elif r>110 and r>g+10 and b>g:
   new=(r,max(0,g-8),max(0,b-13),a)
  else:new=(r,g,b,a)
  head.putpixel((x,y),new)
im.alpha_composite(head,(0,0))
# Same-sized eyes as Daya, one-pixel dark wing and softer mauve lips.
d=ImageDraw.Draw(im)
dot(14,15,'#50303F');dot(25,15,'#50303F');dot(26,14,'#453043')
dot(15,16,'#FFF2E4');dot(23,16,'#FFF2E4')
dot(18,20,'#AB5969');dot(19,20,'#BA6A77');dot(20,20,'#AB5969')
im.alpha_composite(front);d=ImageDraw.Draw(im)
# Tiny silver ear glint in the front curl.
dot(26,18,'#D3CAD8')
# Matching seated height. Daya's adventure renderer lowers the head by seven
# pixels when sitting, so this fixed pose uses the identical anchor.
seated=blank();seated.alpha_composite(im,(0,7))
out=args.out or p/'divian-picnic.png';out.parent.mkdir(parents=True,exist_ok=True);seated.save(out)
print('Divian seated',seated.size,seated.getbbox())
