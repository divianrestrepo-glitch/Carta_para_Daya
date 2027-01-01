"""Original pixel sprite for Divian seated in the picnic. 40×48 canvas,
ground anchor (20,44); drawn to match the adventure's chibi scale."""
from PIL import Image, ImageDraw
from pathlib import Path
import argparse
p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parent.parent);args=p.parse_args();OUT=args.repo.resolve()/'assets/adventure';OUT.mkdir(parents=True,exist_ok=True)
im=Image.new('RGBA',(40,48));d=ImageDraw.Draw(im)
def p(points,c):d.polygon(points,fill=c)
def r(x,y,w,h,c):d.rectangle((x,y,x+w-1,y+h-1),fill=c)
def line(points,c,w=1):d.line(points,fill=c,width=w)
def dot(x,y,c):d.point((x,y),fill=c)
# Warm black/plum hair, morena complexion, rose-white blouse and black vest.
ink='#342236';deep='#302137';hair='#463049';hairshade='#3A293D';hairmid='#5C405E';hairhi='#80577F';hairlit='#986B90'
edge='#78505A';skin='#D99A80';lit='#F2B39A';shade='#B8746B';blush='#C77983';pink='#E4A0A5';lip='#A95D70'
white='#F8E2E5';whitehi='#FFF1E9';silk='#DBC2D1';fold='#B397AD';dark='#2E2535';vest='#493548';vestlight='#685065';skirt='#372936';skirtmid='#4B3B4C'
# The wavy, shoulder-length outer silhouette. The ends curl outward into two soft points.
p([(12,6),(16,4),(22,4),(27,6),(30,9),(31,13),(31,17),(33,20),(32,24),(34,27),(32,30),(28,31),(25,29),(14,30),(10,31),(7,29),(8,26),(6,23),(8,20),(7,16),(8,12),(9,9)],ink)
p([(12,7),(16,5),(22,5),(27,7),(29,10),(30,14),(29,17),(32,20),(31,24),(33,27),(31,29),(28,30),(25,28),(14,29),(10,30),(8,28),(9,26),(7,23),(9,20),(8,16),(9,12),(10,9)],hair)
# Long skirt draped over bent, crossed legs. Small dark boot tips peek from beneath.
p([(14,32),(26,32),(28,35),(33,37),(35,40),(34,43),(30,44),(10,44),(6,42),(5,40),(7,37),(12,35)],ink)
p([(14,33),(26,33),(28,36),(32,38),(34,40),(33,42),(30,43),(10,43),(7,42),(6,40),(8,38),(13,36)],skirt)
p([(15,34),(20,35),(17,38),(11,40),(8,42),(7,40),(9,38)],skirtmid)
p([(24,34),(27,37),(33,40),(31,42),(27,41),(23,39),(22,37)],'#4A384A')
line([(12,38),(17,37),(17,39),(13,41),(11,42)],'#614B61')
line([(24,37),(27,39),(31,40)],'#6C5368')
line([(8,42),(12,43),(19,42),(24,43),(31,42)],'#251E2C')
# Boot tips, matte dark leather.
p([(9,42),(14,42),(16,43),(16,44),(8,44),(7,43)],'#241C2B')
p([(26,42),(31,42),(33,43),(33,44),(25,44),(25,43)],'#241C2B')
r(9,42,4,1,'#645260');r(27,42,4,1,'#645260')
# Neck and blouse with puff sleeves rather than a t-shirt.
p([(16,21),(24,21),(24,24),(28,25),(29,30),(27,35),(12,35),(10,30),(11,25),(16,24)],edge)
r(17,22,6,3,skin);r(18,22,4,1,shade)
p([(13,24),(16,24),(16,25),(24,25),(24,24),(27,24),(29,26),(29,32),(26,35),(14,35),(11,32),(11,26)],white)
# Layered sleeves bent toward the lap.
p([(11,24),(14,24),(15,27),(14,30),(13,32),(16,35),(15,37),(10,37),(7,35),(7,31),(8,28),(8,26)],ink)
p([(11,25),(13,25),(14,27),(13,30),(12,32),(15,35),(14,36),(10,36),(8,34),(8,31),(9,28),(9,26)],white)
p([(9,27),(10,26),(11,27),(10,30),(10,32),(12,34),(11,35),(8,34),(8,31)],silk)
line([(11,26),(12,28),(11,31),(12,33)],whitehi)
p([(27,24),(29,24),(31,26),(31,29),(32,32),(32,35),(29,37),(25,37),(24,35),(27,32),(26,30),(25,27)],ink)
p([(27,25),(29,25),(30,27),(30,30),(31,32),(31,34),(29,36),(26,36),(25,35),(28,32),(27,30),(26,27)],white)
p([(29,26),(30,28),(29,30),(30,33),(28,35),(26,36),(26,34),(28,32),(28,29)],silk)
line([(28,26),(29,28),(28,31),(27,33)],whitehi)
# Fitted Victorian-style waistcoat, V-shaped opening over the cascading ruffles.
p([(14,24),(17,24),(17,27),(20,31),(23,27),(23,24),(26,24),(27,29),(26,34),(25,36),(22,35),(20,34),(18,36),(14,35),(13,30)],ink)
p([(14,25),(16,25),(16,28),(20,32),(24,28),(24,25),(25,25),(26,29),(25,34),(24,35),(22,34),(20,33),(18,35),(15,34),(14,30)],vest)
line([(14,26),(15,28),(17,31),(18,32)],vestlight)
line([(25,26),(24,28),(22,31),(21,32)],'#534052')
# Ivory high collar and waterfall jabot.
r(16,23,8,2,fold);r(17,23,6,1,whitehi);r(17,24,6,1,white)
p([(17,25),(22,25),(23,27),(22,29),(20,31),(18,29),(17,27)],white)
line([(17,26),(19,27),(21,26),(22,27)],silk)
line([(18,28),(20,29),(22,28)],fold)
dot(20,33,'#946E88');dot(20,34,'#9E7790')
# Black beaded chain with a tiny silver cross.
line([(16,25),(17,26),(19,28),(20,29),(22,28),(23,26),(24,25)],'#4D394B')
dot(17,26,'#8B7088');dot(22,28,'#8B7088')
r(19,29,1,3,'#B4A5B8');r(18,30,3,1,'#C9C1CF');dot(19,29,whitehi)
# Flared, lacy sleeve cuffs and little hands resting folded together on the skirt.
p([(10,33),(12,32),(14,33),(16,35),(16,37),(13,37),(11,36),(9,36)],silk)
line([(10,34),(12,33),(14,34),(15,36)],whitehi)
p([(26,33),(28,33),(30,34),(31,36),(29,37),(26,37),(24,36)],silk)
line([(25,35),(27,34),(29,34),(30,36)],whitehi)
p([(15,35),(17,35),(20,36),(21,37),(20,38),(17,38),(14,37)],edge)
p([(15,36),(17,36),(20,37),(19,37),(17,37),(15,37)],lit)
p([(24,35),(25,36),(24,37),(21,38),(19,37),(22,36)],edge)
line([(24,36),(22,37),(20,37)],skin)
# Face: slightly tapered, warm skin, carefully stepped jaw and brown eyes.
p([(15,8),(23,8),(27,11),(28,15),(29,16),(28,19),(26,22),(23,24),(17,24),(14,22),(12,19),(11,16),(12,12)],edge)
p([(15,9),(23,9),(26,11),(27,14),(27,17),(27,19),(25,22),(22,23),(17,23),(14,21),(13,19),(12,16),(13,12)],skin)
p([(16,10),(23,10),(25,12),(26,15),(26,19),(24,21),(21,22),(17,22),(14,20),(14,14)],lit)
line([(13,17),(13,19),(15,21),(17,22)],shade)
line([(26,17),(26,19),(24,22)],shade)
# Soft rosy cheeks, tiny nose and defined dark-rose lips.
r(14,18,2,1,blush);r(24,18,2,1,blush);dot(15,18,pink);dot(24,18,pink)
dot(20,18,'#C78070');dot(20,19,'#F9C2AB')
line([(18,21),(19,22),(21,22),(22,21)],lip);r(19,21,2,1,'#D68A8A')
# Expressive eyebrows and winged black eyeliner, lavanda eyeshadow.
line([(14,13),(16,12),(18,13)],'#573A43')
line([(22,13),(24,12),(26,12)],'#573A43')
line([(14,14),(16,14),(18,14)],'#9F739A')
line([(22,14),(24,13),(26,13)],'#9F739A')
# Eyes 3×3 with small corner wing and amber-brown highlights.
line([(13,15),(14,16),(17,16),(18,15)],ink)
r(15,16,3,2,'#5A3A3D');dot(15,16,'#FCE8DC');dot(17,17,'#A87461')
line([(22,15),(23,16),(26,16),(27,14)],ink)
r(23,16,3,2,'#56343D');dot(23,16,'#FFEDDF');dot(25,17,'#A87461')
# Silver earring exposed at one side.
r(28,18,1,2,'#BEB4CD');dot(28,18,'#FBE7EF')
# Front hair: center-left part and larger swept right section, with shoulder-length waves.
p([(12,8),(15,6),(20,5),(21,6),(19,8),(16,9),(14,12),(13,15),(12,18),(12,21),(14,24),(13,27),(10,29),(9,27),(10,25),(8,23),(9,20),(8,17),(9,13),(10,10)],ink)
p([(12,9),(15,7),(19,6),(20,6),(18,8),(15,10),(13,13),(12,16),(11,19),(11,22),(13,24),(12,26),(10,28),(10,25),(9,23),(10,20),(9,17),(10,13)],hair)
p([(20,5),(24,5),(27,7),(29,9),(30,13),(30,16),(29,19),(31,21),(30,24),(32,26),(30,29),(28,30),(26,29),(27,26),(26,24),(25,22),(26,19),(27,17),(27,15),(26,13),(25,11),(23,9),(21,8),(19,8)],ink)
p([(20,6),(24,6),(27,8),(28,10),(29,13),(29,16),(28,19),(30,21),(29,24),(31,26),(29,28),(28,29),(27,28),(28,26),(27,24),(26,22),(27,19),(28,17),(28,15),(27,13),(25,10),(23,8),(21,7)],hair)
# Hair shine broken into little flowing bands, not a solid rectangle.
line([(11,13),(12,11),(15,8),(18,7)],hairhi)
line([(10,18),(11,16),(11,14)],hairmid)
line([(11,21),(10,23),(12,25),(11,27)],hairhi)
line([(22,6),(25,7),(27,9)],hairhi)
line([(24,9),(26,11),(27,13)],hairmid)
line([(29,14),(28,17),(29,19),(29,20)],hairhi)
line([(30,22),(29,24),(30,26),(29,28)],hairmid)
dot(15,8,hairlit);dot(25,7,hairlit);dot(29,15,hairlit)
# Earring glint reappears over the near lock.
dot(27,19,'#C5B8CE');dot(27,20,'#EDE1EB')
# Strengthen two tiny amber eyes after the hair is in place: a readable winged look.
r(15,15,3,3,'#5C3940');r(23,15,3,3,'#5C3940')
dot(15,15,'#FDE8DE');dot(23,15,'#FDE8DE');dot(17,17,'#B17A64');dot(25,17,'#B17A64')
dot(14,15,ink);dot(26,15,ink);dot(27,14,ink)
# Keep the crossed-leg skirt pose while matching the shorter picnic posture.
seated=Image.new('RGBA',im.size);split=36;delta=3
seated.alpha_composite(im.crop((0,0,40,split)),(0,delta))
seated.alpha_composite(im.crop((0,split,40,48)).resize((40,9),Image.Resampling.NEAREST),(0,split+delta))
im=seated
im.save(OUT/'divian-picnic.png')

print('Sprite',im.size,im.getbbox())
