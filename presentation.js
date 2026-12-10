/* Public slide-only controller: click/keyboard navigation, no panels or toolbar. */
(() => {
  const deck=window.DECK,scenes=window.DECK_SCENES,transitions=window.GALJIDO_TRANSITIONS;
  const renderMode=new URLSearchParams(location.search).has('render'),printMode=false;
  let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap=document.getElementById('wrap');
  let index=0,step=0,frame=0,ready=false,settled=true,ambientRunning=false;
  const anchor=(i=index,s=0)=>deck.slides[i].kind==='which'?deck.quiz.anchors[s]:deck.slides[i].kind==='situations'?deck.situations.anchors[s]:deck.motionSeconds[deck.slides[i].kind]||deck.finalAt;
  const mainCount=deck.mainSlideCount||deck.slides.length;
  window.GALJIDO_PORTRAITS_READY=Promise.allSettled([...document.querySelectorAll('.team-portrait')].map(img=>img.decode()));
  function fit(){const scale=Math.min(innerWidth/deck.width,innerHeight/deck.height);wrap.style.transform=`scale(${scale})`;wrap.style.left=`${(innerWidth-deck.width*scale)/2}px`;wrap.style.top=`${Math.max(0,(innerHeight-deck.height*scale)/2)}px`;}
  function update(){if(!renderMode)try{history.replaceState(null,'',`#${index}${step?'.'+step:''}`);}catch{}}
  function toggleMotion(){reduced=!reduced;go(index,{step,ambient:true});}
  const buttonAudio=new Audio(deck.audio.button);buttonAudio.preload='auto';
  function stopAudio(){buttonAudio.pause();buttonAudio.currentTime=0;}
  function playButtonAudio(){
    stopAudio();buttonAudio.currentTime=deck.audio.buttonStart||0;const status=scenes.find(s=>s.kind==='word').el.querySelector('.audio-status');status.textContent='';
    buttonAudio.play().catch(()=>{status.textContent='음성 다시 듣기를 눌러 주세요';});
  }
  document.addEventListener('click',event=>{if(event.target.closest('[data-replay-audio="button"]'))playButtonAudio();});
  function syncFieldDemo(){
    scenes.forEach((scene,n)=>{
      const layer=scene.el.querySelector('.field-demo');if(!layer)return;
      const video=layer.querySelector('video'),active=n===index&&step===1;
      const wasActive=!layer.hidden;
      layer.hidden=!active;scene.el.classList.toggle('show-field-demo',active);
      const gif=scene.el.querySelector('.approach-demo');gif.inert=active;gif.setAttribute('aria-hidden',String(active));
      if(!active){video.pause();if(video.currentTime)video.currentTime=0;}
      else if(!wasActive){video.currentTime=0;video.play().catch(()=>{});}
    });
  }
  function go(target,{step:requested=0,final=false,animate=false,ambient=animate,playAudio=false}={}){
    if(!ready)return;cancelAnimationFrame(frame);ambientRunning=false;transitions.clear();
    const outgoing=index,outgoingStep=step;stopAudio();
    index=Math.max(0,Math.min(deck.slides.length-1,Number.isFinite(target)?Math.trunc(target):0));
    const slide=deck.slides[index];step=Math.max(0,Math.min((slide.steps||1)-1,Math.trunc(requested)||0));
    scenes.forEach((s,n)=>{s.el.inert=n!==index;s.el.setAttribute('aria-hidden',String(n!==index));});
    const shouldPlayButton=playAudio&&slide.id==='button'&&!renderMode&&!printMode;
    update();const start=index*deck.sceneDuration,end=anchor(index,step);
    // A media build swaps only the right exhibit. Keep the completed title and copy in place.
    settled=Boolean(slide.fieldDemo&&outgoing===index)||!(animate&&!reduced&&!renderMode&&!printMode);
    if(settled){syncFieldDemo();window.__seek(start+end);if(shouldPlayButton)playButtonAudio();if(ambient)startAmbient(end);return;}
    const transition=outgoing!==index?transitions.begin(outgoing,index):null;
    syncFieldDemo();
    const transitionSeconds=transition?.config.seconds||0;
    const branch=transition?.config.type.startsWith('branch');
    // Open the card surface first, then reveal the destination's own content.
    const lead=branch?transitionSeconds*(transition.config.type==='branch-switch'?.66:.25):transitionSeconds*.18;
    const animationStart=outgoing===index&&slide.kind==='which'&&step>outgoingStep?deck.quiz.starts[step-1]:outgoing===index&&slide.kind==='situations'&&step>outgoingStep?deck.situations.starts[step-1]:0;
    const totalSeconds=Math.max(transitionSeconds,end-animationStart+lead);
    let origin,handoff=false;
    const tick=now=>{
      origin??=now;const elapsed=(now-origin)/1000;
      window.__seek(start+Math.min(end,animationStart+Math.max(0,elapsed-lead)));
      if(transition&&elapsed<transitionSeconds)transition.render(elapsed/transitionSeconds);
      else if(transition&&!handoff){transition.finish();handoff=true;}
      if(transition&&handoff)transition.sharedNodes.forEach(transitions.force);
      if(elapsed<totalSeconds)frame=requestAnimationFrame(tick);else{settled=true;if(shouldPlayButton)playButtonAudio();if(ambient)startAmbient(end);}
    };
    window.__seek(start+animationStart);if(transition)transition.render(0);frame=requestAnimationFrame(tick);
  }

  function startAmbient(from){
    if(reduced||renderMode||printMode||(deck.slides[index].fieldDemo&&step===1)||!['thanks','ble','users','proximity','floor-demo','expansion'].includes(deck.slides[index].kind))return;
    const scene=scenes[index],activeIndex=index;let origin;ambientRunning=true;
    const tick=now=>{
      if(index!==activeIndex||reduced){ambientRunning=false;return;}
      origin??=now;
      GALJIDO_MOTION.renderAmbient(scene,from+(now-origin)/1000);
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  }

  function forward(){if(!ready)return;if(step<(deck.slides[index].steps||1)-1)go(index,{step:step+1,animate:true});else if(index<deck.slides.length-1)go(index+1,{animate:true,playAudio:true});}
  function backward(){if(!ready)return;if(step>0)go(index,{step:step-1,ambient:true});else if(index>0)go(index-1,{step:(deck.slides[index-1].steps||1)-1,ambient:true});}
  function finish(){go(index,{step,final:true});}

  function fullscreen(){const p=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();p?.catch(()=>{});}
  document.getElementById('stage').addEventListener('click',event=>{if(event.target.closest('a,button,input,textarea,select,video,audio')||getSelection()?.toString())return;forward();});
  addEventListener('keydown',event=>{
    if(event.altKey||event.ctrlKey||event.metaKey||event.target.closest('input,textarea,select,[contenteditable=true]'))return;
    if(event.target.closest('button')&&['Space','Enter'].includes(event.code))return;
    if(['ArrowRight','ArrowLeft','PageDown','PageUp','Space','Home','End'].includes(event.code))event.preventDefault();
    if(['ArrowRight','PageDown','Space'].includes(event.code)){if(event.shiftKey)go(index+1,{animate:true,playAudio:true});else forward();}
    else if(['ArrowLeft','PageUp'].includes(event.code)){if(event.shiftKey)go(index-1,{final:true,ambient:true});else backward();}
    else if(event.code==='Home')go(0);
    else if(event.code==='End')go(event.shiftKey?deck.slides.length-1:mainCount-1,{final:true});
    else if(event.code==='KeyR')go(index,{step,animate:true});
    else if(event.code==='KeyA')toggleMotion();
    else if(event.code==='KeyF')fullscreen();
  });
  addEventListener('resize',fit);
  window.DECK_API={go,next:forward,previous:backward,finish,get index(){return index;},get step(){return step;},get ready(){return ready;},get settled(){return settled;},get ambientRunning(){return ambientRunning;}};
  addEventListener('load',async()=>{
    while(!window.__ready)await new Promise(resolve=>setTimeout(resolve,10));await Promise.all([GALJIDO_DEMO_READY,GALJIDO_PORTRAITS_READY]);ready=true;
    const match=location.hash.match(/^#(\d+)(?:\.(\d+))?$/);fit();go(match?Number(match[1]):0,{step:match?Number(match[2]||0):0,ambient:true});document.title=deck.title;
  });
})();
