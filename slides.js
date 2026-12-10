/* REEL 장면: setup에서 요소를 만들고 render는 시간으로만 화면을 결정한다.
 * 슬라이드는 한 번의 진입으로 모두 보여주고 finalAt에서 정지한다. 실제 발표 체류 시간과는 무관하다. */
(() => {
  const D = window.DECK;
  const { h, css, prog, ease, stagger } = REEL;
  REEL.config({width:D.width,height:D.height,duration:D.slides.length*D.sceneDuration,fps:30,push:0,audio:null,preview:false});
  const text=(parent,tag,cls,value)=>{const e=h(tag,cls,parent);e.textContent=value;return e;};
  const paths={
    search:'M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
    cup:'M4 5h12v9a6 6 0 0 1-12 0V5ZM16 7h2a4 4 0 0 1 0 8h-2M3 22h15',
    cart:'M2 3h3l3 12h11l3-9H6M9 20a1 1 0 1 0 2 0 1 1 0 1 0-2 0M18 20a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
    phone:'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 3h4M11 18h2',
    clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
    arrow:'M4 12h16M14 6l6 6-6 6',
    image:'M4 4h16v16H4ZM4 16l5-5 5 5 3-3 3 3M15 8h.01',
    store:'M3 9l2-5h14l2 5M3 9v3a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0h2V9M5 15v6h14v-6M10 21v-6h4v6',
    menu:'M6 3h12v18H6ZM9 7h6M9 11h6M9 15h4',
    list:'M8 6h12M8 12h12M8 18h12M3 6h1M3 12h1M3 18h1',
    pin:'M18 9c0 5-6 12-6 12S6 14 6 9a6 6 0 0 1 12 0ZM10 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    audio:'M4 10v4h4l5 4V6l-5 4H4M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
    eye:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
    wheel:'M11 4h.01M10 7v7h7l3 6M10 10h5M8 13a5 5 0 1 0 7 6',
    elevator:'M3 3h18v18H3ZM8 8v8M5.5 10.5 8 8l2.5 2.5M16 8v8M13.5 13.5 16 16l2.5-2.5',
    server:'M4 4h16v6H4ZM4 14h16v6H4ZM7 7h.01M7 17h.01M11 7h6M11 17h6',
    check:'M5 12l5 5L20 6',
    shirt:'M8 4l4 2 4-2 5 5-4 3v9H7v-9L3 9l5-5Z',
    food:'M6 3v7M3 3v5c0 3 6 3 6 0V3M6 11v10M17 3c-3 4-3 8 0 9h2V3h-2ZM19 12v9',
    link:'M10 14l4-4M8 15l-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M16 9l1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0',
    bag:'M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2',
    car:'M3 11l2-6h14l2 6v7h-3v-3H6v3H3v-7Zm0 0h18M6 12v1M18 12v1',
    delivery:'M3 7h11v13H3V7ZM14 12h4l3 4v4h-7M3 16h18M6 20a1 1 0 1 0 2 0M16 20a1 1 0 1 0 2 0M5 3h7M7 1v4'
  };
  function icon(parent,name){const e=h('div','icon',parent);e.setAttribute('aria-hidden','true');e.innerHTML=`<svg viewBox="0 0 24 24"><path d="${paths[name]||paths.image}"/></svg>`;return e;}
  function slot(parent,title,options={}){
    const el=h('div','media-slot '+(options.cls||''),parent);
    if(options.src){el.classList.add('has-screen');const img=h('img','wireframe-screen',el);img.src=options.src;img.alt=title+' / Figma 설계 화면';return el;}
    if(options.meta)text(el,'span','slot-meta',options.meta);
    icon(el,options.icon||'image');text(el,'p','slot-title',title);
    text(el,'p','slot-state',options.state||'실제 자료 준비 중');return el;
  }
  function phone(parent,title,cls='',src=null){
    const el=h('div','phone '+cls+(src?' has-app-screen':''),parent),body=h('div','device-body',el);
    for(let n=18;n>=0;n--){const rim=h('i','device-rim',body);rim.style.transform=`translateZ(${-n}px)`;rim.setAttribute('aria-hidden','true');}
    h('i','device-button volume',body).setAttribute('aria-hidden','true');h('i','device-button power',body).setAttribute('aria-hidden','true');
    const front=h('div','device-front',body),screen=h('div','device-screen',front);
    if(src){const img=h('img','app-screen',screen);img.src=src;img.alt=src.includes('wireframe')?title+' / 설계 화면':'갈지도 실제 첫 화면';}else slot(screen,title,{icon:'phone',state:'실제 화면 준비 중'});h('i','device-island',front).setAttribute('aria-hidden','true');h('i','device-reflection',front).setAttribute('aria-hidden','true');return el;
  }
  function pill(parent,value,cls=''){return text(parent,'span','pill '+cls,value);}
  function excerpt(parent,item,cls){
    const view=h('div',cls,parent),img=h('img','',view);view.style.aspectRatio=item.rect.w+'/'+item.rect.h;img.src=item.src;img.alt=item.alt;
    view.style.setProperty('--excerpt-ratio',String(item.rect.w/item.rect.h));
    Object.assign(img.style,{width:(item.width/item.rect.w*100)+'%',left:(-item.rect.x/item.rect.w*100)+'%',top:(-item.rect.y/item.rect.h*100)+'%'});return view;
  }
  function qaEvidence(parent,crops,label){
    const panel=h('div','qa-evidence'+(crops.length>1?' qa-state-stack':''),parent);panel.setAttribute('aria-label',label);
    crops.forEach(item=>{
      if(crops.length===1){excerpt(panel,item,'qa-photo-crop');return;}
      const row=h('div','qa-state-row',panel);text(row,'span','qa-photo-label',item.label);const holder=h('div','qa-state-holder',row);excerpt(holder,item,'qa-photo-crop');
    });return panel;
  }
  function recording(parent,key,cls=''){
    const data=GALJIDO_DEMOS[key],el=phone(parent,'갈지도 실제 앱 시연','recording-phone '+cls,'images/demos/'+key+'-poster.png');
    el.setAttribute('role','img');el.setAttribute('aria-label',key==='floor'?'현재 2층에서 목적지 1층으로 이동한 뒤 방향 안내로 이어지는 실제 앱 시연':'매장으로 다가가며 거리와 방향이 갱신되고 바로 앞 도착 상태로 바뀌는 실제 앱 시연');
    const viewport=h('div','demo-viewport',el.querySelector('.device-screen')),canvas=h('canvas','demo-canvas',viewport);canvas.width=data.width;canvas.height=data.height;canvas.setAttribute('aria-hidden','true');el.dataset.demo=key;el.style.setProperty('--recording-ratio',data.height/data.width);return el;
  }
  window.DECK_SCENES=D.slides.map((slide,index)=>REEL.scene({
    id:slide.id,start:index*D.sceneDuration,end:(index+1)*D.sceneDuration,
    setup(el){
      el.className='scene '+slide.kind+(slide.dark?' dark':'');
      if(['onboarding','visit','voice-search','modes','favorites'].includes(slide.kind))el.classList.add('paired-mockups');
      el.setAttribute('aria-label',slide.appendix?`부록 ${slide.appendixNumber}. ${slide.title.replace(/\n/g,' ')}`:index===0?'대기 표지':`${index}. ${slide.title.replace(/\n/g,' ')}`);
      this.gates=[];this.chars=[];this.flows=[];this.motion=[];
      const r=(node,step=1,mode='rise',delay=0)=>{node.dataset.step=String(step);this.gates.push({node,step,mode,delay});return node;};
      const title=(compact=false)=>{
        const head=h('h2','headline'+(compact?' compact':''),el);
        slide.title.split('\n').forEach(line=>{
          const lineEl=text(head,'span','line',line);
          REEL.split(lineEl,'char',{mask:true}).forEach(c=>this.chars.push(c));
        });return head;
      };
      const foot=(value,step=1)=>r(text(el,'p','footnote',value),step);
      const eyebrow=value=>text(el,'p','eyebrow',value);
      const footer=()=>{const f=h('footer','footer',el);const brand=h('span','',f);h('i','brand-dot',brand);text(brand,'span','','갈지도');text(f,'span','page-no',slide.appendix?`부록 ${slide.appendixNumber} / ${D.appendixCount}`:String(index).padStart(2,'0')+' / '+(D.mainSlideCount-1));};
      switch(slide.kind){
        case 'cover':{
          const b=h('div','brand-cover',el);const logo=h('img','',b);logo.src='images/galjido-symbol.svg';logo.alt='갈지도 심볼';text(b,'h1','cover-name','갈지도');r(b);
          r(h('div','cover-line',el));r(text(el,'p','cover-tagline',slide.subtitle));
          const mark=h('img','cover-mark',el);mark.src='images/galjido-symbol.svg';mark.alt='';mark.setAttribute('aria-hidden','true');r(mark,1,'watermark');
          text(el,'p','cover-meta','GIST × 링키지랩 × 테크포임팩트 캠퍼스 최종 발표').style.whiteSpace='pre-line';
          text(el,'p','cover-date','2026. 12. 10. (목) 10:30');
          const members=text(el,'p','cover-members','[팀명] 1등\n김진우 (20235049)\n유선재 (20235124)\nMikhail (20235228)\nYestay (20235229)\nBaiastan (20245255)');members.style.whiteSpace='pre-line';
          const campus=h('div','campus-pill',el),campusLogo=h('img','',campus);campusLogo.src='images/tech-for-impact-campus.png';campusLogo.alt='TECH FOR IMPACT Campus';r(campus);const gist=h('img','gist-logo',el);gist.src='images/gist-logo.svg';gist.alt='GIST';r(gist);const partners=h('div','cover-partners',el);partners.append(campus);const cross1=text(partners,'span','partner-cross','×');cross1.setAttribute('aria-hidden','true');partners.append(gist);const cross2=text(partners,'span','partner-cross','×');cross2.setAttribute('aria-hidden','true');const linkage=h('img','linkage-logo',partners);linkage.src='images/linkagelab-mark.svg';linkage.alt='Linkage Lab';r(cross1);r(cross2);r(linkage);
          const journey=h('div','cover-journey',el);['확인','선택','주문'].forEach((v,n)=>{const node=text(journey,'span','journey-stop',v);r(node,1,'slide-left',n*.1);});r(journey,1,'wipe');break;
        }
        case 'word':{
          const w=text(el,'h1','word-main','버튼.');this.chars.push(...REEL.split(w,'char',{mask:true}));const replay=text(el,'button','audio-replay','↻ 음성 다시 듣기');replay.type='button';replay.dataset.replayAudio='button';const status=text(el,'span','audio-status','');status.setAttribute('role','status');break;
        }
        case 'which':{
          title();const grid=h('div','four-buttons-experience',el);
          grid.setAttribute('role','group');grid.setAttribute('aria-label','모두 버튼이라고만 안내되는 네 선택지');
          this.quizCards=D.quiz.cards.map(item=>{
            const card=h('div','example-button',grid),turn=h('div','quiz-turn',card);
            const generic=text(turn,'div','quiz-face quiz-generic','버튼'),answer=h('div','quiz-face quiz-answer',turn);
            icon(answer,item.icon);text(answer,'span','quiz-label',item.label);r(card);return{card,turn,generic,answer};
          });
          break;
        }
        case 'screenreader':{
          title();r(text(el,'p','reader-definition','화면의 글자와 버튼 정보를\n음성으로 알려주는 보조 기능')).style.whiteSpace='pre-line';
          const platforms=h('div','reader-platforms',el);[['apple','iOS','VoiceOver'],['android','Android','TalkBack']].forEach(([logo,device,tool])=>{const pair=h('div','reader-platform',platforms),mark=h('img','reader-platform-logo',pair);mark.src='images/'+logo+'.svg';mark.alt='';text(pair,'span','reader-platform-device',device);text(pair,'span','reader-platform-tool',tool);});r(platforms);
          const demo=h('div','reader-demo',el);text(demo,'p','reader-demo-label','예를 들어, 주문 버튼을 선택하면');
          const button=h('div','reader-example',demo);icon(button,'bag');text(button,'strong','','아메리카노 주문');text(button,'span','','4,500원');r(demo);
          const speech=h('div','reader-speech',el);icon(speech,'audio');text(speech,'p','','“아메리카노 주문, 4,500원, 버튼”');r(speech);
          r(text(el,'p','reader-key','이름과 역할이 있어야, 무엇을 누를지 알 수 있습니다.'));break;
        }
        case 'information':{
          title();r(text(el,'p','problem-source','패스오더 어플 화면 캡쳐 자료'));const row=h('div','info-row',el);
          ['버튼 이름','결제 수단','지도 정보','음성 안내'].forEach((v,n)=>{const c=h('div','info-tile',row);text(c,'h3','',v);r(c,n<2?1:n===2?2:3);});
          const cases=h('div','problem-cases',el);D.problemCases.forEach((item,n)=>{const card=h('figure','problem-case',cases);const crop=h('div','problem-crop',card);const img=h('img','',crop);img.src=item.src;img.alt=item.alt;if(n===0)r(text(crop,'p','problem-voice','버튼'),2,'stamp');text(card,'h3','',item.title);text(card,'figcaption','',item.detail);r(card,n+1);});
          break;
        }
        case 'vertical':{
          title();r(text(el,'p','vertical-message','‘다 왔다’는 안내 뒤에도,\n정확한 입구와 층은 알기 어렵습니다.')).style.whiteSpace='pre-line';
          const floorPhoto=h('figure','floor-photo-slot',el),photo=h('img','',floorPhoto);photo.src='images/fieldtrip/floor-s.jpg';photo.alt='엘리베이터 층 버튼에 S로 표시된 층의 실제 사례';r(floorPhoto);
          const examples=h('div','floor-examples',el);[[['B1','L1','S'],'다르게 쓰이는 지하층 표기'],[['1F','G','L'],'서로 다른 지상층 표기']].forEach(([values,caption])=>{const item=h('div','floor-example',examples),row=h('div','floor-label-comparison',item);values.forEach((value,n)=>{if(n)text(row,'span','floor-versus','vs');text(row,'span','floor-token',value);});text(item,'p','',caption);r(item);});
          const building=h('div','building-section',el);building.setAttribute('role','img');building.setAttribute('aria-label','경사지의 건물에서 아래쪽 출입구와 위쪽 출입구가 서로 다른 높이로 이어지는 설명도');building.innerHTML='<svg viewBox="0 0 695 520" aria-hidden="true"><path class="building-solid" d="M130 0H570V432H130Z"/><path class="building-floor" d="M130 80H570M130 168H570M130 256H570M130 344H570"/><path class="sloped-ground" d="M25 458H145L620 240H695"/><path class="entrance-mark" d="M132 344v88M568 168v88"/><path class="entrance-leader" d="M132 390H80V381M568 210H650V201"/><text class="entrance-lower" x="80" y="342" text-anchor="end"><tspan x="80">아래쪽</tspan><tspan x="80" dy="29">출입구</tspan></text><text class="entrance-upper" x="650" y="162" text-anchor="start"><tspan x="650">위쪽</tspan><tspan x="650" dy="29">출입구</tspan></text><text class="building-small" x="240" y="478">출입구에 따라 달라지는 접근 층</text><g class="building-person" transform="translate(385 283)"><circle cx="0" cy="-38" r="12"/><path d="M-22 13v-26q0-16 22-16t22 16v26M-10 13v23M10 13v23"/><text x="28" y="-40">?</text></g></svg>';r(building);break;
        }
        case 'field':{
          title();r(text(el,'p','field-tag','필드트립에서 만난 키오스크의 한계'));
          const gallery=h('div','field-gallery',el);
          ['목록형 메뉴와 하단 조작부','확대 기능 사용 중 조작이 멈춘 상황'].forEach((caption,n)=>{const figure=h('figure','field-photo',gallery);const img=h('img','',figure);img.src=`images/fieldtrip/new_fieldtrip_${n+1}.JPEG`;img.alt=caption;if(n)text(figure,'figcaption','',caption);r(figure,n+1);});
          const findings=h('div','field-findings',el);['옵션 안내 누락','가격 정보 분리','조작 버튼에 점자 부재'].forEach((v,n)=>{const item=h('div','field-finding',findings);text(item,'span','',String(n+1).padStart(2,'0'));text(item,'p','',v);r(item,n+1);});
          break;
        }
        case 'situations':{
          const photo=h('img','situations-photo',el);photo.src='images/fieldtrip/new_fieldtrip_2.JPEG';photo.alt='';photo.setAttribute('aria-hidden','true');r(photo);
          h('div','situations-shade',el);title();
          D.fieldSituations.forEach((value,n)=>r(text(el,'p','situation-card situation-'+n,value)));
          const morph=h('div','situation-morph',el);morph.setAttribute('aria-hidden','true');
          morph.innerHTML='<svg viewBox="0 0 1600 900"><defs><filter id="situation-goo" x="-15%" y="-30%" width="130%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -8" result="goo"/><feBlend in="SourceGraphic" in2="goo"/></filter></defs><g filter="url(#situation-goo)" fill="#FAF7F2"><rect data-case="0" data-group="0"/><rect data-case="1" data-group="0"/></g><g filter="url(#situation-goo)" fill="#EDE3DA"><rect data-case="2" data-group="1"/><rect data-case="3" data-group="1"/><rect data-case="4" data-group="1"/><rect data-case="5" data-group="1"/></g></svg>';
          const summary=h('div','situation-summary',el);[['store','매장 확인 & 접근','갈 수 있는지, 어떻게 가는지'],['menu','주문','고르고, 확인하고, 전달하기']].forEach(([ic,name,caption])=>{const card=h('div','situation-summary-card',summary);icon(card,ic);text(card,'h3','',name);text(card,'p','',caption);});text(summary,'p','situation-consequence','방문을 포기하거나, 주문을 다른 사람에게 맡겨야 하는 순간');r(summary);
          break;
        }
        case 'users':{
          title();const row=h('div','user-grid',el);
          [['전맹 사용자','듣고','정보와 선택 상태'],['저시력 사용자','크게 보고','글씨 크기와 대비'],['휠체어 사용자','미리 알고','출입구와 층간 이동']].forEach(([name,action,need],n)=>{
            const c=h('div','user-cell',row);text(c,'p','user-name',name);text(c,'h3','user-action',action);
            const visual=h('div','requirement-visual requirement-'+n,c);
            if(n===0){const wave=h('div','reading-wave',visual);for(let i=0;i<17;i++){const bar=h('i','',wave);bar.style.height=(14+[12,26,48,33,60,22,45][i%7])+'px';}text(visual,'span','','VoiceOver 또는 TalkBack');}
            if(n===1){text(visual,'span','type-small','가');text(visual,'span','type-large','가');}
            if(n===2){icon(visual,'store');const checks=h('div','access-checks',visual);text(checks,'span','','출입구');text(checks,'span','','층수');}
            text(c,'p','user-need',need);r(c,n+1);
          });break;
        }
        case 'connection':{
          title();const path=h('div','problem-journey',el);r(h('div','journey-connection',path));
          [['방문 판단','갈 수 있을까?'],['메뉴와 옵션 선택','내가 고를 수 있을까?'],['주문 및 확인','잘 전달됐을까?']].forEach(([name,question],n)=>{const stop=h('div','problem-stop',path);text(stop,'span','stop-number',String(n+1).padStart(2,'0'));text(stop,'h3','',name);text(stop,'p','',question);r(stop,n+1);});
          const own=h('div','own-device',el);icon(own,'phone');text(own,'p','','내 휴대폰에서, 내가 쓰는 보조 기능으로.');r(own,3);
          break;
        }
        case 'reveal':{
          const backdrop=h('div','reveal-backdrop',el);backdrop.setAttribute('aria-hidden','true');r(backdrop);
          text(el,'p','headline','이 흐름을 잇는,');const name=text(el,'h1','reveal-name','갈지도');this.chars.push(...REEL.split(name,'char',{mask:true}));
          r(text(el,'p','reveal-sub','장애인의 이동 및 주문 과정에서 필요한\n접근성 정보를 연결하여 제공하는 서비스.')).style.whiteSpace='pre-line';
          r(phone(el,'갈지도\n첫 화면','reveal-main',D.app.main),2);
          r(phone(el,'매장 목록','reveal-secondary app-mockup','images/wireframe/list.png'),2);
          const rail=h('div','reveal-path',el);text(rail,'span','','확인한 매장에서, 길 안내와 주문까지');r(rail,2);
          const qr=h('figure','reveal-qr',el),qrImage=h('img','',qr);qrImage.src='images/galjido-qr.svg';qrImage.alt='접속용 QR 코드';text(qr,'figcaption','','QR로 접속하기');r(qr,3,'fade');break;
        }
        case 'onboarding':
        case 'favorites':{
          title();
          const story=h('div','feature-story',el);
          if(slide.kind==='onboarding'){
            [['시작할 때 내 옵션 선택','고대비, 큰 글씨, 지도 방식'],['언어 선택과 설정 수정','한국어 / English\n처음 고른 옵션도 언제든 변경']].forEach(([head,body])=>{const point=h('div','feature-point',story);text(point,'h3','',head);text(point,'p','',body).style.whiteSpace='pre-line';r(point);});
          }else{
            r(text(story,'p','feature-intro','저장한 매장과 메뉴로,\n다시 찾는 길을 짧게.')).style.whiteSpace='pre-line';
            const point=h('div','feature-point favorite-value',story);icon(point,'menu');text(point,'h3','','반복 탐색과 선택을 줄이도록');text(point,'p','','매장은 바로 주문하기로,\n메뉴는 고르기 화면으로 연결').style.whiteSpace='pre-line';r(point);
          }
          const row=h('div','feature-demo-grid',el),screens=slide.kind==='onboarding'?[['처음 시작할 때','onboarding'],['다시 바꿀 때','settings']]:[['자주 가는 매장','saved-stores'],['자주 찾는 메뉴','saved-menus']];
          screens.forEach(([label,src])=>{const panel=h('figure','feature-demo-panel',row);text(panel,'figcaption','',label);phone(panel,label,'app-mockup','images/wireframe/'+src+'.png');r(panel);});
          break;
        }
        case 'visit':{
          title();const list=h('div','visit-index',el);
          [['글/음성으로 검색','매장을 찾을 때'],['층수, 출입구 정보 확인','방문을 정하기 전']].forEach(([a,b],n)=>{const item=h('div','visit-fact fact-'+n,list);text(item,'small','',b);text(item,'p','',a).style.whiteSpace='pre-line';r(item,n+1);});
          r(phone(el,'매장 목록','visit-list app-mockup','images/wireframe/list.png'));
          r(text(el,'p','visit-route','매장 찾기'),1);r(text(el,'p','visit-route route-detail','접근성 정보 확인'),2);
          const visitArrow=icon(el,'arrow');visitArrow.classList.add('visit-arrow');r(visitArrow,2);
          r(phone(el,'매장 상세','visit-phone','images/wireframe/detail.png'));
          break;
        }
        case 'navigation':{
          title();r(text(el,'p','route-message','지금 해야 할 행동과\n이어서 갈 길을 글로 확인')).style.whiteSpace='pre-line';
          const credit=h('div','route-credit',el);text(credit,'h3','','길동무 API 연동');text(credit,'p','','시각장애 개발자분이 만드신\n스크린리더 중심 길찾기').style.whiteSpace='pre-line';r(credit,2);const source=h('a','route-source',el);source.href='https://github.com/Engccer/gildongmu';source.target='_blank';source.rel='noopener';text(source,'strong','','[길동무 GitHub]');text(source,'span','','github.com/Engccer/gildongmu');r(source,2);
          r(phone(el,'매장까지 글 안내','route-guide-phone app-mockup','images/wireframe/route-guide.png'),2);break;
        }
        case 'voice-search':{
          title();r(text(el,'p','voice-description','매장 이름이나 메뉴를 말하고,\n인식된 검색어를 확인하고 수정합니다.')).style.whiteSpace='pre-line';
          const row=h('div','voice-search-grid',el);[['말로 검색','voice-listening'],['검색 결과 확인','voice-results']].forEach(([label,src],n)=>{const panel=h('figure','voice-search-panel',row);text(panel,'figcaption','',label);phone(panel,label,'app-mockup','images/wireframe/'+src+'.png');r(panel,n+1);});
          const voiceArrow=icon(el,'arrow');voiceArrow.classList.add('voice-search-arrow');r(voiceArrow,2,'fade');
          const next=h('div','voice-next',el);icon(next,'search');text(next,'p','','확인한 검색 결과에서,\n매장 정보로 이어집니다.').style.whiteSpace='pre-line';r(next);break;
        }
        case 'proximity':{
          title();r(text(el,'p','proximity-message','매장 주변에서는\n방향과 남은 거리를 확인합니다.')).style.whiteSpace='pre-line';
          const detail=h('div','proximity-detail',el);text(detail,'h3','','BLE 기반 현장 안내');text(detail,'p','','가까워지면 색과 글로\n근접 상태를 확인합니다.').style.whiteSpace='pre-line';r(detail,2);
          r(recording(el,'approach','approach-demo'));
          if(slide.fieldDemo){
            const layer=h('div','field-demo',el);layer.hidden=true;
            const video=h('video','field-demo-video',layer);
            video.src=slide.fieldDemo.src;video.poster=slide.fieldDemo.poster;
            video.preload='metadata';video.muted=true;video.defaultMuted=true;video.playsInline=true;
            video.setAttribute('aria-label','비콘에 가까워지며 방향과 거리를 확인하는 현장 시연 영상');
            video.addEventListener('click',event=>{event.stopPropagation();window.DECK_API?.next();});
          }
          break;
        }
        case 'floor-demo':{
          title();r(text(el,'p','floor-demo-description','층별 비콘으로 현재 층을 추정하고,\n목적지 층으로 안내합니다.')).style.whiteSpace='pre-line';
          const drawing=h('div','floor-stack',el);drawing.setAttribute('role','img');drawing.setAttribute('aria-label','2층과 1층에 각각 설치한 비콘과 목적지 층으로의 이동을 설명하는 도식');drawing.innerHTML='<svg viewBox="0 0 660 395" aria-hidden="true"><g class="floor-level"><path class="floor-shadow" d="M55 110L370 40L615 140L300 215Z"/><path class="floor-surface" d="M55 95L370 25L615 125L300 200Z"/><path class="floor-grid" d="M160 72L405 175M265 48L510 150M137 130L452 58M218 165L533 92"/><text x="45" y="75">2층</text><circle cx="240" cy="88" r="7"/><circle cx="430" cy="105" r="7"/><circle cx="335" cy="160" r="7"/></g><g class="floor-level destination"><path class="floor-shadow" d="M55 275L370 205L615 305L300 380Z"/><path class="floor-surface" d="M55 260L370 190L615 290L300 365Z"/><path class="floor-grid" d="M160 237L405 340M265 213L510 315M137 295L452 223M218 330L533 257"/><text x="45" y="241">1층</text><circle cx="172" cy="275" r="7"/><circle cx="370" cy="228" r="7"/><circle cx="490" cy="290" r="7"/></g><path class="floor-move-line" d="M315 135V300"/><g class="floor-person"><circle cx="315" cy="135" r="18"/><circle cx="315" cy="135" r="30" class="floor-person-halo"/></g></svg>';r(drawing);
          r(text(el,'p','floor-demo-state','현재 2층 → 목적지 1층'));r(recording(el,'floor','floor-recording'));break;
        }
        case 'choose':{
          title();
          const row=h('div','demo-grid',el);
          [['고르기','options','온도와 추가 금액'],['바꾸기','cart','담은 뒤에도 옵션 수정'],['확인하기','confirm','메뉴, 수량과 합계 확인']].forEach(([v,src,caption],n)=>{const c=h('div','demo-panel panel-'+n,row);const label=h('p','demo-step',c);text(label,'span','',String(n+1).padStart(2,'0'));text(label,'b','',v);phone(c,v,'app-mockup','images/wireframe/'+src+'.png');r(c,n+1);});
          break;
        }
        case 'delivery':{
          title();const row=h('div','dual-demo',el);r(phone(row,'주문 전송 후 상태','app-mockup','images/wireframe/success.png'));
          const states=h('div','order-state-story',el);[['01','전송','주문을 보낸 상태'],['02','접수','매장에서 확인한 상태']].forEach(([num,name,detail],n)=>{if(n){const arrow=icon(states,'arrow');arrow.classList.add('state-arrow');r(arrow,2);}const state=h('div','order-state state-'+n,states);text(state,'small','',num);text(state,'h3','',name);text(state,'p','',detail);r(state,n+1);});
          r(text(el,'p','transfer-label','전송 완료와 매장 접수, 그리고 메뉴 준비까지'),3);
          r(text(el,'p','order-waiting','매장 접수 대기'),3);
          break;
        }
        case 'modes':{
          title();const row=h('div','mode-grid',el);[['글 지도','list'],['그림 지도','map']].forEach(([name,src],n)=>{const item=h('div','mode-option',row);text(item,'p','mode-name',name);r(phone(item,name,'app-mockup','images/wireframe/'+src+'.png'),n+1);r(item,n+1);});
          const settings=h('div','mode-settings',el);const img=h('img','',settings);img.src='images/wireframe/contrast-controls.png';img.alt='고대비와 큰 글씨가 각각 켜진 설정 설계 화면 일부';r(settings,2);
          r(text(el,'p','mode-caption','처음에 고른 표시 설정도,\n이용 설정에서 언제든 다시.'),2).style.whiteSpace='pre-line';break;
        }
        case 'identity':{
          title();
          const logo=h('div','identity-logo',el),symbol=h('img','identity-symbol',logo);symbol.src='images/galjido-symbol.svg';symbol.alt='지도 핀과 연결 고리를 결합한 갈지도 심볼';
          text(logo,'p','identity-logo-caption','지도 핀 + 연결 고리');r(logo);
          const naming=h('div','identity-naming',el);text(naming,'h3','','갈(Go) + 지도(Map)');text(naming,'p','','가능성을 담은 이름');r(naming);
          const palette=h('div','identity-palette',el);
          [['월넛 브라운','#654B3C'],['웜 베이지','#EDE3DA']].forEach(([name,hex],n)=>{const swatch=h('div','identity-swatch swatch-'+n,palette);text(swatch,'h3','',name);text(swatch,'p','',hex);});
          text(palette,'p','identity-color-caption','‘갈’과 갈색을 잇는 상징색');r(palette);
          const type=h('div','identity-typography',el);text(type,'p','identity-type-label','앱 UI 서체');
          text(type,'h3','identity-font-name','KoddiUD 온고딕');text(type,'p','identity-font-sample','갈 곳을 살피고,\n내 방식으로 주문하다.');
          text(type,'p','identity-font-reason','고령자와 저시력자까지 고려한 유니버설디자인 서체');
          const points=h('div','identity-font-points',type);['한국장애인개발원 제작'].forEach(value=>text(points,'span','',value));r(type);
          break;
        }
        case 'ble':{
          title();r(text(el,'p','ble-eyebrow','BLE 기반 현장 안내'));
          const stages=h('div','ble-stages',el);[['GPS / 주변 탐색','어느 매장 근처인가'],['BLE / 현장 안내','매장이 정확히 어디에 있는가']].forEach(([a,b],n)=>{const item=h('div','ble-stage',stages);text(item,'p','',a);text(item,'h3','',b);r(item,n+1);});
          const space=h('div','ble-space',el);space.setAttribute('aria-label','세 비콘의 신호를 이용해 현장 위치와 방향을 추정하는 개념 도식');
          const plane=h('div','ble-plane',space);plane.innerHTML='<svg viewBox="0 0 800 520" aria-hidden="true"><path class="ble-floor-shadow" d="M60 261L410 81L760 261L410 451Z"/><path class="ble-floor" d="M60 240L410 60L760 240L410 430Z"/><path class="ble-grid" d="M176 180L526 370M293 120L643 310M177 300L527 120M293 360L643 180"/><g class="ble-rays"><path d="M190 225L415 300"/><path d="M410 130L415 300"/><path d="M630 260L415 300"/></g><g class="ble-beacons"><g transform="translate(190 225)"><ellipse rx="76" ry="38"/><circle r="11"/></g><g transform="translate(410 130)"><ellipse rx="76" ry="38"/><circle r="11"/></g><g transform="translate(630 260)"><ellipse rx="76" ry="38"/><circle r="11"/></g></g><g class="ble-user"><ellipse cx="415" cy="300" rx="41" ry="22"/><path d="M415 285V226M401 242L415 226L429 242"/></g></svg>';
          plane.querySelectorAll('.ble-beacons>g').forEach(group=>{for(let n=0;n<2;n++){const ring=document.createElementNS('http://www.w3.org/2000/svg','ellipse');ring.setAttribute('rx','76');ring.setAttribute('ry','38');ring.setAttribute('class','ble-pulse');ring.dataset.phase=String(n*.5);group.insertBefore(ring,group.lastElementChild);}});
          const arrowGroup=plane.querySelector('.ble-user');for(let n=0;n<3;n++){const arrow=document.createElementNS('http://www.w3.org/2000/svg','path');arrow.setAttribute('d','M403 276L415 264L427 276');arrow.setAttribute('class','ble-direction-pulse');arrow.dataset.phase=String(n/3);arrowGroup.appendChild(arrow);}
          r(space);text(plane,'span','beacon-label beacon-a','비콘 1');text(plane,'span','beacon-label beacon-b','비콘 2');text(plane,'span','beacon-label beacon-c','비콘 3');r(text(space,'p','ble-user-label','내 위치와 매장 방향'),2);
          break;
        }
        case 'reading':{
          title();r(slot(el,'읽기 순서, 묶음\n개발 사례',{cls:'reading-slot',icon:'audio',state:'실제 개발 화면 준비 중'}));
          const flow=h('div','read-flow',el);['버튼 이름','결제 수단','지도 정보','음성 안내'].forEach((v,n)=>{const item=h('div','read-item',flow);text(item,'span','read-n',String(n+1).padStart(2,'0'));text(item,'p','',v);r(item,n<2?1:n===2?2:3);});r(text(flow,'p','read-group','정보의 순서와 묶음,\n선택 결과의 안내를 함께 점검'),3).style.whiteSpace='pre-line';r(text(el,'p','reading-tech','화면의 이름, 순서, 선택 상태 → VoiceOver 안내'));foot('스크린리더 접근성 설계 / 실제 변경 전후 자료 준비 중');break;
        }
        case 'recovery':{
          title();const diagram=h('div','recovery-system',el);
          [['phone','고객 화면'],['server','주문 서버'],['store','직원 화면']].forEach(([ic,v],n)=>{const c=h('div','system-node',diagram);icon(c,ic);text(c,'p','',v);r(c,n+1);});
          const arrows=h('div','system-links',el);arrows.innerHTML='<svg viewBox="0 0 1600 900" aria-hidden="true"><defs><marker id="recovery-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8" fill="none" stroke="currentColor"/></marker></defs><path class="outbound" d="M400 388H678M920 388H1198" marker-end="url(#recovery-arrow)"/><path class="acknowledgement" d="M1320 455V510H280V455" marker-end="url(#recovery-arrow)"/></svg>';r(arrows);
          r(text(el,'p','send-label','주문 전송'));r(text(el,'p','deliver-label','직원에게 전달'));
          const failure=h('div','failure-label',el);text(failure,'b','','?');text(failure,'p','','접수 결과를 확인하지 못한 구간');r(failure,2);
          r(text(el,'p','ack-label','접수 결과 안내'),2);
          const route=h('div','recovery-route',el);text(route,'h3','','이때 고객 화면에서 이어가는 순서');
          const list=h('div','recovery-steps',route);[['선택 내용 보관','선택한 메뉴, 옵션 유지'],['접수 결과 조회','이미 전달됐는지 확인'],['결과에 따라 이어가기','확인된 상태에서 진행']].forEach(([name,body],n)=>{if(n)icon(list,'arrow').classList.add('recovery-next');const step=h('div','recovery-step',list);text(step,'span','step-index',String(n+1).padStart(2,'0'));text(step,'strong','',name);text(step,'p','',body);});r(route,3);
          r(text(el,'p','recovery-tech','FastAPI / 주문 저장/처리     HTTP / 결과 응답     WebSocket / 변경 전달 + 상태 재조회'));break;
        }
        case 'validation':{
          title();const row=h('div','validation-grid',el);
          [['팀 내부 비교','같은 과업의\n소요 시간과 수행 결과'],['내부 QA','기능, 접근성, 오류 복구의\n실행 과정'],['외부 점검','링키지랩 검토와\n실제 참여자의 의견']].forEach(([v,b],n)=>{const c=h('div','validation-cell',row);text(c,'p','serial',String(n+1).padStart(2,'0'));text(c,'h3','',v);text(c,'p','',b).style.whiteSpace='pre-line';r(c,n+1);});
          r(text(el,'p','qa-state','11/29 기준  2차 링키지랩 공동 QA 완료 / 3–4차 최신 상태 확인 필요'),3);foot('최종 발표 전 실제 실시 범위와 환경으로 갱신');break;
        }
        case 'qa-method':{
          title();r(text(el,'p','qa-method-lead','구글 폼과 스프레드시트를 이용한 QA'));
          const env=h('div','qa-environments',el);slide.environments.forEach(v=>pill(env,v));r(env);
          const forms=h('div','qa-form-evidence',el);slide.formImages.forEach((item,n)=>excerpt(forms,item,'qa-form-crop qa-form-crop-'+n));r(forms);
          const tasks=h('div','qa-task-grid',el);
          slide.tasks.forEach(item=>{const card=h('article','qa-task',tasks);text(card,'span','qa-task-number',item.number);const copy=h('div','qa-task-copy',card);text(copy,'h3','',item.title);text(copy,'p','qa-task-check',item.check);r(card);});
          break;
        }
        case 'qa-improvement':{
          title();r(text(el,'p','qa-improvement-lead','발견한 불편을 화면과 음성 안내의 수정으로'));
          const columns=h('div','qa-case-columns',el);[['수정 전',2],['수정 후',4]].forEach(([v,column])=>{text(columns,'span','',v).style.gridColumn=String(column);});r(columns);
          const cases=h('div','qa-case-grid',el);
          D.qaReview.cases.forEach((item,n)=>{
            const card=h('article','qa-case qa-case-'+item.id,cases),issue=h('div','qa-issue',card);text(issue,'span','qa-case-number','0'+(n+1));text(issue,'h3','',item.title);text(issue,'p','qa-before',item.before).style.whiteSpace='pre-line';
            qaEvidence(card,item.crops,'수정 전 원본 캡처');const arrow=icon(card,'arrow');arrow.classList.add('qa-case-arrow');qaEvidence(card,item.afterCrops,'제공된 수정 후 웹앱 캡처');r(card);
          });
          break;
        }
        case 'timing':{
          eyebrow('소요 시간 비교');text(el,'h2','headline','팀 내부에서 관찰한 시간 차이');pill(el,'매장 선택부터 주문까지','evidence-tag draft');
          const row=h('div','time-comparison',el);[['기존 앱','7'],['갈지도','4']].forEach(([name,v],n)=>{const c=h('div','time-col',row);text(c,'p','',name);const number=h('div','time-value',c);const digit=text(number,'span','count-digit',v);digit.dataset.target=v;digit.setAttribute('aria-hidden','true');number.setAttribute('aria-label',name+' 약 '+v+'분, 내부 예비 측정');text(number,'small','','분');if(n===0){text(number,'span','time-assist','(+ 도움 3회)');number.setAttribute('aria-label','기존 앱 약 7분, 도움 3회, 내부 예비 측정');}r(c,n+1);});const timeArrow=icon(el,'arrow');timeArrow.classList.add('time-arrow');r(timeArrow,2,'fade');
          const saving=h('div','time-saving',el);saving.setAttribute('role','img');saving.setAttribute('aria-label','팀 내부 예비 측정. 매장 선택부터 주문까지 기존 앱 약 7분, 갈지도 약 4분. 약 3분 단축.');r(saving);
          const tokens=h('div','time-tokens',saving);tokens.setAttribute('aria-hidden','true');for(let n=0;n<7;n++)icon(h('span','time-token',tokens),'clock');
          r(text(saving,'p','time-delta','약 3분 단축'),3);break;
        }
        case 'issue':{
          title();r(slot(el,'대표 QA 사례 화면',{cls:'issue-slot',state:'실제 관찰 자료 준비 중'}));
          const c=h('div','issue-callout',el);text(c,'h3','','어떤 일을 하려 했고,');text(c,'p','','어느 단계에서 막혔는가');r(c,2);r(text(el,'p','ring-label','실제 문제 지점을 표시할 자리'),2);foot('과업 / 기기 / 실행 버전 / 관찰 내용을 함께 기록');break;
        }
        case 'fix':{
          title();const row=h('div','compare-grid',el);[['수정 전','발견한 문제'],['수정 후','바꾼 내용']].forEach(([a,b],n)=>{const c=h('div','',row);text(c,'h3','',a);slot(c,b,{state:'동일 사례의 실제 화면 준비 중'});r(c,n+1);});
          const check=h('div','recheck',el);pill(check,'재확인 결과 준비 중','draft');text(check,'p','','수정 반영과 재검증을 구분');r(check,3);break;
        }
        case 'contrast':{
          title();const scope=h('div','contrast-scope',el);text(scope,'p','contrast-scope-label','공통 텍스트 14개');
          const scopeGrid=h('div','contrast-scope-grid',scope);scopeGrid.setAttribute('role','list');['메뉴 목록 3','옵션 선택 4','장바구니 4','주문 확인 3'].forEach(value=>text(scopeGrid,'span','',value).setAttribute('role','listitem'));r(scope);

          const guides=h('div','minimum-guides',el);guides.setAttribute('aria-hidden','true');r(guides);
          [4.5,7].forEach(value=>{const line=h('div','minimum-guide',guides);line.style.top=(730-value/21*300)+'px';text(line,'span','',value+'\u2009:\u20091');h('i','',line);});
          const figures=h('div','minimum-figures',el);figures.setAttribute('role','table');figures.setAttribute('aria-label','공통 텍스트 14개 중 각 서비스의 최저 명도 대비비');
          slide.rows.forEach((item,n)=>{
            const panel=h('div','minimum-panel'+(n>1?' galjido-result':''),figures);panel.setAttribute('role','row');
            const service=h('div','contrast-service',panel);text(service,'h3','',item.label).setAttribute('role','rowheader');
            const number=h('p','contrast-value',panel);number.setAttribute('role','cell');number.setAttribute('aria-label','최저 명도 대비비 '+item.lowest.toFixed(2)+' 대 1');text(number,'strong','',item.lowest.toFixed(2));text(number,'span','','\u2009:\u20091');
            const bar=h('i','minimum-bar',panel);bar.style.height=(item.lowest/21*300)+'px';bar.setAttribute('aria-hidden','true');r(panel,n+1);
          });
          const standard=h('div','contrast-legend',el),definition=h('p','wcag-definition',standard);
          text(definition,'strong','','WCAG 2.2');text(definition,'span','wcag-full-name','Web Content Accessibility Guidelines');text(definition,'span','wcag-meaning','웹 콘텐츠 접근성 지침');
          text(standard,'p','wcag-contrast','일반 텍스트 대비 기준 / AA (최소) 4.5\u2009:\u20091, AAA (강화) 7\u2009:\u20091');r(standard);break;

        }
        case 'contrast-distribution':{
          title();r(text(el,'p','contrast-caption','점 하나는 텍스트 한 항목의 명도 대비비'));
          const axis=h('div','distribution-axis',el);[0,4.5,7,14,21].forEach(value=>{const tick=text(axis,'span','',String(value));tick.style.left=(value/21*100)+'%';});
          const head=h('div','distribution-mean-head',el);h('i','mean-symbol',head).setAttribute('aria-hidden','true');text(head,'span','','평균');
          const guides=h('div','distribution-guides',el);guides.setAttribute('aria-hidden','true');[4.5,7].forEach(value=>{const line=h('i','',guides);line.style.left=(value/21*100)+'%';});
          const rows=h('div','distribution-rows',el);rows.setAttribute('role','table');rows.setAttribute('aria-label','서비스마다 같은 14개 텍스트의 대비비 분포와 산술평균');
          slide.rows.forEach((item,n)=>{
            const row=h('div','distribution-row'+(n>1?' galjido-result':''),rows);row.setAttribute('role','row');const label=h('div','contrast-service',row);text(label,'h3','',item.label).setAttribute('role','rowheader');
            const plot=h('div','distribution-plot',row);plot.setAttribute('role','cell');plot.setAttribute('aria-label',`14개 측정값, 최저 ${item.lowest.toFixed(2)}, 평균 ${item.mean.toFixed(2)}, 최고 ${item.highest.toFixed(2)}`);
            const x=value=>value/21*990,svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 990 112');svg.setAttribute('aria-hidden','true');
            const shape=(name,attrs)=>{const node=document.createElementNS('http://www.w3.org/2000/svg',name);Object.entries(attrs).forEach(([key,value])=>node.setAttribute(key,String(value)));svg.appendChild(node);};
            shape('line',{class:'distribution-range',x1:x(item.lowest),x2:x(item.highest),y1:56,y2:56});
            const clusters=[];item.values.forEach(v=>{const point={value:v,px:x(v)},last=clusters[clusters.length-1];if(!last||point.px-last[last.length-1].px>=8.5)clusters.push([]);clusters[clusters.length-1].push(point);});
            clusters.forEach(points=>points.forEach((point,i)=>shape('circle',{class:'distribution-sample',cx:point.px,cy:56+(i-(points.length-1)/2)*8.5,r:3.8,'data-value':point.value})));
            const mx=x(item.mean);shape('path',{class:'distribution-mean-mark',d:`M${mx} 47L${mx+9} 56L${mx} 65L${mx-9} 56Z`,'data-value':item.mean});plot.appendChild(svg);
            const mean=h('p','distribution-mean',row);mean.setAttribute('role','cell');text(mean,'strong','',item.mean.toFixed(2));text(mean,'span','','\u2009:\u20091');r(row,n+1);
          });break;
        }
        case 'feedback':{
          title();const wall=h('div','feedback-wall',el);
          D.feedback.forEach((item,n)=>{const bubble=h('div','feedback-bubble bubble-'+n+(item.summary?' feedback-summary':''),wall);if(item.points){const list=h('ul','feedback-points',bubble);item.points.forEach(point=>text(list,'li','',point));}else{const quote=h('p','feedback-text',bubble);let at=0;const marks=(item.emphasis||[]).map(mark=>({...mark,start:item.quote.indexOf(mark.text)})).filter(mark=>mark.start>=0).sort((a,b)=>a.start-b.start);marks.forEach(mark=>{if(mark.start<at)return;quote.appendChild(document.createTextNode(item.quote.slice(at,mark.start)));const strong=text(quote,'strong','',mark.text);strong.style.fontWeight=String(mark.weight||650);at=mark.start+mark.text.length;});quote.appendChild(document.createTextNode(item.quote.slice(at)));quote.style.whiteSpace='pre-line';}if(item.context)text(bubble,'p','feedback-context',item.context);r(bubble,n+1);});
          break;
        }
        case 'outcome':{
          title();const row=h('div','outcome-grid',el);[['운영에 반영한 흐름','매장 탐색, 글 길 안내\n메뉴와 옵션 선택과 주문 상태'],['QA에서 다듬은 접근성','안내 배너, 확대 화면 배치\n선택 표시와 대비'],['이어갈 검증','수정 후 기기별 재확인\nBLE 현장 위치, 방향 안내']].forEach(([a,b],n)=>{const c=h('div','outcome-cell',row);text(c,'h3','',a);text(c,'p','',b).style.whiteSpace='pre-line';r(c,n+1);});break;
        }
        case 'expansion':{
          const horizon=h('div','expansion-horizon',el);horizon.setAttribute('aria-hidden','true');const mesh=h('div','expansion-mesh',horizon);
          const nodes=[];for(let row=0;row<7;row++)for(let col=0;col<13;col++)nodes.push({x:-180+col*166+(row%2)*68+Math.sin(col*.9+row)*23,y:260+row*124+Math.cos(col+row*.7)*22});
          this.horizonPoints=nodes;this.horizonEdges=[];
          let lines='';nodes.forEach((a,n)=>{for(const next of[n+1,n+13,n+14])if(nodes[next]&&(next!==n+1||Math.floor(next/13)===Math.floor(n/13))&&(next!==n+14||n%13<12)){const z=nodes[next];this.horizonEdges.push([n,next]);lines+=`<path d="M${a.x} ${a.y}L${z.x} ${z.y}"/>`;}});
          mesh.innerHTML='<svg viewBox="0 0 1600 900" aria-hidden="true"><g class="horizon-grid">'+lines+'</g><g class="horizon-dots">'+nodes.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="2.8"/>`).join('')+'</g><path class="horizon-branches" d="M210 385C90 385 30 280-100 280M210 385C70 390 25 500-100 500M1390 385C1500 385 1550 280 1700 280M1390 385C1500 400 1580 490 1700 490M210 685C80 690 40 770-100 790M1390 685C1520 690 1580 780 1710 820"/></svg>';r(mesh);
          this.horizonLines=[...mesh.querySelectorAll('.horizon-grid path')];this.horizonDots=[...mesh.querySelectorAll('.horizon-dots circle')];
          title();const panels=h('div','plan-grid',el),markets=h('div','plan-panel plan-sectors',panels),precision=h('div','plan-panel plan-precision',panels);
          text(markets,'span','plan-number','01');text(markets,'h3','plan-title','매장 분야 다각화');
          const list=h('div','plan-markets',markets);
          [['food','식당'],['cart','마트'],['shirt','의류 매장'],['link','그 밖의 매장']].forEach(([ic,name])=>{const node=h('div','plan-market',list),pic=icon(node,ic);if(ic==='link')pic.querySelector('svg').setAttribute('viewBox','-2 -2 28 28');text(node,'h4','',name);r(node);});
          text(precision,'span','plan-number','02');text(precision,'h3','plan-title','BLE 기반 지도 고도화');
          const steps=h('div','plan-steps',precision);
          [['pin','정밀 위치 기반 데이터 확보','다용도 접근성 데이터로 축적'],['elevator','핵심 이동 시설 위치 정밀화','엘리베이터, 계단, 경사로, 출입구']].forEach(([ic,head,body])=>{const item=h('div','plan-step',steps);icon(item,ic);const copy=h('div','plan-step-copy',item);text(copy,'h4','',head);text(copy,'p','',body);r(item);});r(markets);r(precision);
          break;
        }
        case 'impact':{
          title();r(text(el,'p','impact-condition','더 많은 매장이 갈지도를 도입한다면'));
          const cards=h('div','impact-grid',el);[['list','가기 전에 알고','층수, 출입구 정보를 확인해\n방문할 매장을 판단'],['pin','매장 앞까지 찾고','BLE 기반 방향 및 거리 안내로\n도착 이후의 접근을 보조'],['menu','내 방식으로 주문','익숙한 스마트폰에서\n직접 고르고 수정']].forEach(([name,head,body],n)=>{const card=h('div','impact-card',cards);icon(card,name);text(card,'h3','',head);text(card,'p','',body).style.whiteSpace='pre-line';r(card,n+1);});
          const tie=h('div','impact-tie',el);tie.setAttribute('aria-hidden','true');tie.innerHTML='<svg viewBox="0 0 1400 70"><path d="M223.333 0V32H1176.667V0M700 0V65"/></svg>';r(tie,3);
          const conclusion=h('div','impact-conclusion',el);text(conclusion,'h3','impact-main','정보 확인부터 접근과 주문까지, 하나의 서비스로');text(conclusion,'p','impact-sub','선택의 폭을 넓히고, 사회 변화를 유도하도록');r(conclusion,3);
          break;
        }
        case 'indoor-future':{
          title();r(text(el,'p','indoor-condition','이동 시설의 위치, 연결 정보가 더해진다면'));
          const now=h('div','indoor-now',el);text(now,'p','indoor-label','지금의 층 이동 안내');text(now,'h3','','“2층으로 올라가세요”');r(now);
          const route=h('div','indoor-route',el);text(route,'p','indoor-label','앞으로의 상세 실내 안내');text(route,'h3','','“오른쪽 엘리베이터를 타고,\n2층으로 이동하세요”').style.whiteSpace='pre-line';
          const steps=h('div','indoor-steps',route);[['출입구','pin'],['엘리베이터','elevator'],['2층 매장','store']].forEach(([label,name],n)=>{if(n)icon(steps,'arrow');const stop=h('div','indoor-stop',steps);icon(stop,name);text(stop,'p','',label);});r(route);
          r(text(el,'p','indoor-takeaway','더 넓은 선택이 일상이 되는 사회로'));break;
        }
        case 'team':{
          title();const grid=h('div','team-grid',el);
          D.teamMembers.forEach(member=>{
            const card=h('div','team-card',grid);
            text(card,'h3','team-name',member.name);const initial=text(card,'span','team-initial',member.initial);initial.setAttribute('aria-hidden','true');
            if(member.photo){initial.classList.add('has-photo');initial.replaceChildren();const portrait=h('img','team-portrait',initial);portrait.decoding='async';portrait.loading='eager';portrait.fetchPriority='high';portrait.src=member.photo;portrait.alt='';portrait.dataset.person=member.initial;}
            const role=h('p','team-role',card);member.role.split('\n').forEach((line,n)=>{if(n)role.appendChild(document.createElement('br'));text(role,'span',line.startsWith('(')?'team-role-detail':'team-role-line',line);});r(card);
          });break;
        }
        case 'thanks':{
          title();const window=h('div','memory-window',el);window.dataset.intentionalCrop='true';
          const split=Math.ceil(D.memories.length/2);
          for(let row=0;row<2;row++){
            const track=h('div','memory-track row-'+row,window),items=D.memories.slice(row*split,(row+1)*split);
            if(!items.length)continue;
            const widths=items.map(item=>item.src?Math.max(130,Math.round(235*item.width/item.height)+10):440);
            const cycleWidth=widths.reduce((total,w)=>total+w+24,0);track.dataset.cycleWidth=String(cycleWidth);
            const copies=Math.max(2,Math.ceil((DECK.width+cycleWidth+24)/cycleWidth));
            let n=0;
            while(n<copies*items.length){
              const item=items[n%items.length],w=widths[n%items.length];
              const card=h('div','memory-card'+(item.src?' has-photo':'')+' shape-'+(n%3),track);card.style.width=w+'px';
              if(item.src){const img=h('img','',card);img.src=item.src;img.alt=n>=items.length?'':item.alt||item.label;if(n>=items.length)card.setAttribute('aria-hidden','true');}
              else{icon(card,'image');text(card,'p','',item.label);text(card,'small','','사진 준비 중');}
              card.dataset.sourceIndex=String(row*split+n%items.length);r(card,1,'photo',n*.13);n++;
            }
          }
          r(window);break;
        }
        case 'letter':{
          const paper=h('div','letter-background',el);paper.dataset.intentionalCrop='true';
          const document=h('div','letter-document',paper);
          slide.paragraphs.forEach((value,n)=>{
            if(n!==3){text(document,'p','letter-muted',value);return;}
            const paragraph=h('p','letter-full-focus',document),start=value.indexOf('그 과정에서');
            text(paragraph,'span','letter-muted',value.slice(0,start));
            h('br','',paragraph);text(paragraph,'span','letter-important',value.slice(start));
          });r(paper);title();
          r(text(el,'p','letter-author','— 링키지랩 이호경 사회혁신가님'),2);
          r(text(el,'p','letter-thanks','팀원들, 링키지랩, 카카오멘토님, 교수님, 조교님\n함께 만들고 점검해주신 모든 분께 감사드립니다.'),2).style.whiteSpace='pre-line';break;
        }
        case 'closing':{
          el.classList.add('dark');title();r(h('div','closing-path',el),1,'draw');r(text(el,'p','closing-name','갈지도'));text(el,'p','closing-end','감사합니다');break;
        }
        case 'appendix':{
          text(el,'p','appendix-label','Appendix '+String(slide.appendixNumber).padStart(2,'0'));
          title();r(text(el,'p','appendix-lead',slide.lead));
          const grid=h('div','appendix-grid',el);
          slide.cards.forEach(card=>{const box=h('article','appendix-card',grid);icon(box,card.icon);text(box,'h3','',card.title);text(box,'p','',card.body);r(box);});
          r(text(el,'p','appendix-caution',slide.caution));
          break;
        }
        default:throw new Error('알 수 없는 레이아웃: '+slide.kind);
      }
      if(!['cover','word','closing'].includes(slide.kind))footer();
      this.kind=slide.kind;this.el=el;
      GALJIDO_MOTION.prepare(this,slide);
    },
    render(lt){GALJIDO_MOTION.render(this,lt);}
  }));
})();
