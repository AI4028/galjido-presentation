/* showreel 예시의 마스크·3D 카드·안착·카메라 구도를 발표용으로 조정.
 * 모든 값은 REEL 장면 시간(초). 퀴즈만 클릭으로 공개/복귀하며 자동 슬라이드 이동 없음. */
window.GALJIDO_MOTION={
 prepare(scene,slide){
  const el=scene.el;
  scene.gates.forEach(g=>{g.at=.65+(g.step-1)*.65;g.dur=1.05;g.delay=0;if(g.mode==='rise')g.mode='glide';});
  const plan=(selector,at,mode='glide',dur=1.05,gap=0)=>{
   el.querySelectorAll(selector).forEach((node,n)=>{
    let g=scene.gates.find(g=>g.node===node);
    if(!g){g={node,step:1};scene.gates.push(g);}
    Object.assign(g,{at:at+n*gap,mode,dur,delay:0});node.dataset.step='1';
   });
  };
  plan('.footnote',Math.min(3.4,DECK.motionSeconds[slide.kind]-1),'fade',.7);
  switch(slide.kind){
   case 'appendix':plan('.appendix-lead',.45,'fade',.7);plan('.appendix-card',.7,'rise',.9,.18);plan('.appendix-caution',1.5,'fade',.8);break;
   case 'cover':plan('.gist-logo,.linkage-logo,.partner-cross',.15,'fade',.8);plan('.campus-pill',.15,'fade',.8);plan('.brand-cover',.1,'glide',1.2);plan('.cover-tagline',.75,'rise',1.1);plan('.cover-line',.65,'draw',1.1);plan('.cover-mark',.5,'fade',1.5);break;
   case 'which':plan('.example-button',.8,'fade',1.05,.16);break;
   case 'screenreader':plan('.reader-definition',.4,'fade',.8);plan('.reader-platforms',.8,'fade',.8);plan('.reader-demo',.6,'rise',1.0);plan('.reader-speech',1.4,'fade',.9);plan('.reader-key',2.0,'fade',.8);plan('.footer',1.8,'fade',.6);break;
   case 'information':plan('.info-tile',.65,'glide',1.05,.18);plan('.problem-source',.6,'fade',.8);plan('.problem-case',1.1,'tilt-left',1.2,.65);break;
   case 'vertical':plan('.vertical-message',.5,'rise',.9);plan('.building-section',.6,'fade',1.1);plan('.floor-photo-slot',.7,'fade',.9);plan('.floor-example',.8,'rise',.8,.2);plan('.footer',1.8,'fade',.6);break;
   case 'voice-search':plan('.voice-description',.5,'rise',.9);plan('.voice-search-panel',.7,'device-enter',1.2,.4);plan('.voice-search-arrow',1.2,'fade',.8);plan('.voice-next',1.7,'fade',.8);break;
   case 'onboarding':case 'favorites':plan('.feature-demo-panel',.7,'device-enter',1.2,.4);plan('.feature-point',1.1,'fade',.85,.4);plan('.feature-intro',.5,'rise',.9);break;
   case 'floor-demo':plan('.floor-demo-description',.5,'rise',.9);plan('.floor-stack',.7,'fade',1.0);plan('.floor-recording',.7,'device-enter',1.2);plan('.floor-demo-state',1.2,'fade',.8);break;
   case 'indoor-future':plan('.indoor-condition',.4,'fade',.9);plan('.indoor-now',.6,'rise',1.0);plan('.indoor-route',1.0,'rise',1.0);plan('.indoor-takeaway',1.8,'fade',1.0);break;
   case 'field':plan('.field-tag',1.2,'rise',1.1);plan('.field-photo:first-child',.05,'fade',1.1);plan('.field-photo:last-child',.8,'tilt-left',1.35);plan('.field-finding',1.2,'glide',1.0,.6);break;
   case 'situations':plan('.situation-summary',7.15,'fade',.65);plan('.situations-photo',0,'fade',1.1);for(let n=0;n<6;n++)plan('.situation-'+n,.9+n*.42,n%2?'tilt-right':'tilt-left',1.15);break;
   case 'users':plan('.user-cell',.7,'hinge',1.2,.55);break;
   case 'connection':plan('.own-device',1.15,'fade',1.0);plan('.journey-connection',1.95,'draw',2.0);plan('.problem-stop',2.05,'glide',1.0,.5);break;
   case 'reveal':plan('.reveal-backdrop',.9,'backdrop-grow',.9);plan('.reveal-secondary',1.05,'hero-phone',1.25);plan('.reveal-main',1.2,'hero-phone',1.25);plan('.reveal-sub',.65,'rise',.9);plan('.reveal-path',1.4,'wipe',.75);plan('.reveal-qr',1.6,'fade',.75);break;
   case 'visit':plan('.visit-list',.7,'device-enter',1.45);plan('.visit-phone',1.85,'device-enter',1.45);plan('.visit-route:not(.route-detail)',.7,'device-label',1.45);plan('.visit-route.route-detail',1.85,'device-label',1.45);plan('.visit-arrow',1.8,'fade',1.0);plan('.visit-fact',2.1,'glide',1.1,.75);break;
   case 'navigation':plan('.route-message',.6,'rise',.9);plan('.route-credit',1.2,'fade',.9);plan('.route-source',1.4,'fade',.9);plan('.route-guide-phone',.8,'device-enter',1.35);break;
   case 'proximity':plan('.proximity-message',.6,'rise',.9);plan('.proximity-detail',1.2,'fade',.9);plan('.approach-demo',.8,'device-enter',1.35);break;
   case 'choose':plan('.demo-panel',.55,'device-enter',.65,.28);break;
   case 'delivery':plan('.dual-demo>.phone',.7,'hero-phone',1.5);plan('.order-state',1.2,'rise',1.15,.65);plan('.state-arrow',2.0,'fade',1.0);plan('.transfer-label',3.2,'underline',1.0);plan('.order-waiting',.7,'fade',1.5);break;
   case 'modes':plan('.mode-option',.75,'tilt-left',1.35,.65);plan('.mode-option .phone',.7,'fade',1.0,.65);plan('.mode-settings',1.85,'hinge',1.3);plan('.mode-caption',3.0,'underline',.9);break;
   case 'identity':plan('.identity-naming',1.0,'fade',1.0);plan('.identity-logo',.65,'tilt-left',1.3);plan('.identity-palette',1.0,'wipe',1.2);plan('.identity-typography',1.4,'rise',1.3);break;
   case 'ble':plan('.ble-eyebrow',.1,'fade',.8);plan('.ble-stage',.75,'glide',1.1,.65);plan('.ble-space',.6,'fade',1.1);plan('.ble-user-label',2.6,'rise',1.0);break;
   case 'reading':plan('.reading-slot',.7,'tilt-left',1.25);plan('.read-item',1.0,'glide',1.0,.5);plan('.read-group',3.55,'underline',.85);plan('.reading-tech',3.6,'rise',.8);break;
   case 'recovery':plan('.system-node',.7,'stamp',1.0,.3);plan('.system-links',1.5,'fade',.9);plan('.send-label,.deliver-label',1.4,'fade',.9,.3);plan('.failure-label,.ack-label',2.6,'stamp',.9,.2);plan('.recovery-route',3.65,'wipe',1.1);plan('.recovery-tech',4.4,'fade',.7);break;
   case 'validation':plan('.validation-cell',.75,'hinge',1.15,.5);plan('.qa-state',3.05,'rise',.8);break;
   case 'qa-method':plan('.qa-method-lead',.35,'fade',.7);plan('.qa-environments',.45,'fade',.7);plan('.qa-form-evidence',.55,'fade',.85);plan('.qa-task',.65,'rise',.8,.2);break;
   case 'qa-improvement':plan('.qa-improvement-lead,.qa-case-columns',.35,'fade',.7);plan('.qa-case',.65,'rise',.9,.2);break;
   case 'timing':plan('.time-col',.75,'number',1.2,2.15);plan('.time-arrow',2.35,'glide',.85);plan('.time-saving',.8,'fade',.7);plan('.time-delta',4.15,'fade',1.0);break;
   case 'issue':plan('.issue-slot',.65,'tilt-right',1.4);plan('.issue-callout',2,'underline',1.15);plan('.ring-label',2.8,'rise',.8);break;
   case 'fix':plan('.compare-grid>div:first-child',.7,'tilt-left',1.25);plan('.compare-grid>div:last-child',2.0,'tilt-right',1.3);plan('.recheck',3.5,'stamp',.95);break;
   case 'contrast':plan('.contrast-scope',.4,'fade',.8);plan('.minimum-guides',.6,'fade',1.0);plan('.minimum-panel',.65,'fade',1,.22);plan('.contrast-legend',1.7,'fade',.7);break;
   case 'contrast-distribution':plan('.contrast-caption',.4,'fade',.8);plan('.distribution-row',.65,'fade',1,.22);break;
   case 'feedback':plan('.feedback-bubble',.75,'chat',1.05,.9);plan('.feedback-status',.3,'fade',.8);break;
   case 'outcome':plan('.outcome-cell',.7,'hinge',1.1,.65);break;
   case 'expansion':plan('.expansion-mesh',.05,'fade',1.1);plan('.plan-panel',.7,'rise',1.05,.25);plan('.plan-market',1.5,'fade',.8,.12);plan('.plan-step',1.6,'fade',.8,.3);break;
   case 'impact':plan('.impact-condition',.6,'fade',.8);plan('.impact-card',.8,'rise',1.0,.25);plan('.impact-tie',2.1,'wipe',.85);plan('.impact-conclusion',2.65,'fade',.65);break;
   case 'team':plan('.team-card',.7,'rise',1.15,.18);break;
   case 'thanks':{
    plan('.memory-window',.25,'fade',.8);
    el.querySelectorAll('.memory-track').forEach((track,row)=>{
     const count=new Set([...track.children].map(node=>node.dataset.sourceIndex)).size;
     [...track.children].forEach((node,n)=>{const g=scene.gates.find(g=>g.node===node);Object.assign(g,{at:.45+row*.2+(n%count)*.075,mode:'photo',dur:1,delay:0});});
    });
    plan('.thanks-line',2.2,'rise',1.0);break;
   }
   case 'letter':plan('.letter-background',.05,'fade',.65);plan('.letter-author',5.65,'fade',.75);plan('.letter-thanks',5.65,'fade',.75);break;
   case 'closing':plan('.closing-path',1.3,'draw',1.2);plan('.closing-name',2.1,'rise',1.0);break;
  }
  scene.endTime=DECK.motionSeconds[slide.kind];
 },
 render(scene,t){
  const {prog,ease,kf,css}=REEL;
  scene.chars.forEach((c,n)=>{
   const p=prog(t,.12+n*.027,.95,ease.inOutCubic);
   css(c,{opacity:p>0?'1':'0',filter:p===1?'none':`blur(${(1-p)*2}px)`,transform:p===1?'none':`translateY(${(1-p)*135}%)`});
  });
  scene.gates.forEach(({node,at,mode,dur,delay=0})=>{
   const linear=prog(t,at+delay,dur,ease.linear),p=ease.inOutCubic(linear);
   const q=linear===1?1:ease.outBack(linear);
   const active=linear>0&&(mode!=='packet'||linear<1);
   node.style.visibility=active?'visible':'hidden';node.inert=!active;node.setAttribute('aria-hidden',String(!active));
   node.style.opacity=String(mode==='watermark'?p*.1:mode==='packet'?Math.min(1,linear*6,(1-linear)*6):['vertical','screenreader'].includes(scene.kind)?p:Math.min(1,linear*4));
   node.style.filter='none';node.style.clipPath='none';node.style.transformOrigin='center';
   let transform='none';
   if(linear<1){
    if(mode==='device-enter'){transform=`translateX(${(1-p)*36}px) scale(${.94+.06*p})`;node.style.opacity=String(p);}
    else if(mode==='device-label'){node.style.opacity=String(p);}
    else if(mode==='mesh-grow'){transform=`scale(${.91+.09*p})`;node.style.opacity=String(p);}
    else if(mode==='screen-reveal'){transform=`translateX(${(1-p)*42}px)`;node.style.clipPath=`inset(0 ${(1-p)*35}% 0 0 round 16px)`;node.style.opacity=String(p);}
    else if(mode==='backdrop-grow'){node.style.transformOrigin='right center';transform=`translateX(${(1-p)*120}px) scale(${.78+.22*p})`;node.style.opacity=String(p);}
    else if(mode==='hinge'){node.style.transformOrigin='50% 100%';transform=`perspective(1400px) translateY(${(1-q)*110}px) rotateX(${(1-q)*72}deg)`;}
    else if(mode==='tilt-left'||mode==='tilt-right'){const dir=mode==='tilt-left'?1:-1;transform=`perspective(1800px) translateX(${dir*(1-p)*155}px) rotateY(${dir*(1-p)*32}deg) scale(${.86+.14*q})`;}
    else if(mode==='hero-phone')transform=`perspective(2000px) translateX(${-180*(1-p)}px) translateY(${(1-p)*70}px) rotateY(${42*(1-p)}deg) rotateX(${12*(1-p)}deg) scale(${.8+.2*q})`;
    else if(mode==='stamp'){transform=`translateY(${(1-q)*-45}px) scale(${1.28-.28*q}) rotate(${(1-q)*-7}deg)`;node.style.filter=`blur(${(1-p)*2}px)`;}
    else if(mode==='photo')transform=`perspective(1800px) translateY(${(1-p)*180}px) rotateY(${(1-p)*-16}deg) rotate(${(1-q)*-7}deg) scale(${.91+.09*q})`;
    else if(mode==='chat')transform=`translateY(${(1-q)*65}px) scale(${.93+.07*q})`;
    else if(mode==='number'){transform=`translateY(${(1-q)*80}px) scale(${.88+.12*q})`;}
    else if(mode==='glide'||mode==='slide-left')transform=`translateX(${(1-p)*175}px)`;
    else if(mode==='rise')transform=`translateY(${(1-p)*65}px)`;
   }
   if(mode==='draw'){node.style.transformOrigin='left center';transform=linear===1?'none':`scaleX(${p})`;}
   if(mode==='packet')transform=`translateX(${(p-.5)*620}px) translateY(${-45*Math.sin(Math.PI*p)}px) rotate(${-5*Math.sin(Math.PI*p)}deg)`;
   if(['wipe','underline','curtain'].includes(mode))node.style.clipPath=linear===1?'none':mode==='curtain'?`inset(${(1-p)*100}% 0 0 0)`:`inset(0 ${(1-p)*100}% 0 0)`;
   node.style.transform=transform;
  });
  scene.flows.forEach(({dot,distance},n)=>{
   const p=prog(t,1.8+n*.45,1.0,ease.inOutCubic);dot.style.transform=`translateX(${p*distance}px)`;dot.style.opacity=p>0&&p<1?'1':'0';
  });
  if(scene.kind==='feedback'){
   let y=80;scene.el.querySelectorAll('.feedback-bubble').forEach(node=>{node.style.top=y+'px';y+=node.offsetHeight+50;});
  }
  if(scene.kind==='letter'){
   const paper=scene.el.querySelector('.letter-background'),doc=scene.el.querySelector('.letter-document');
   const footerReveal=prog(t,5.3,1.1,ease.inOutCubic);paper.style.bottom=(70+180*footerReveal)+'px';
   const available=570,height=doc.scrollHeight,fit=Math.min(1,(available-28)/height);
   const zoom=prog(t,1.5,1.45,ease.inOutCubic),down=prog(t,2.95,1.2,ease.inOutCubic),back=prog(t,4.15,.95,ease.inOutCubic),focus=prog(t,5.0,1.1,ease.inOutCubic);
   const important=scene.el.querySelector('.letter-important');
   const finalScale=Math.min(1.22,(paper.clientWidth-2)/doc.clientWidth);
   const scale=fit+(1-fit)*zoom+(finalScale-1)*back,overflow=Math.max(0,height-available+28);
   const target=390/2-(important.offsetTop+important.offsetHeight/2)*finalScale;
   const scan=-overflow*(.42*zoom+.58*down),y=14+(scan+(target-14-scan)*back);
   const x=(doc.clientWidth*(finalScale-1)/2-doc.offsetLeft+1)*back;
   doc.style.transformOrigin='top center';doc.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
   paper.style.opacity=String(prog(t,.05,.65,ease.inOutCubic));
   paper.style.maskImage=paper.style.webkitMaskImage=focus>0?'linear-gradient(to bottom,transparent,#000 12%,#000 78%,transparent)':'none';
   scene.el.querySelectorAll('.letter-muted').forEach(node=>node.style.opacity=String(1-.86*focus));
   important.style.webkitTextStrokeWidth=(.5*focus)+'px';important.style.paintOrder='stroke fill';
  }
  if(scene.kind==='which'){
   scene.quizCards.forEach(({card,turn,generic,answer},n)=>{
    const show=prog(t,DECK.quiz.starts[0]+n*.13,1.4,ease.inOutCubic),hide=prog(t,DECK.quiz.starts[1]+n*.13,1.4,ease.inOutCubic);
    const revealed=show>=.5&&hide<.5;
    turn.style.transform=hide===1||show===0?'none':`rotateY(${180*(show+hide)}deg)`;
    generic.style.visibility=revealed?'hidden':'inherit';answer.style.visibility=revealed?'inherit':'hidden';
    generic.setAttribute('aria-hidden',String(revealed));answer.setAttribute('aria-hidden',String(!revealed));
    card.dataset.revealed=String(revealed);
   });
  }
  if(scene.kind==='users'){
   GALJIDO_MOTION.userAccess(scene,t);
   GALJIDO_MOTION.userWave(scene,t);
   GALJIDO_MOTION.userType(scene,prog(t,1.9,1.5,ease.inOutCubic));
  }
  if(scene.kind==='ble'){
   const p=prog(t,.5,2.5,ease.inOutCubic),plane=scene.el.querySelector('.ble-plane');plane.style.transform=p===1?'none':`perspective(1400px) translateY(${80*(1-p)}px) rotateX(${32*(1-p)}deg) rotateY(${-16*(1-p)}deg) scale(${.84+.16*p})`;
   scene.el.querySelectorAll('.ble-rays path').forEach((node,n)=>{const q=prog(t,1.45+n*.35,1.3,ease.inOutCubic);node.style.strokeDasharray='300';node.style.strokeDashoffset=String(300*(1-q));node.style.opacity=String(q);});
   scene.el.querySelectorAll('.ble-beacons ellipse').forEach((node,n)=>{const q=prog(t,1+n*.4,1.5,ease.outCubic);node.style.transformBox='fill-box';node.style.transformOrigin='center';node.style.transform=`scale(${.1+.9*q})`;node.style.opacity=String(q*.7);});
   scene.el.querySelector('.ble-user').style.opacity=String(prog(t,2.6,1,ease.inOutCubic));
  }
  if(scene.kind==='timing'){
   scene.el.querySelectorAll('.count-digit').forEach((node,n)=>{
    const target=Number(node.dataset.target),p=prog(t,n?3.15:.95,n ? 0.85 : 1.0,ease.linear);
    node.textContent=REEL.count(p,target,{from:1});
   });
   scene.el.querySelectorAll('.time-token').forEach((node,n)=>{
    const appear=prog(t,1+n*.1,.7,ease.inOutCubic),saved=n<4?0:prog(t,3.15+(6-n)*.18,.7,ease.inOutCubic);
    node.style.opacity=String(appear);node.style.transform=`translateY(${12*(1-appear)}px) scale(${.9+.1*appear})`;
    node.style.backgroundColor=`rgba(255,193,154,${1-saved})`;
    const mix=(a,b)=>Math.round(a+(b-a)*saved);node.style.color=`rgb(${mix(101,255)},${mix(75,193)},${mix(60,154)})`;
    node.style.borderColor=`rgba(255,193,154,${1-.22*saved})`;
   });
  }
  if(scene.kind==='situations')GALJIDO_MOTION.situationMerge(scene,t);
  if(scene.kind==='voice-search'){GALJIDO_MOTION.alignVoiceCard(scene);GALJIDO_MOTION.alignPairArrow(scene);}
  if(scene.kind==='vertical'){const ground=scene.el.querySelector('.sloped-ground');ground.style.strokeDasharray='none';ground.style.strokeDashoffset='0';const person=scene.el.querySelector('.building-person');person.style.opacity=String(prog(t,2.1,.8,ease.inOutCubic));}
  if(scene.kind==='contrast')scene.el.querySelectorAll('.minimum-bar').forEach((bar,n)=>{const p=prog(t,.8+n*.22,1.35,ease.inOutCubic);bar.style.transformOrigin='center bottom';bar.style.transform=`scaleY(${p})`;});
  if(scene.kind==='reveal'){
   const p=prog(t,.9,1.4,ease.inOutCubic),body=scene.el.querySelector('.device-body');
   body.style.transform=`rotateY(${-22+8*p}deg) rotateX(${7-3*p}deg)`;
  }
  if(scene.kind==='visit'){scene.el.querySelectorAll('.device-body').forEach(body=>body.style.transform='rotateY(-6deg) rotateX(2deg)');GALJIDO_MOTION.alignPairArrow(scene);}
  if(['thanks','ble','proximity','floor-demo','expansion'].includes(scene.kind))GALJIDO_MOTION.renderAmbient(scene,t);
  if(scene.kind==='word'){
   const p=prog(t,.1,1.45,ease.inOutCubic),node=scene.el.querySelector('.word-main');node.style.transform=p===1?'none':`scale(${1.45-.45*p})`;node.style.filter=p===1?'none':`blur(${(1-p)*5}px)`;
  }
  if(scene.kind==='reveal'){
   const p=prog(t,.3,1.1,ease.inOutCubic),node=scene.el.querySelector('.reveal-name');node.style.transform=p===1?'none':`translateX(${42*(1-p)}px) scale(${1+.025*(1-p)})`;node.style.transformOrigin='left center';
  }
  if(scene.kind==='recovery')scene.el.querySelectorAll('.flow-edge').forEach(node=>node.style.background=t>=2.8?'#E77B55':'#DCC3AD');
 },
 situationMerge(scene,t){
  const {prog,ease}=REEL,layer=scene.el.querySelector('.situation-morph');
  const dissolve=prog(t,5.4,.38,ease.inOutCubic),p=prog(t,5.55,1.55,ease.inOutCubic);
  layer.style.opacity=String(prog(t,5.4,.25,ease.linear)*(1-prog(t,7.2,.45,ease.linear)));
  layer.style.visibility=t>5.4&&t<7.65?'visible':'hidden';
  if(t<=5.4)return;
  const cards=[...scene.el.querySelectorAll('.situation-card')];
  const saved=scene.el.style.display;scene.el.style.display='block';
  const bounds=node=>({x:node.offsetLeft,y:node.offsetTop,w:node.offsetWidth,h:node.offsetHeight});
  const sources=cards.map(bounds),summary=scene.el.querySelector('.situation-summary'),base=bounds(summary);
  const targets=[...summary.querySelectorAll('.situation-summary-card')].map(node=>{const b=bounds(node);return{...b,x:b.x+base.x,y:b.y+base.y};});
  scene.el.style.display=saved;
  cards.forEach(node=>{node.style.opacity=String(1-dissolve);node.style.filter=`blur(${10*dissolve}px)`;node.style.transform='none';node.style.visibility=dissolve===1?'hidden':'visible';node.inert=dissolve===1;node.setAttribute('aria-hidden',String(dissolve===1));});
  layer.querySelectorAll('rect').forEach(rect=>{
   const n=Number(rect.dataset.case),a=sources[n],b=targets[Number(rect.dataset.group)];
   const w=(a.w+(b.w-a.w)*p)*(1-.2*Math.sin(Math.PI*p)),h=a.h+(b.h-a.h)*p;
   const x=a.x+a.w/2+(b.x+b.w/2-a.x-a.w/2)*p-w/2;
   const y=a.y+a.h/2+(b.y+b.h/2-a.y-a.h/2)*p-h/2+(n%2?-1:1)*55*Math.sin(Math.PI*p);
   Object.entries({x,y,width:w,height:h,rx:46-16*p}).forEach(([k,v])=>rect.setAttribute(k,v.toFixed(3)));
  });
 },
 alignVoiceCard(scene){
  // Measure the final device pose, independent of entrance frames and hidden print scenes.
  const el=scene.el,panel=el.querySelector('.voice-search-panel'),next=el.querySelector('.voice-next');
  const saved={display:el.style.display,transform:el.style.transform,panel:panel.style.transform};
  el.style.display='block';el.style.transform='none';panel.style.transform='none';
  const a=el.getBoundingClientRect(),b=panel.querySelector('.device-front').getBoundingClientRect(),scale=a.width/el.offsetWidth;
  next.style.top=((b.bottom-a.top)/scale-next.offsetHeight)+'px';
  el.style.display=saved.display;el.style.transform=saved.transform;panel.style.transform=saved.panel;
 },
 expansionWave(scene,t){
  const elapsed=Math.max(0,t);
  const points=scene.horizonPoints.map(p=>({x:p.x+16*Math.cos(p.y/230+elapsed*.85),y:p.y+38*Math.sin(p.x/280+elapsed*1.05)+8*Math.sin(p.y/200+elapsed*.65)}));
  scene.horizonEdges.forEach(([a,b],n)=>scene.horizonLines[n].setAttribute('d',`M${points[a].x} ${points[a].y}L${points[b].x} ${points[b].y}`));
  scene.horizonDots.forEach((node,n)=>{node.setAttribute('cx',points[n].x);node.setAttribute('cy',points[n].y);});
 },
 alignPairArrow(scene){
  const el=scene.el,phones=[...el.querySelectorAll('.phone')],arrow=el.querySelector('.visit-arrow,.voice-search-arrow');
  const holders=scene.kind==='visit'?phones:[...el.querySelectorAll('.voice-search-panel')];
  const saved={display:el.style.display,transform:el.style.transform,holders:holders.map(n=>n.style.transform)};
  el.style.display='block';el.style.transform='none';holders.forEach(n=>n.style.transform='none');
  const box=el.getBoundingClientRect(),a=phones[0].querySelector('.device-front').getBoundingClientRect(),b=phones[1].querySelector('.device-front').getBoundingClientRect(),scale=box.width/el.offsetWidth;
  arrow.style.left=(((a.right+b.left)/2-box.left)/scale-arrow.offsetWidth/2)+'px';
  arrow.style.top=(((a.top+a.bottom+b.top+b.bottom)/4-box.top)/scale-arrow.offsetHeight/2)+'px';
  el.style.display=saved.display;el.style.transform=saved.transform;holders.forEach((n,i)=>n.style.transform=saved.holders[i]);
 },
 userAccess(scene,t){
  scene.el.querySelectorAll('.access-checks span').forEach((node,n)=>{const p=.5+.5*Math.sin((t-.7)*2.2-n*Math.PI);node.style.backgroundColor=`rgba(101,75,60,${.05+.16*p})`;node.style.borderColor=`rgba(101,75,60,${.25+.65*p})`;node.style.transform=`translateX(${4*p}px)`;});
 },
 userWave(scene,t){
  const elapsed=Math.max(0,t-.7);
  scene.el.querySelectorAll('.reading-wave i').forEach((bar,n)=>{bar.style.transformOrigin='center';bar.style.transform=`scaleY(${.3+.7*(.5+.5*Math.sin(elapsed*3.6+n*.68))})`;});
 },
 userType(scene,p){
  const node=scene.el.querySelector('.type-large'),mix=(a,b)=>Math.round(a+(b-a)*p);
  node.style.fontSize=(58+53*p)+'px';
  const koddi=document.documentElement.dataset.presentationFont==='koddi';
  node.style.fontWeight=koddi?'400':String(400+300*p);
  node.style.webkitTextStrokeWidth=koddi?(p*.015)+'em':'0';
  node.style.webkitTextStrokeColor='currentColor';node.style.paintOrder='stroke fill';
  node.style.backgroundColor=`rgba(33,30,26,${p})`;
  node.style.color=`rgb(${mix(161,250)},${mix(140,247)},${mix(125,242)})`;
 },
 renderAmbient(scene,t){
  if(scene.kind==='expansion'){GALJIDO_MOTION.expansionWave(scene,t);return;}
  if(scene.kind==='proximity'||scene.kind==='floor-demo'){
   scene.el.querySelectorAll('[data-demo]').forEach(phone=>{
    const d=GALJIDO_DEMOS[phone.dataset.demo],local=Math.max(0,t-.8)%d.duration,ms=Math.round(local*1e6)/1000;
    const frame=d.ends.findIndex(end=>ms<end),i=frame<0?d.frames-1:frame,col=i%d.cols,row=Math.floor(i/d.cols);
    GALJIDO_DEMO.draw(phone.querySelector('.demo-canvas'),phone.dataset.demo,i);phone.dataset.frame=String(i);
    if(scene.kind==='floor-demo'){
     const p=REEL.prog(local,2.2,.7,REEL.ease.inOutCubic);
     scene.el.querySelector('.floor-person').style.transform=`translateY(${p*165}px)`;
     scene.el.querySelector('.floor-demo-state').textContent=local<2.7?'현재 2층 → 목적지 1층':'같은 층에 도착 → 방향 안내';
    }
   });return;
  }
  if(scene.kind==='users'){
   GALJIDO_MOTION.userAccess(scene,t);
   const elapsed=Math.max(0,t-DECK.motionSeconds.users),phase=elapsed%5.8;
   const p=phase<1?1:phase<2.1?1-REEL.ease.inOutCubic((phase-1)/1.1):phase<3.1?0:phase<4.3?REEL.ease.inOutCubic((phase-3.1)/1.2):1;
   GALJIDO_MOTION.userType(scene,p);
   GALJIDO_MOTION.userWave(scene,t);
   return;
  }
  if(scene.kind==='ble'){
   const mod=(v,m)=>((v%m)+m)%m,fade=REEL.prog(t,3.1,1,REEL.ease.inOutCubic);
   scene.el.querySelectorAll('.ble-pulse').forEach((ring,n)=>{const p=mod((t-3.1)/2.8+Number(ring.dataset.phase)+Math.floor(n/2)*.18,1);ring.style.transformBox='fill-box';ring.style.transformOrigin='center';ring.style.transform=`scale(${.12+1.5*p})`;ring.style.opacity=String(Math.sin(Math.PI*p)*(1-p)*fade*.85);});
   scene.el.querySelectorAll('.ble-direction-pulse').forEach(arrow=>{const p=mod((t-3.1)/1.65+Number(arrow.dataset.phase),1);arrow.style.transform=`translateY(${-p*58}px)`;arrow.style.opacity=String(Math.sin(Math.PI*p)*fade*.8);});
   return;
  }
  const elapsed=Math.max(0,t-.8),mod=(x,m)=>((x%m)+m)%m;
  scene.el.querySelectorAll('.memory-track').forEach((track,n)=>{
   const cycle=Number(track.dataset.cycleWidth),distance=n?640-75*elapsed:60+78.75*elapsed;
   track.style.transform=`translateX(${-mod(distance,cycle)}px)`;
  });
 }
};
