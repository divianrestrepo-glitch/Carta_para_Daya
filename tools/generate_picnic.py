"""Original 16-bit picnic mat and props for the Daya adventure.
World anchor (82,44); transparent PNG, native game pixel resolution."""
from pathlib import Path
import argparse, math
from PIL import Image,ImageDraw
ap=argparse.ArgumentParser();ap.add_argument('--repo',type=Path,default=Path(__file__).resolve().parent.parent);ap.add_argument('--out',type=Path);args=ap.parse_args()
out=args.out or args.repo.resolve()/'assets/adventure/picnic-setup.png';out.parent.mkdir(parents=True,exist_ok=True)
im=Image.new('RGBA',(164,114));d=ImageDraw.Draw(im);CX,CY=82,44
def xy(pt):return (pt[0]+CX,pt[1]+CY)
def poly(pts,c):d.polygon([xy(p) for p in pts],fill=c)
def r(x,y,w,h,c):d.rectangle((x+CX,y+CY,x+CX+w-1,y+CY+h-1),fill=c)
def line(pts,c,w=1):d.line([xy(p) for p in pts],fill=c,width=w)
def el(x,y,rx,ry,c):
 box=(x-rx+CX,y-ry+CY,x+rx+CX,y+ry+CY)
 if isinstance(c,tuple) and len(c)==4 and c[3]<255:
  layer=Image.new('RGBA',im.size)
  ImageDraw.Draw(layer).ellipse(box,fill=c)
  im.alpha_composite(layer)
 else:d.ellipse(box,fill=c)
def dot(x,y,c):d.point(xy((x,y)),fill=c)
def star(x,y,c):
 for dx,dy in [(0,-1),(-1,0),(0,0),(1,0),(0,1)]:dot(x+dx,y+dy,c)
# Gentle soft-pixel shadow under the quilt. Draw the shadow on a separate layer
# so the translucent tone remains consistent where the two ellipses overlap.
el(0,34,68,13,(77,102,65,85))
# A generous lavender-and-cream plaid cloth spread in perspective.
outer=[(-51,-22),(51,-22),(56,-13),(64,14),(70,39),(67,42),(-67,42),(-70,39),(-64,14),(-56,-13)]
poly(outer,'#8E78BB')
poly([(-49,-20),(49,-20),(54,-12),(62,14),(68,39),(-68,39),(-62,14),(-54,-12)],'#E8CFE9')
# Five wide gingham rows and six checks with expanding width toward the viewer.
ys=[-18,-8,3,15,27,38];cols=8
def edge(y):return 50+(y+18)*17/56
for j in range(len(ys)-1):
 y0,y1=ys[j],ys[j+1]
 for k in range(cols):
  x0=-edge(y0)+2*edge(y0)*k/cols;x1=-edge(y0)+2*edge(y0)*(k+1)/cols
  X0=-edge(y1)+2*edge(y1)*k/cols;X1=-edge(y1)+2*edge(y1)*(k+1)/cols
  color=('#B3A0DB' if (j+k)%2==0 else '#FFF1E5')
  poly([(round(x0),y0),(round(x1),y0),(round(X1),y1),(round(X0),y1)],color)
  # a faint thread at the upper edge of each checked patch.
  line([(round(x0)+1,y0+1),(round(x1)-1,y0+1)],'#C7B7E6' if (j+k)%2==0 else '#FFF7EE')
# Stitching, soft folds, and trim, all following the trapezoid's edges.
line([(-50,-19),(50,-19)],'#F6DFEF',2)
line([(-50,-18),(-57,2),(-68,38)],'#CBB5E3',2)
line([(50,-18),(57,2),(68,38)],'#A18DCB',2)
line([(-67,39),(67,39)],'#E7D4EF',2)
line([(-65,41),(65,41)],'#AD91D3')
for x in range(-64,65,5):
 r(x,42,2,2,'#E9D6ED');dot(x+1,44,'#F6E5EC')
# A folded corner at the front, suggesting a soft fabric rather than a rigid tile.
poly([(54,29),(68,39),(58,41),(54,37)],'#C2A8E0')
line([(54,29),(58,36),(67,39)],'#F6DFEF')
poly([(-68,39),(-59,31),(-57,37),(-62,41)],'#D7C2E8')
# Small scattered petals resting on the cloth.
for x,y in [(-42,11),(37,28),(-8,-12),(56,18),(-44,34),(3,34)]:
 r(x,y,2,1,'#EDB4C7')
# Left rear: rose lemonade bottle with ivory glass shine and pink-red cap.
el(-52,5,10,3,(96,77,128,67))
poly([(-57,-16),(-56,-22),(-55,-24),(-55,-30),(-49,-30),(-49,-24),(-47,-21),(-47,-16),(-43,-13),(-43,2),(-45,5),(-59,5),(-61,2),(-61,-13)],'#B6ADB9')
poly([(-56,-16),(-55,-22),(-54,-24),(-54,-29),(-50,-29),(-50,-24),(-48,-20),(-48,-16),(-44,-13),(-44,1),(-46,4),(-58,4),(-60,1),(-60,-13)],'#FFFAEC')
poly([(-59,-9),(-45,-9),(-45,1),(-47,3),(-57,3),(-59,1)],'#F3C3BE')
r(-59,-10,14,2,'#FAD9CC');r(-58,-7,12,6,'#F5D1C7');r(-58,-7,2,8,'#FFF3EB')
r(-55,-33,6,4,'#CE7289');r(-55,-33,6,1,'#F9ADB3');r(-54,-29,4,2,'#E9D7C9')
r(-58,-13,3,3,'#FFFDF5');line([(-60,-10),(-60,0),(-57,3)],'#FFFDF5')
# A little cream label, strawberry mark.
r(-56,-6,8,4,'#FFF0D9');r(-53,-5,3,2,'#D77F96');dot(-52,-6,'#8DAF7A')
# Right rear: woven basket filled with lavender cloth, with a softly arched handle.
el(50,9,18,5,(97,70,102,80))
# Handle: stepped arch, broad enough to read in pixel art.
poly([(38,-11),(38,-24),(41,-29),(47,-32),(54,-32),(60,-29),(63,-24),(63,-11),(59,-11),(59,-23),(56,-27),(53,-28),(48,-28),(44,-26),(42,-22),(42,-11)],'#A77B48')
line([(40,-12),(40,-23),(43,-27),(48,-30),(54,-30),(59,-27),(61,-23),(61,-12)],'#F0C77A',2)
# Basket opening and cloth tucked under the rim.
poly([(35,-10),(37,-15),(43,-17),(59,-17),(65,-14),(68,-10),(65,-6),(39,-6)],'#936D45')
poly([(38,-11),(40,-14),(44,-15),(59,-15),(63,-13),(65,-10),(62,-8),(40,-8)],'#C2A080')
poly([(41,-13),(45,-15),(51,-15),(53,-11),(57,-15),(61,-14),(63,-9),(61,-6),(41,-6)],'#F6E6EF')
r(43,-12,6,4,'#B5A0D9');r(51,-14,4,4,'#A896D5');r(57,-11,5,4,'#C5B3E3')
# Golden wicker body with staggered little woven rectangles.
poly([(35,-9),(68,-9),(66,7),(63,11),(40,11),(37,7)],'#A97B47')
poly([(36,-8),(67,-8),(65,7),(62,10),(41,10),(38,7)],'#D8AA61')
for row,yy in enumerate(range(-6,9,4)):
 for xx in range(39+(row%2)*4,64,8):
  r(xx,yy,min(6,65-xx),2,'#F0CC82')
  if xx+1<65:dot(xx+1,yy,'#F8DA97')
 r(37+(1 if yy>4 else 0),yy,2,2,'#B98B50')
r(36,-9,31,2,'#F3D28A');r(37,-7,30,1,'#BC8C52')
line([(40,9),(62,9)],'#B18A51')
# Front of the picnic: mint-rimmed plate with golden crescent pastries.
def plate(x,y,rx,ry):
 el(x,y+2,rx+1,ry,(108,88,143,74));el(x,y,rx,ry,'#B7DACB');el(x,y-1,rx-2,ry-2,'#FFF8E9');line([(x-rx+3,y+2),(x-4,y+ry-1),(x+5,y+ry-1),(x+rx-3,y+2)],'#91C5B7')
plate(-7,22,15,9)
# Crescent pastry, layered flaky arcs.
def croissant(x,y):
 poly([(x-7,y-2),(x-4,y-5),(x+2,y-5),(x+6,y-2),(x+8,y+1),(x+6,y+3),(x+3,y+2),(x+2,y),(x-2,y),(x-3,y+2),(x-6,y+3),(x-8,y+1)],'#B88449')
 poly([(x-6,y-2),(x-3,y-4),(x+2,y-4),(x+5,y-2),(x+7,y+1),(x+5,y+2),(x+3,y+1),(x+2,y-1),(x-2,y-1),(x-4,y+1),(x-6,y+2),(x-7,y)],'#ECC073')
 line([(x-4,y-3),(x-2,y-4),(x-1,y-2)],'#F9DA96');line([(x+2,y-3),(x+3,y-2),(x+3,y)],'#DCA161')
 dot(x-5,y-1,'#FFF0B0');dot(x+4,y-2,'#FCE09D')
croissant(-8,19);croissant(-3,24)
for x,y in [(-18,23),(5,21),(0,28),(-13,27)]:dot(x,y,'#CF9A5B')
# Another small plate of strawberries, rendered as a handful of tiny hearts.
plate(24,25,12,8)
def strawberry(x,y):
 poly([(x-3,y-2),(x-2,y-3),(x+2,y-3),(x+3,y-2),(x+2,y+1),(x,y+3),(x-2,y+1)],'#D77B8F')
 line([(x-2,y-2),(x,y-3),(x+1,y-2)],'#F3A9B0');r(x-1,y-4,3,1,'#7B9D6B');dot(x,y-3,'#A7C680');dot(x-1,y,'#FFCED0')
for x,y in [(20,23),(25,21),(28,26),(22,28)]:strawberry(x,y)
# Two small cups with rosy drinks and delicate handles.
def cup(x,y):
 el(x,y+4,6,2,(90,76,117,63))
 r(x+4,y-3,3,5,'#CBB3CF');r(x+5,y-2,1,3,'#FFF4EF')
 poly([(x-5,y-5),(x+4,y-5),(x+4,y+3),(x+2,y+5),(x-3,y+5),(x-5,y+3)],'#C2B0C6')
 poly([(x-4,y-4),(x+3,y-4),(x+3,y+3),(x+1,y+4),(x-2,y+4),(x-4,y+2)],'#FFF2E8')
 r(x-3,y-3,6,4,'#E6ABB3');r(x-3,y-3,6,1,'#F8CFCA')
 r(x-3,y-2,1,4,'#FFF2E8');dot(x+2,y+2,'#E5BBC7')
cup(-35,19);cup(46,23)
# Tiny bunch of daisies in the lower-left corner of the quilt, distinct from the meadow.
for x,y in [(-51,23),(-47,27),(-55,29)]:
 line([(x,y+1),(x+4,34)],'#739D6B')
 r(x-2,y-1,5,3,'#FFF6E9');r(x-1,y-2,3,5,'#FFF6E9');r(x-1,y,2,2,'#DAB873')
line([(-49,33),(-44,32)],'#C48AA6')
im.save(out)
print('Picnic original',im.size,im.getbbox())
