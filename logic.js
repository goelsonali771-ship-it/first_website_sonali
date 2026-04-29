// ===== BG PARTICLES =====
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let particles = [];
function resizeCanvas() { bgCanvas.width = innerWidth; bgCanvas.height = innerHeight; }
function initParticles() {
  particles = Array.from({length:80}, () => ({
    x: Math.random()*bgCanvas.width, y: Math.random()*bgCanvas.height,
    r: Math.random()*1.4+0.3, dx:(Math.random()-.5)*.3, dy:(Math.random()-.5)*.3,
    alpha:Math.random()*.4+.1,
    color:['#4f9eff','#a855f7','#00e5ff','#ff6b35'][Math.floor(Math.random()*4)]
  }));
}
function animParticles() {
  bgCtx.clearRect(0,0,bgCanvas.width,bgCanvas.height);
  particles.forEach(p => {
    p.x+=p.dx; p.y+=p.dy;
    if(p.x<0) p.x=bgCanvas.width; if(p.x>bgCanvas.width) p.x=0;
    if(p.y<0) p.y=bgCanvas.height; if(p.y>bgCanvas.height) p.y=0;
    bgCtx.beginPath(); bgCtx.arc(p.x,p.y,p.r,0,Math.PI*2);
    bgCtx.fillStyle=p.color; bgCtx.globalAlpha=p.alpha; bgCtx.fill(); bgCtx.globalAlpha=1;
  });
  requestAnimationFrame(animParticles);
}
window.addEventListener('resize',()=>{resizeCanvas();initParticles();});
resizeCanvas(); initParticles(); animParticles();

// ===== NAVBAR =====
window.addEventListener('scroll',()=>document.getElementById('navbar').classList.toggle('scrolled',scrollY>40));
function toggleMenu(){document.getElementById('mobile-menu').classList.toggle('open');}
function scrollToSection(id){document.getElementById(id)?.scrollIntoView({behavior:'smooth'});}

// ===== TOPICS =====
function renderTopics(){
  document.getElementById('topics-grid').innerHTML = topics.map(t=>`
    <div class="topic-card ${t.color}" onclick="openTopic('${t.id}')">
      <span class="topic-icon">${t.icon}</span>
      <div class="topic-title">${t.title}</div>
      <div class="topic-desc">${t.desc}</div>
      <div class="topic-classes">${t.classes.map(c=>`<span class="class-badge">Class ${c}</span>`).join('')}</div>
    </div>`).join('');
}

function openTopic(id){
  const t=topics.find(x=>x.id===id); if(!t)return;
  document.getElementById('modal-content').innerHTML=`
    <div class="modal-icon">${t.icon}</div>
    <div class="modal-title">${t.title}</div>
    <div class="modal-subtitle">${t.desc}</div>
    <div class="modal-concepts">${t.concepts.map(c=>`
      <div class="modal-concept"><h4>${c.title}</h4><p>${c.text}</p>
      ${c.formula?`<span class="formula">📐 ${c.formula}</span>`:''}</div>`).join('')}</div>`;
  document.getElementById('topic-modal').classList.add('open');
  document.body.style.overflow='hidden';
  updateExplorer(t);
}
function closeModal(e){if(e.target===document.getElementById('topic-modal'))closeModalDirect();}
function closeModalDirect(){document.getElementById('topic-modal').classList.remove('open');document.body.style.overflow='';}
function updateExplorer(t){
  document.getElementById('explorer-content').innerHTML=`<div class="concepts-list">${
    t.concepts.map((c,i)=>`<div class="concept-card" style="animation-delay:${i*.07}s">
      <h4>${t.icon} ${c.title}</h4><p>${c.text}</p>
      ${c.formula?`<div class="formula">📐 ${c.formula}</div>`:''}</div>`).join('')}</div>`;
}

// ===== FUN FACTS =====
function renderFacts(){
  document.getElementById('facts-grid').innerHTML=funFacts.map(f=>`
    <div class="fact-card"><div class="fact-emoji">${f.emoji}</div>
    <div class="fact-num">${f.num}</div><div class="fact-text">${f.text}</div></div>`).join('');
}

// ===== QUIZ =====
let qIndex=0, score=0, answered=false, shuffled=[], selectedClass='all';

function setClass(cls, btn){
  selectedClass=cls;
  document.querySelectorAll('.class-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const pool=competencyQuestions[cls]||competencyQuestions['all'];
  const label=cls==='all'?'🌐 Mixed questions from all classes':
    `📘 Class ${cls} competency questions`;
  document.getElementById('quiz-meta').textContent=`${label} · ${Math.min(10,pool.length)} questions`;
}

function startQuiz(){
  const pool=competencyQuestions[selectedClass]||competencyQuestions['all'];
  shuffled=[...pool].sort(()=>Math.random()-.5).slice(0,10);
  qIndex=0; score=0;
  document.getElementById('quiz-start').style.display='none';
  document.getElementById('quiz-result').style.display='none';
  document.getElementById('quiz-box').style.display='block';
  showQuestion();
}

function showQuestion(){
  answered=false;
  const q=shuffled[qIndex];
  document.getElementById('quiz-progress').textContent=`Question ${qIndex+1} / ${shuffled.length}`;
  document.getElementById('quiz-score-live').textContent=`Score: ${score}`;
  document.getElementById('quiz-bar').style.width=`${(qIndex/shuffled.length)*100}%`;
  const clsTag=q.cls?`<div class="quiz-class-tag">Class ${q.cls}</div>`:'';
  document.getElementById('quiz-question').innerHTML=`${clsTag}${q.q}`;
  document.getElementById('quiz-feedback').textContent='';
  document.getElementById('quiz-feedback').className='quiz-feedback';
  document.getElementById('quiz-next-btn').style.display='none';
  document.getElementById('quiz-options').innerHTML=q.opts.map((o,i)=>
    `<button class="quiz-option" onclick="selectAnswer(${i})" id="opt-${i}">${o}</button>`).join('');
}

function selectAnswer(i){
  if(answered)return; answered=true;
  const q=shuffled[qIndex];
  document.querySelectorAll('.quiz-option').forEach(b=>b.disabled=true);
  document.getElementById(`opt-${q.ans}`).classList.add('correct');
  const fb=document.getElementById('quiz-feedback');
  if(i===q.ans){score++;fb.textContent=`✅ Correct! ${q.exp}`;fb.className='quiz-feedback correct';}
  else{document.getElementById(`opt-${i}`).classList.add('wrong');fb.textContent=`❌ ${q.exp}`;fb.className='quiz-feedback wrong';}
  document.getElementById('quiz-score-live').textContent=`Score: ${score}`;
  document.getElementById('quiz-next-btn').style.display='block';
}

function nextQuestion(){
  qIndex++;
  if(qIndex>=shuffled.length)showResult();
  else showQuestion();
}

function showResult(){
  document.getElementById('quiz-box').style.display='none';
  const pct=Math.round((score/shuffled.length)*100);
  const [emoji,msg]=pct>=90?['🏆','Outstanding! Physics genius!']:pct>=70?['🌟','Great job! Solid understanding!']:pct>=50?['👍','Not bad! A bit more study!']:['😊','Keep exploring PhysicsVerse!'];
  const res=document.getElementById('quiz-result');
  res.style.display='block';
  res.innerHTML=`<div class="result-emoji">${emoji}</div>
    <div class="result-score">${score}/${shuffled.length}</div>
    <div class="result-label">${pct}% Score</div>
    <div class="result-msg">${msg}</div>
    <button class="btn-primary" onclick="startQuiz()" style="margin-right:12px">🔄 Try Again</button>
    <button class="btn-secondary" onclick="scrollToSection('topics')">📚 Keep Learning</button>`;
}

// ===== SIM: PROJECTILE =====
let projAnim=null;
const pC=document.getElementById('projectile-canvas'), pX=pC.getContext('2d');
document.getElementById('angle-slider').addEventListener('input',e=>document.getElementById('angle-val').textContent=e.target.value);
document.getElementById('speed-slider').addEventListener('input',e=>document.getElementById('speed-val').textContent=e.target.value);
function launchProjectile(){
  if(projAnim)cancelAnimationFrame(projAnim);
  const ang=parseInt(document.getElementById('angle-slider').value)*Math.PI/180;
  const spd=parseInt(document.getElementById('speed-slider').value)*.8;
  const g=.25; let vx=spd*Math.cos(ang),vy=-spd*Math.sin(ang),x=20,y=pC.height-20,trail=[];
  function anim(){
    pX.clearRect(0,0,pC.width,pC.height);
    pX.strokeStyle='#4f9eff33'; pX.beginPath(); pX.moveTo(0,pC.height-20); pX.lineTo(pC.width,pC.height-20); pX.stroke();
    trail.forEach((pt,i)=>{pX.beginPath();pX.arc(pt.x,pt.y,2,0,Math.PI*2);pX.fillStyle=`rgba(79,158,255,${i/trail.length*.6})`;pX.fill();});
    pX.beginPath();pX.arc(x,y,7,0,Math.PI*2);pX.fillStyle='#4f9eff';pX.shadowBlur=14;pX.shadowColor='#4f9eff';pX.fill();pX.shadowBlur=0;
    trail.push({x,y}); if(trail.length>60)trail.shift();
    vy+=g; x+=vx*.3; y+=vy*.3;
    if(y<pC.height-20||vy<0)projAnim=requestAnimationFrame(anim);
  }
  anim();
}

// ===== SIM: WAVE =====
const wC=document.getElementById('wave-canvas'),wX=wC.getContext('2d');
let wT=0;
document.getElementById('freq-slider').addEventListener('input',e=>document.getElementById('freq-val').textContent=e.target.value);
document.getElementById('amp-slider').addEventListener('input',e=>document.getElementById('amp-val').textContent=e.target.value);
function animWave(){
  const freq=parseFloat(document.getElementById('freq-slider').value);
  const amp=parseFloat(document.getElementById('amp-slider').value);
  const cy=wC.height/2;
  wX.clearRect(0,0,wC.width,wC.height);
  wX.strokeStyle='#4f9eff22';wX.beginPath();wX.moveTo(0,cy);wX.lineTo(wC.width,cy);wX.stroke();
  wX.beginPath();wX.strokeStyle='#00e5ff';wX.lineWidth=2.5;wX.shadowBlur=10;wX.shadowColor='#00e5ff';
  for(let x=0;x<wC.width;x++){const y=cy+amp*Math.sin((x/wC.width)*Math.PI*2*freq+wT);x===0?wX.moveTo(x,y):wX.lineTo(x,y);}
  wX.stroke();wX.shadowBlur=0;wT+=.06;requestAnimationFrame(animWave);
}
animWave();

// ===== SIM: REFRACTION =====
const rC=document.getElementById('refraction-canvas'),rX=rC.getContext('2d');
document.getElementById('inc-slider').addEventListener('input',e=>{document.getElementById('inc-val').textContent=e.target.value;drawRefraction();});
function drawRefraction(){
  const inc=parseFloat(document.getElementById('inc-slider').value)*Math.PI/180;
  const n2=parseFloat(document.getElementById('medium-select').value);
  const cx=rC.width/2,cy=rC.height/2,len=85;
  const sinR=Math.sin(inc)/n2,ref=sinR<=1?Math.asin(sinR):null;
  rX.clearRect(0,0,rC.width,rC.height);
  rX.strokeStyle='#4f9eff33';rX.setLineDash([6,4]);rX.beginPath();rX.moveTo(0,cy);rX.lineTo(rC.width,cy);rX.stroke();
  rX.setLineDash([4,4]);rX.strokeStyle='#fff2';rX.beginPath();rX.moveTo(cx,5);rX.lineTo(cx,rC.height-5);rX.stroke();rX.setLineDash([]);
  rX.fillStyle='#4f9eff66';rX.font='11px Outfit';rX.fillText('Air',8,cy-8);rX.fillText(`n=${n2}`,8,cy+18);
  // Incident
  rX.strokeStyle='#ffd600';rX.lineWidth=2.5;rX.shadowBlur=10;rX.shadowColor='#ffd600';
  rX.beginPath();rX.moveTo(cx-Math.sin(inc)*len,cy-Math.cos(inc)*len);rX.lineTo(cx,cy);rX.stroke();
  if(ref!==null){
    rX.strokeStyle='#00e5ff';rX.shadowColor='#00e5ff';
    rX.beginPath();rX.moveTo(cx,cy);rX.lineTo(cx+Math.sin(ref)*len,cy+Math.cos(ref)*len);rX.stroke();
  } else {
    rX.strokeStyle='#ff4081';rX.shadowColor='#ff4081';
    rX.beginPath();rX.moveTo(cx,cy);rX.lineTo(cx-Math.sin(inc)*len*.8,cy-Math.cos(inc)*len*.8);rX.stroke();
    rX.shadowBlur=0;rX.fillStyle='#ff4081';rX.font='11px Outfit';rX.fillText('Total Internal Reflection!',cx-70,cy+28);
  }
  rX.shadowBlur=0;
}
drawRefraction();

// ===== SIM: PENDULUM =====
const pendC=document.getElementById('pendulum-canvas'),pendX=pendC.getContext('2d');
let pendAngle=Math.PI/5,pendVel=0,pendAnimId=null;
document.getElementById('pend-len').addEventListener('input',e=>document.getElementById('pend-len-val').textContent=e.target.value);
document.getElementById('pend-grav').addEventListener('input',e=>document.getElementById('pend-grav-val').textContent=parseFloat(e.target.value).toFixed(1));
function resetPendulum(){pendAngle=Math.PI/5;pendVel=0;}
function animPendulum(){
  const L=parseInt(document.getElementById('pend-len').value);
  const g=parseFloat(document.getElementById('pend-grav').value);
  const dt=0.05,cx=pendC.width/2,pivotY=20;
  pendVel+=(-g/L)*Math.sin(pendAngle)*dt;
  pendVel*=0.999;
  pendAngle+=pendVel*dt;
  const bx=cx+Math.sin(pendAngle)*L,by=pivotY+Math.cos(pendAngle)*L;
  pendX.clearRect(0,0,pendC.width,pendC.height);
  pendX.strokeStyle='#4f9eff66';pendX.lineWidth=1.5;pendX.beginPath();pendX.arc(cx,pivotY,5,0,Math.PI*2);pendX.fillStyle='#4f9eff';pendX.fill();
  pendX.beginPath();pendX.moveTo(cx,pivotY);pendX.lineTo(bx,by);pendX.strokeStyle='#8892b0';pendX.lineWidth=2;pendX.stroke();
  pendX.beginPath();pendX.arc(bx,by,12,0,Math.PI*2);pendX.fillStyle='#a855f7';pendX.shadowBlur=16;pendX.shadowColor='#a855f7';pendX.fill();pendX.shadowBlur=0;
  requestAnimationFrame(animPendulum);
}
animPendulum();

// ===== SIM: OHM'S LAW CIRCUIT =====
const cirC=document.getElementById('circuit-canvas'),cirX=cirC.getContext('2d');
document.getElementById('volt-slider').addEventListener('input',e=>{document.getElementById('volt-val').textContent=e.target.value;drawCircuit();});
document.getElementById('res-slider').addEventListener('input',e=>{document.getElementById('res-val').textContent=e.target.value;drawCircuit();});
let cirElectrons=Array.from({length:6},(_,i)=>({pos:i/6}));
function drawCircuit(){
  const V=parseInt(document.getElementById('volt-slider').value);
  const R=parseInt(document.getElementById('res-slider').value);
  const I=(V/R).toFixed(2);
  const w=cirC.width,h=cirC.height,m=30;
  cirX.clearRect(0,0,w,h);
  // Circuit box
  cirX.strokeStyle='#4f9eff';cirX.lineWidth=2.5;cirX.beginPath();
  cirX.moveTo(m,m);cirX.lineTo(w-m,m);cirX.lineTo(w-m,h-m);cirX.lineTo(m,h-m);cirX.lineTo(m,m);cirX.stroke();
  // Battery left
  cirX.fillStyle='#00e676';cirX.fillRect(m-8,h/2-20,16,40);
  cirX.fillStyle='#fff';cirX.font='bold 12px Outfit';cirX.textAlign='center';
  cirX.fillText(`${V}V`,m,h/2-26);
  // Resistor top-right
  const rx=w/2-30,ry=m-8;
  cirX.strokeStyle='#ffd600';cirX.lineWidth=2;cirX.strokeRect(rx,ry,60,16);
  cirX.fillStyle='#ffd600';cirX.font='11px Outfit';cirX.textAlign='center';
  cirX.fillText(`${R}Ω`,rx+30,ry-4);
  // Current label
  cirX.fillStyle='#00e5ff';cirX.font='bold 14px Outfit';
  cirX.fillText(`I = ${I} A`,w/2,h-8);
  // Electrons moving
  cirElectrons.forEach((e,i)=>{
    e.pos=(e.pos+(parseFloat(I)*0.001+0.002))%1;
    const {x,y}=posOnCircuit(e.pos,m,w,h);
    cirX.beginPath();cirX.arc(x,y,5,0,Math.PI*2);
    cirX.fillStyle='#00e5ff';cirX.shadowBlur=8;cirX.shadowColor='#00e5ff';cirX.fill();cirX.shadowBlur=0;
  });
  cirX.textAlign='left';
}
function posOnCircuit(t,m,w,h){
  const perim=2*(w-2*m)+2*(h-2*m),d=t*perim;
  const top=w-2*m,right=h-2*m,bottom=w-2*m;
  if(d<top)return{x:m+d,y:m};
  else if(d<top+right)return{x:w-m,y:m+(d-top)};
  else if(d<top+right+bottom)return{x:w-m-(d-top-right),y:h-m};
  else return{x:m,y:h-m-(d-top-right-bottom)};
}
function animCircuit(){drawCircuit();requestAnimationFrame(animCircuit);}
animCircuit();

// ===== SIM: PLANET GRAVITY =====
const gravC=document.getElementById('gravity-canvas'),gravX=gravC.getContext('2d');
let ballY=20,ballVY=0,gravAnim=null,planetG=9.8;
const planetColors={'9.8':'#4f9eff','3.7':'#ff6b35','1.6':'#ffd600','24.8':'#a855f7','8.87':'#ff4081'};
function dropBall(){
  if(gravAnim)cancelAnimationFrame(gravAnim);
  planetG=parseFloat(document.getElementById('planet-select').value);
  ballY=20;ballVY=0;
  const col=planetColors[String(planetG)]||'#4f9eff';
  function anim(){
    gravX.clearRect(0,0,gravC.width,gravC.height);
    gravX.fillStyle='#1a2236';gravX.fillRect(0,gravC.height-20,gravC.width,20);
    ballVY+=planetG*0.02;ballY+=ballVY;
    if(ballY>=gravC.height-32){ballY=gravC.height-32;ballVY*=-0.6;}
    gravX.beginPath();gravX.arc(gravC.width/2,ballY,12,0,Math.PI*2);
    gravX.fillStyle=col;gravX.shadowBlur=18;gravX.shadowColor=col;gravX.fill();gravX.shadowBlur=0;
    gravX.fillStyle='#8892b0';gravX.font='11px Outfit';gravX.textAlign='center';
    gravX.fillText(`g = ${planetG} m/s²`,gravC.width/2,gravC.height-4);
    gravX.textAlign='left';
    if(ballY<gravC.height-32||ballVY>-0.5)gravAnim=requestAnimationFrame(anim);
  }
  anim();
}
dropBall();

// ===== INIT =====
launchProjectile();
renderTopics();
renderFacts();
