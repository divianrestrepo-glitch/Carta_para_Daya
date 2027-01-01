/* Daya: transform the wardrobe selection into original mini chibi frames.
   No per-frame expensive compositing: the 12 finished frames are baked once
   for the chosen outfit and reused by the adventure loop. */
(function(){
 "use strict";
 const atlas=window.DAYA_ADVENTURE_ATLAS;
 if(!atlas)return;
 const {width:W,height:H,anchor}=atlas;
 const dirs=4,count=3;
 let loading=null,cacheKey=null,cacheFrames=null;
 function load(){
  if(loading)return loading;
  loading=Promise.all(Object.entries(atlas.atlases).map(([key,data])=>new Promise((resolve,reject)=>{
   const im=new Image();
   im.onload=()=>resolve([key,im]);
   im.onerror=()=>reject(new Error("No se pudo cargar "+key));
   im.src=data.file+"?v=0.17";
  }))).then(images=>Object.fromEntries(images)).catch(err=>{loading=null;throw err});
  return loading;
 }
 function get(key,id){return typeof id==="string"?atlas.items[key]?.[id]||null:null}
 function prepare(selection={},accessorySide="original"){
  const sel=Object.fromEntries(Object.keys(atlas.items).map(key=>[key,typeof selection[key]==="string"?selection[key]:null]));
  const side=["original","opposite","both"].includes(accessorySide)?accessorySide:"original";
  const key=JSON.stringify([sel,side]);
  if(key===cacheKey && cacheFrames)return Promise.resolve(cacheFrames);
  return load().then(images=>{
   const frames=[];
   const hair=get("hair",sel.hair),accessory=get("hairAccessory",sel.hairAccessory);
   for(let dir=0;dir<dirs;dir++){
    const row=[];
    for(let frame=0;frame<count;frame++){
     const canvas=document.createElement("canvas");canvas.width=W;canvas.height=H;
     const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;
     function layer(category,lookup){
      const n=lookup?.[dir]?.[frame];if(!Number.isInteger(n))return;
      const {cols}=atlas.atlases[category];
      ctx.drawImage(images[category],(n%cols)*W,Math.floor(n/cols)*H,W,H,0,0,W,H);
     }
     layer("hair",hair?.rear);
     layer("base",atlas.base);
     for(const category of ["socks","shoes","bottom","top","bag","necklace"])layer(category,get(category,sel[category]));
     layer("hair",hair?.front);
     layer("hairAccessory",side==="opposite"&&accessory?.opposite?accessory.opposite:accessory?.front);
     if(side==="both")layer("hairAccessory",accessory?.opposite);
     row.push(canvas);
    }
    frames.push(row);
   }
   cacheKey=key;cacheFrames=frames;return frames;
  })
 }
 function draw(ctx,frames,x,y,direction=0,walk=0,sitting=false){
  if(!frames)return false;
  const dir=Math.max(0,Math.min(dirs-1,direction|0));
  const swing=Math.sin(walk),frame=walk===0?0:swing>.35?1:swing<-.35?2:0;
  const sprite=frames[sitting?0:dir][sitting?0:frame];
  x=Math.round(x-anchor[0]);y=Math.round(y-anchor[1]);
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(sitting){
   // Keep the chosen outfit at the final picnic, with bent/shortened legs.
   const split=35,legs=H-split,compressed=6,delta=legs-compressed;
   ctx.drawImage(sprite,0,0,W,split,x,y+delta,W,split);
   ctx.drawImage(sprite,0,split,W,legs,x,y+split+delta,W,compressed);
  }else ctx.drawImage(sprite,x,y-(frame?1:0));
  ctx.restore();return true;
 }
 window.DAYA_ADVENTURE={prepare,draw};
 // Load the small sprite sheets during the cover/wardrobe, not while moving.
 load().catch(()=>{ /* A failed preload is retried on the next start. */ });
})();
