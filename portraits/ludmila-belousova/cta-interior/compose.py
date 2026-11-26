from pathlib import Path
import hashlib,json
from PIL import Image,ImageOps,ImageChops
root=Path(__file__).resolve().parent
portrait_path=root.parent/'2026-11-10/ludmila-belousova-color-hq.png'
background_path=root/'background.webp'
portrait=Image.open(portrait_path).convert('RGBA')
background=ImageOps.fit(Image.open(background_path).convert('RGB'),(1942,809),method=Image.Resampling.LANCZOS).convert('RGBA')
height=780;width=round(portrait.width*height/portrait.height)
scaled=portrait.resize((width,height),Image.Resampling.LANCZOS)
x=175;y=809-height
result=background.copy();result.alpha_composite(scaled,(x,y));output=root/'ludmila-cta-interior.png'
result.convert('RGB').save(output)
with Image.open(output) as saved:
 saved.load()
 assert saved.size==(1942,809)
 assert ImageChops.difference(saved.convert('RGB'),result.convert('RGB')).getbbox() is None
 crop=saved.crop((x,y,x+width,y+height)).convert('RGB')
 opaque=scaled.getchannel('A').point(lambda v:255 if v==255 else 0)
 diff=ImageChops.difference(crop,scaled.convert('RGB'))
 assert ImageChops.multiply(diff,opaque.convert('RGB')).getbbox() is None
report={'checkedAt':'2026-11-26','method':'Deterministic alpha compositing only. No AI generation, retouch, relighting, filters or facial changes.','portraitSource':'portraits/ludmila-belousova/2026-11-10/ludmila-belousova-color-hq.png','portraitSHA256':hashlib.sha256(portrait_path.read_bytes()).hexdigest(),'backgroundSource':'barnes-sites/main-site/pages/commercial/assets/cta-consultation-interior.webp','backgroundSHA256':hashlib.sha256(background_path.read_bytes()).hexdigest(),'canvas':[1942,809],'placement':{'x':x,'y':y,'width':width,'height':height},'savedPNGEqualsComposition':True,'opaquePortraitPixelsUnchangedAfterResize':True,'originalPortraitFileModified':False,'outputSHA256':hashlib.sha256(output.read_bytes()).hexdigest()}
(root/'verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(report,ensure_ascii=False))
