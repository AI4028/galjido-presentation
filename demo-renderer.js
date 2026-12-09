/* Decode small sprite sheets before presentation; upload only a phone-sized canvas.
 * Frame selection remains a pure function of scene time, including backward seeks. */
(() => {
 const sheets={};
 window.GALJIDO_DEMO_READY=Promise.all(Object.entries(GALJIDO_DEMOS).map(async([key,data])=>{
  sheets[key]=await Promise.all(data.chunks.map(async src=>{const img=new Image();img.src=src;await img.decode();return img;}));
 }));
 window.GALJIDO_DEMO={draw(canvas,key,index){
  const d=GALJIDO_DEMOS[key],sheet=sheets[key]?.[Math.floor(index/d.chunkSize)];if(!sheet)return;
  if(canvas.dataset.frame===String(index))return;
  const local=index%d.chunkSize,ctx=canvas.getContext('2d',{alpha:false});
  ctx.drawImage(sheet,(local%d.cols)*d.width,Math.floor(local/d.cols)*d.height,d.width,d.height,0,0,d.width,d.height);canvas.dataset.frame=String(index);
 }};
})();
