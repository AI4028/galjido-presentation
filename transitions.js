/* 앞뒤 내용에 따른 장면 전환. 원본 엔진은 그대로 두고 정지한 앞 화면과
 * REEL로 그리는 다음 화면을 짧게 겹친다. render(p)는 진행률만 사용한다. */
window.GALJIDO_TRANSITIONS=(()=>{
 const byId={
  button:{type:'focus',seconds:.85,reason:'대기 표지에서 문제의 한 단어로 시선 집중'},
  'which-button':{type:'split',seconds:1.0,reason:'한 단어에서 질문과 실제 맥락으로 화면 분리'},
  screenreader:{type:'branch-switch',seconds:2.5,reason:'접근 사례를 두 과업으로 축소한 뒤 주문 블록을 확대해 스크린리더로 연결'},
  information:{type:'soft',seconds:.9,reason:'스크린리더가 받을 이름과 선택 정보가 실제 앱에서 빠지는 사례로 연결'},
  vertical:{type:'branch-open',seconds:1.35,focus:'.situation-summary-card:first-child',reason:'매장 접근 블록을 확대해 GPS 도착 안내의 한계 사례로 들어감'},
  'voice-search':{type:'soft',seconds:.8,reason:'방문 전 매장 탐색에서 음성 검색과 결과 확인을 구체적으로 보여줌'},
  onboarding:{type:'soft',seconds:.9,reason:'서로 다른 사용자 조건을 처음 선택과 이후 이용 설정으로 연결'},
  favorites:{type:'soft',seconds:.9,reason:'한 번의 주문에서 다음 방문의 반복 탐색과 선택을 줄이는 저장 기능으로 연결'},
  'floor-demo':{type:'shared',seconds:1.45,source:'.ble-plane',target:'.floor-level.destination',reason:'한 층의 비콘 평면이 다음 장의1층 레이어로 이동하며 층별 안내로 넓어짐'},
  'indoor-future':{type:'soft',seconds:.8,reason:'도입 확대의 기대 효과에서 상세 실내 경로 안내의 발전 방향으로 이어짐'},
  field:{type:'soft',seconds:.85,reason:'앱에서 현장 키오스크로 넓혀 같은 정보 단절을 보여줌'},
  situations:{type:'soft',seconds:1.0,reason:'현장과 앱의 문제에서 사용자 어려움을 함께 정리'},
  users:{type:'split',seconds:.95,reason:'관찰 사례에서 서로 다른 사용자 조건으로 펼침'},
  connection:{type:'gather',seconds:1.0,reason:'서로 다른 요구를 휴대폰 경험으로 모음'},
  reveal:{type:'iris',seconds:1.15,origin:[800,508],reason:'연결 도식의 휴대폰에서 갈지도 공개'},
  visit:{type:'soft',seconds:1.0,reason:'제품 소개를 물리고 매장 찾기부터 정보 확인까지 순서대로 시작'},
  navigation:{type:'soft',seconds:1.0,reason:'방문 정보 확인 뒤 목적지로 이동하는 안내로 이어짐'},
  proximity:{type:'soft',seconds:.9,reason:'길동무 글 안내에서 BLE 현장 방향·근접 안내로 구분'},
  choose:{type:'soft',seconds:1.0,reason:'매장까지 찾아가는 흐름에서 메뉴 선택으로 이동'},
  delivery:{type:'shared',seconds:1.2,source:'.demo-grid>div:last-child .phone',target:'.dual-demo>.phone',reason:'최종 확인 휴대폰을 주문 상태 확인 휴대폰으로 연결'},
  modes:{type:'split',seconds:.95,reason:'방문 정보에서 글 지도·그림 지도와 표시 설정으로 펼침'},
  identity:{type:'gather',seconds:1.0,reason:'서비스 공개 뒤 이름·심볼·서체의 선택 이유로 이어짐'},
  ble:{type:'soft',seconds:.9,reason:'매장 가까이에서 받는 방향·거리 안내에서 그 안내를 만드는 비콘 신호의 흐름으로 이어짐'},
  recovery:{type:'track',seconds:.95,reason:'제품 이용 방식에서 주문 상태 동기화의 개발 이야기로 이어짐'},
  validation:{type:'lift',seconds:1.05,reason:'개발 이야기에서 검증 구간으로 주제 전환'},
  'qa-method':{type:'lift',seconds:1.05,reason:'서비스 이용 흐름에서 과업과 점검 환경으로 주제 전환'},
  'qa-improvement':{type:'soft',seconds:.9,reason:'점검 방법 소개 뒤 발견한 불편과 반영한 수정으로 연결'},
  timing:{type:'soft',seconds:.9,reason:'수정 사례 뒤 별도 자료인 팀 내부 예비 시간 관찰로 구분해 이어짐'},
  contrast:{type:'soft',seconds:.9,reason:'이용 시간 관찰 뒤 공통 텍스트의 화면 대비 측정으로 구분해 이어짐'},
  feedback:{type:'soft',seconds:.9,reason:'화면 대비 측정 뒤 세 말풍선의 사용자 의견으로 연결'},
  outcome:{type:'gather',seconds:1.0,reason:'외부 의견을 포함한 결과를 세 축으로 정리'},
  expansion:{type:'soft',seconds:.9,reason:'QA로 다듬은 경험에서 두 패널의 향후 계획으로 차분하게 연결'},
  impact:{type:'soft',seconds:.9,reason:'매장 도입 확대에서 선택지와 더 자세한 실내 안내라는 기대 효과로 이어짐'},
  team:{type:'soft',seconds:1.0,reason:'서비스의 가능성에서 이를 함께 만든 팀으로 시선 전환'},
  thanks:{type:'soft',seconds:1.05,reason:'팀원 소개에서 함께한 추억들로 부드럽게 이동'},
  letter:{type:'soft',seconds:.95,reason:'함께한 추억들 뒤 사회혁신가님의 감사 편지를 조용히 펼침'},
  closing:{type:'focus',seconds:1.15,reason:'편지의 감사를 이어 마지막 핵심 문장으로 집중'}
 };
 const pairs=Object.fromEntries(DECK.slides.map((slide,i)=>[i,byId[slide.id]]).filter(([,spec])=>spec));
 let active=null;
 const inheritedPoses=new WeakMap();
 const rootStyles=node=>{node.style.transform='none';node.style.clipPath='none';node.style.opacity='1';node.style.filter='none';node.style.transformOrigin='center';};
 const stripIds=node=>{node.removeAttribute('id');node.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));return node;};
 function clear(){
  if(!active)return;
  const {incoming,parent,host,shared}=active;rootStyles(incoming);incoming.style.zIndex='';parent.appendChild(incoming);host.remove();if(shared)shared.nodes.forEach(force);active=null;
 }
 function box(node){const a=node.getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect(),k=DECK.width/s.width;return{x:(a.x-s.x)*k,y:(a.y-s.y)*k,w:a.width*k,h:a.height*k};}
 function frozen(node){
  const clone=stripIds(node.cloneNode(true));const sources=[node,...node.querySelectorAll('*')],targets=[clone,...clone.querySelectorAll('*')];
  sources.forEach((source,i)=>{const c=getComputedStyle(source),out=targets[i];out.style.cssText=Array.from(c).map(k=>`${k}:${c.getPropertyValue(k)};`).join('');out.removeAttribute('inert');});
  Object.assign(clone.style,{position:'absolute',inset:'auto',left:'0px',top:'0px',margin:'0',transform:'none',visibility:'visible',opacity:'1'});
  if(node.namespaceURI==='http://www.w3.org/2000/svg'&&node.tagName.toLowerCase()!=='svg'){
   const bounds=node.getBBox(),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox',`${bounds.x} ${bounds.y} ${bounds.width} ${bounds.height}`);svg.setAttribute('preserveAspectRatio','none');
   Object.assign(svg.style,{position:'absolute',left:'0px',top:'0px',width:'100%',height:'100%',overflow:'visible'});svg.appendChild(clone);return svg;
  }
  return clone;
 }
 function force(node){Object.assign(node.style,{visibility:'visible',opacity:'1',transform:'none',filter:'none',clipPath:'none'});node.inert=false;node.setAttribute('aria-hidden','false');(inheritedPoses.get(node)||[]).forEach(({node:body,transform})=>body.style.transform=transform);}
 function spec(from,to){return to===from+1?(pairs[to]||{type:'soft',seconds:.7,reason:'질문에 맞는 부록으로 이동'}):{type:'soft',seconds:.65,reason:'목차에서 선택한 장으로 이동'};}
 function begin(from,to){
  clear();const config=spec(from,to),outgoing=DECK_SCENES[from].el,incoming=DECK_SCENES[to].el;
  const previous=stripIds(outgoing.cloneNode(true));previous.style.display='block';rootStyles(previous);previous.inert=true;previous.setAttribute('aria-hidden','true');
  // Hold the displayed video frame during the exit fade, without cloning a second player.
  const videoCopies=previous.querySelectorAll('video.field-demo-video');
  outgoing.querySelectorAll('video.field-demo-video').forEach((video,n)=>{
   const copy=videoCopies[n];
   if(!video.parentElement.hidden&&video.readyState>=2){
    const still=document.createElement('canvas');still.width=video.videoWidth;still.height=video.videoHeight;
    still.className=video.className;still.style.cssText=video.style.cssText;still.setAttribute('aria-hidden','true');
    still.getContext('2d').drawImage(video,0,0);copy.replaceWith(still);
   }else copy.removeAttribute('src');
  });
  const source=config.source?outgoing.querySelector(config.source):null,target=config.target?incoming.querySelector(config.target):null;
  // 다음 장이 숨겨진 상태에서도 정확한 목표 사각형을 구한다. 측정 후 엔진의 초기 상태로 돌린다.
  let shared=null;
  if(source&&target){
   const sourceBox=box(source),sourceCopy=frozen(source);
   const savedDisplay=incoming.style.display;incoming.style.display='block';
   DECK_SCENES[to].render.call(DECK_SCENES[to],DECK.motionSeconds[DECK.slides[to].kind]);
   const targetBox=box(target),targetCopy=frozen(target);
   inheritedPoses.set(target,[...target.querySelectorAll('.device-body')].map(body=>({node:body,transform:body.style.transform||getComputedStyle(body).transform})));
   incoming.style.display=savedDisplay;
   const nodes=[target];
   for(let node=target.parentElement;node&&node!==incoming;node=node.parentElement)if(DECK_SCENES[to].gates.some(g=>g.node===node))nodes.unshift(node);
   shared={sourceBox,targetBox,sourceCopy,targetCopy,target,nodes};previous.querySelector(config.source).style.opacity='0';
  }
  const focus=config.focus?outgoing.querySelector(config.focus):null,focusBox=focus?box(focus):null;
  // Compensate separately for x/y scale so a card keeps its visible curvature.
  const radius=node=>parseFloat(getComputedStyle(node).borderTopLeftRadius)||0;
  const focusRadius=focus?radius(focus):30;
  const rounded=(node,sx,sy,r)=>{node.style.clipPath=`inset(0 round ${r/sx}px / ${r/sy}px)`;};
  let hub=null;
  if(config.type==='branch-switch'){
   const scene=DECK_SCENES.find(s=>s.kind==='situations'),saved=scene.el.style.display;
   scene.el.style.display='block';scene.render.call(scene,DECK.situations.anchors[1]);
   const approach=box(scene.el.querySelector('.situation-summary-card:first-child')),order=box(scene.el.querySelector('.situation-summary-card:nth-child(2)'));
   const clone=stripIds(scene.el.cloneNode(true));rootStyles(clone);clone.style.display='block';clone.inert=true;clone.setAttribute('aria-hidden','true');
   const approachRadius=radius(scene.el.querySelector('.situation-summary-card:first-child')),orderRadius=radius(scene.el.querySelector('.situation-summary-card:nth-child(2)'));
   scene.el.style.display=saved;hub={clone,approach,order,approachRadius,orderRadius};
  }
  const host=document.createElement('div');host.className='transition-layer';host.dataset.transition=config.type;host.setAttribute('aria-label','슬라이드 전환');
  const parent=incoming.parentNode;document.getElementById('stage').appendChild(host);host.append(previous,incoming);
  previous.style.zIndex='1';incoming.style.zIndex='2';if(hub){host.prepend(hub.clone);hub.clone.style.zIndex='0';}
  // Keep the selected card's label briefly above the opening blank surface.
  // It dissolves before the destination elements enter, without scaling its type.
  let branchLabel=null;
  const labelSource=focus||(hub?.clone.querySelector('.situation-summary-card:nth-child(2)'));
  if(labelSource&&config.type.startsWith('branch')){
   const a=focusBox||hub.order;branchLabel=frozen(labelSource);
   Object.assign(branchLabel.style,{left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px',background:'transparent',boxShadow:'none',zIndex:'3'});
   branchLabel.inert=true;branchLabel.setAttribute('aria-hidden','true');host.append(branchLabel);
  }
  if(shared){
   shared.holders=[shared.sourceCopy,shared.targetCopy].map((copy,n)=>{const holder=document.createElement('div');holder.className='transition-shared';holder.inert=true;holder.setAttribute('aria-hidden','true');holder.append(copy);host.append(holder);const b=n?shared.targetBox:shared.sourceBox;holder.style.width=b.w+'px';holder.style.height=b.h+'px';return holder;});
  }
  const foreground=[...previous.children].map(node=>({node,opacity:Number(getComputedStyle(node).opacity)}));
  active={incoming,parent,host,previous,config,shared,focusBox};
  const render=p=>{
   const q=REEL.ease.inOutCubic(Math.max(0,Math.min(1,p))),W=DECK.width,H=DECK.height;
   rootStyles(previous);rootStyles(incoming);
   const gentle=['shared','soft','detail','focus','gather'].includes(config.type);
   foreground.forEach(({node,opacity})=>node.style.opacity=String(opacity*(gentle?1-REEL.prog(p,0,.48,REEL.ease.inOutCubic):1)));
   if(branchLabel)branchLabel.style.opacity=String(config.type==='branch-switch'?(p<.58?0:1-REEL.prog(p,.58,.16,REEL.ease.inOutCubic)):1-REEL.prog(p,0,.23,REEL.ease.inOutCubic));
   switch(config.type){
    case 'branch-open':{
     const a=focusBox||{x:240,y:340,w:518,h:312};
     const sx=a.w/W+(1-a.w/W)*q,sy=a.h/H+(1-a.h/H)*q;
     incoming.style.transformOrigin='0 0';incoming.style.transform=`translate(${a.x*(1-q)}px,${a.y*(1-q)}px) scale(${sx},${sy})`;
     if(p===1)incoming.style.clipPath='none';else rounded(incoming,sx,sy,focusRadius*(1-q));
     break;
    }
    case 'branch-switch':{
     const a=hub.approach,c=hub.order,shrink=REEL.prog(p,0,.42,REEL.ease.inOutCubic),grow=REEL.prog(p,.58,.42,REEL.ease.inOutCubic);
     const ax=1+(a.w/W-1)*shrink,ay=1+(a.h/H-1)*shrink,cx=c.w/W+(1-c.w/W)*grow,cy=c.h/H+(1-c.h/H)*grow;
     previous.style.transformOrigin='0 0';previous.style.transform=`translate(${a.x*shrink}px,${a.y*shrink}px) scale(${ax},${ay})`;rounded(previous,ax,ay,hub.approachRadius*shrink);previous.style.opacity=String(1-REEL.prog(p,.34,.08,REEL.ease.inOutCubic));
     incoming.style.opacity=p<.58?'0':'1';incoming.style.transformOrigin='0 0';incoming.style.transform=`translate(${c.x*(1-grow)}px,${c.y*(1-grow)}px) scale(${cx},${cy})`;
     if(p===1)incoming.style.clipPath='none';else rounded(incoming,cx,cy,hub.orderRadius*(1-grow));
     break;
    }
    case 'track':previous.style.transform=`translateX(${-W*.32*q}px)`;incoming.style.transform=`translateX(${W*(1-q)}px)`;break;
    case 'lift':previous.style.transform=`translateY(${-H*.28*q}px)`;incoming.style.transform=`translateY(${H*(1-q)}px)`;break;
    case 'split':previous.style.clipPath=`inset(0 ${q*100}% 0 0)`;incoming.style.clipPath=`inset(0 0 0 ${(1-q)*100}%)`;break;
    case 'iris':{const [x,y]=config.origin,r=Math.max(Math.hypot(x,y),Math.hypot(W-x,y),Math.hypot(x,H-y),Math.hypot(W-x,H-y))+8;incoming.style.clipPath=p===1?'none':`circle(${r*q}px at ${x}px ${y}px)`;break;}
    case 'detail':{const b=focusBox||{x:W*.5,y:H*.5,w:0,h:0};previous.style.transformOrigin=`${b.x+b.w/2}px ${b.y+b.h/2}px`;previous.style.transform=`scale(${1+q*.45})`;previous.style.opacity='1';incoming.style.opacity=String(q);break;}
    case 'focus':previous.style.transform=`scale(${1-.1*q})`;previous.style.opacity='1';incoming.style.opacity=String(q);break;
    case 'gather':previous.style.transform=`translateY(${45*q}px) scale(${1-.15*q})`;previous.style.opacity='1';incoming.style.clipPath=`inset(${(1-q)*12}% ${(1-q)*12}% ${(1-q)*12}% ${(1-q)*12}%)`;incoming.style.opacity=String(q);break;
    case 'shared':previous.style.opacity='1';incoming.style.opacity=String(q);break;
    default:previous.style.opacity='1';incoming.style.opacity=String(q);
   }
   if(shared){
    const a=shared.sourceBox,b=shared.targetBox,x=a.x+(b.x-a.x)*q,y=a.y+(b.y-a.y)*q,w=a.w+(b.w-a.w)*q,h=a.h+(b.h-a.h)*q;
    shared.sourceCopy.querySelectorAll('.slot-title,.slot-state,.slot-meta,.icon').forEach(node=>node.style.opacity=String(1-REEL.prog(p,.12,.32,REEL.ease.inOutCubic)));
    shared.targetCopy.querySelectorAll('.slot-title,.slot-state,.slot-meta,.icon').forEach(node=>node.style.opacity=String(REEL.prog(p,.56,.3,REEL.ease.inOutCubic)));
    shared.holders.forEach((holder,n)=>{const base=n?b:a;holder.style.transform=`translate(${x}px,${y}px) scale(${w/base.w},${h/base.h})`;holder.style.opacity=String(n?REEL.prog(p,.35,.55,REEL.ease.inOutCubic):1-REEL.prog(p,.35,.55,REEL.ease.inOutCubic));});
    shared.nodes.filter(node=>node!==shared.target).forEach(force);shared.target.style.opacity='0';
   }
  };
  return{config,render,sharedNodes:shared?.nodes||[],finish(){clear();if(shared)shared.nodes.forEach(force);}};
 }
 return{begin,clear,force,spec,get active(){return active?.config.type||null;},pairs};
})();
