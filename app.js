// ===== TOPICS DATA =====
const topics = [
  {
    id:"motion", icon:"🏃", title:"Motion & Forces", color:"topic-blue",
    desc:"Understand speed, velocity, acceleration, Newton's laws and momentum.",
    classes:["6","7","8"],
    concepts:[
      { title:"Speed & Velocity", text:"Speed is how fast an object moves. Velocity also includes direction. A car at 60 km/h is speed; a car at 60 km/h heading North is velocity.", formula:"Speed = Distance ÷ Time" },
      { title:"Acceleration", text:"Acceleration is the rate of change of velocity. When you press the gas pedal, you accelerate. Braking is negative acceleration (deceleration).", formula:"a = (v - u) ÷ t" },
      { title:"Newton's First Law", text:"An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force. This is called inertia!", formula:"Net Force = 0 → No acceleration" },
      { title:"Newton's Second Law", text:"Force equals mass times acceleration. A heavier object needs more force to move at the same acceleration.", formula:"F = m × a" },
      { title:"Newton's Third Law", text:"For every action, there is an equal and opposite reaction. A rocket pushes gas downward; the gas pushes the rocket upward!", formula:"F₁ = -F₂" },
    ]
  },
  {
    id:"gravity", icon:"🌍", title:"Gravity & Weight", color:"topic-purple",
    desc:"Explore what keeps us on the ground, free fall, and how gravity shapes the universe.",
    classes:["6","7","9"],
    concepts:[
      { title:"What is Gravity?", text:"Gravity is an attractive force between all objects with mass. Earth's gravity pulls everything toward its centre at 9.8 m/s².", formula:"g = 9.8 m/s²" },
      { title:"Weight vs Mass", text:"Mass is the amount of matter in an object (constant everywhere). Weight is the gravitational force on that mass — it changes on the Moon!", formula:"Weight (W) = m × g" },
      { title:"Free Fall", text:"When only gravity acts on an object, it is in free fall. All objects fall at the same rate regardless of mass (ignoring air resistance).", formula:"h = ½ g t²" },
      { title:"Escape Velocity", text:"The minimum speed needed for an object to escape Earth's gravitational pull without further propulsion is about 11.2 km/s!", formula:"v = √(2gR)" },
    ]
  },
  {
    id:"light", icon:"💡", title:"Light & Optics", color:"topic-yellow",
    desc:"From reflection to refraction, rainbows to lenses — light is everywhere!",
    classes:["6","7","8","10"],
    concepts:[
      { title:"Speed of Light", text:"Light travels at 299,792,458 m/s in vacuum — the fastest speed possible. It takes about 8 minutes for light to travel from the Sun to Earth!", formula:"c = 3 × 10⁸ m/s" },
      { title:"Reflection", text:"When light bounces off a surface, it reflects. The angle of incidence always equals the angle of reflection — that's the Law of Reflection.", formula:"∠i = ∠r" },
      { title:"Refraction", text:"Light bends when it moves from one medium to another (like air to water). This is why a straw looks bent in a glass of water!", formula:"n₁sinθ₁ = n₂sinθ₂" },
      { title:"Dispersion & Rainbows", text:"White light is made of all colours. A prism (or raindrops) separates them by bending each colour differently, creating a rainbow: VIBGYOR.", formula:"v < i < b < g < y < o < r (bending)" },
    ]
  },
  {
    id:"sound", icon:"🔊", title:"Sound & Waves", color:"topic-green",
    desc:"Sound waves, echoes, frequency, amplitude — discover how we hear the world!",
    classes:["6","8","9"],
    concepts:[
      { title:"What is Sound?", text:"Sound is a mechanical wave caused by vibrations that travel through a medium (solid, liquid, or gas). Sound cannot travel in vacuum — space is silent!", formula:"Sound needs a medium" },
      { title:"Frequency & Pitch", text:"Frequency is the number of vibrations per second (Hz). High frequency = high pitch (whistle). Low frequency = low pitch (drum).", formula:"Humans hear: 20 Hz – 20,000 Hz" },
      { title:"Speed of Sound", text:"Sound travels at about 343 m/s in air at room temperature, but much faster in solids. Thunder is slow — lightning arrives first because it's light!", formula:"v_sound ≈ 343 m/s (in air)" },
      { title:"Echo & Reverberation", text:"An echo is a reflected sound heard after the original. You need to be at least 17 m from a wall to hear a distinct echo.", formula:"d = v × t ÷ 2" },
    ]
  },
  {
    id:"electricity", icon:"⚡", title:"Electricity & Magnetism", color:"topic-orange",
    desc:"Charges, circuits, currents, magnets — power the world with physics!",
    classes:["8","9","10"],
    concepts:[
      { title:"Electric Charge", text:"All matter has electric charge. Like charges repel, unlike charges attract. Electrons carry negative charge; protons carry positive charge.", formula:"F = kq₁q₂/r²" },
      { title:"Current & Voltage", text:"Current is the flow of electric charges (measured in Amperes). Voltage is the 'push' that drives current (measured in Volts).", formula:"I = Q ÷ t" },
      { title:"Ohm's Law", text:"Voltage equals current times resistance. If you double the voltage, double the current flows (at constant resistance).", formula:"V = I × R" },
      { title:"Magnetism", text:"Magnets have North and South poles. Like poles repel, unlike attract. Earth itself is a giant magnet — that's how compasses work!", formula:"F = qvB" },
    ]
  },
  {
    id:"heat", icon:"🌡️", title:"Heat & Temperature", color:"topic-pink",
    desc:"From thermometers to heat transfer — understand energy in motion!",
    classes:["6","7","8","9"],
    concepts:[
      { title:"Temperature Scales", text:"Temperature measures how hot or cold something is. Celsius (°C) is common; Kelvin (K) is used in science. Absolute zero is -273.15°C!", formula:"K = °C + 273.15" },
      { title:"Heat Transfer: Conduction", text:"Heat flows through solids by conduction. Metals are good conductors; wood and plastic are insulators. Pot handles are made of plastic for safety!", formula:"Q = kA(ΔT/d)t" },
      { title:"Heat Transfer: Convection", text:"Convection transfers heat in liquids and gases. Hot air rises (it's less dense), cool air sinks — creating convection currents like wind!", formula:"Hot rises, cool sinks" },
      { title:"Radiation", text:"Radiation transfers heat without a medium. The Sun heats Earth through radiation across the vacuum of space. Dark surfaces absorb more radiation.", formula:"P = σAT⁴" },
    ]
  }
];

// ===== QUIZ DATA =====
const quizQuestions = [
  { q:"What is the SI unit of Force?", opts:["Joule","Newton","Watt","Pascal"], ans:1, exp:"Force is measured in Newtons (N), named after Sir Isaac Newton." },
  { q:"Which law states: For every action there is an equal and opposite reaction?", opts:["Newton's 1st Law","Newton's 2nd Law","Newton's 3rd Law","Law of Gravity"], ans:2, exp:"Newton's Third Law — rockets work because of this!" },
  { q:"What is the speed of light in vacuum?", opts:["3×10⁶ m/s","3×10⁸ m/s","3×10¹⁰ m/s","3×10⁴ m/s"], ans:1, exp:"Light travels at approximately 3×10⁸ m/s (300,000 km/s)!" },
  { q:"Sound travels fastest in which medium?", opts:["Air","Water","Vacuum","Steel"], ans:3, exp:"Sound travels fastest in solids like steel (~5000 m/s) because particles are closely packed." },
  { q:"What is the formula for Ohm's Law?", opts:["P=IV","V=IR","F=ma","E=mc²"], ans:1, exp:"Ohm's Law: Voltage = Current × Resistance (V = IR)" },
  { q:"What is the value of acceleration due to gravity on Earth?", opts:["9.8 m/s²","6.7 m/s²","11.2 m/s²","1.6 m/s²"], ans:0, exp:"Earth's gravitational acceleration (g) = 9.8 m/s² (approximately 10 m/s² for easy calculation)." },
  { q:"Which colour of light has the highest frequency?", opts:["Red","Green","Blue","Violet"], ans:3, exp:"Violet light has the highest frequency (and shortest wavelength) in visible light." },
  { q:"The bending of light when it passes from one medium to another is called?", opts:["Reflection","Refraction","Diffraction","Dispersion"], ans:1, exp:"Refraction is the bending of light as it changes speed when moving between different media." },
  { q:"What is the range of human hearing?", opts:["20 Hz – 20 kHz","2 Hz – 2 kHz","200 Hz – 200 kHz","0.2 Hz – 0.2 kHz"], ans:0, exp:"Humans can hear sounds between 20 Hz and 20,000 Hz (20 kHz). Sounds above this are ultrasonic!" },
  { q:"Which of these is NOT a method of heat transfer?", opts:["Conduction","Convection","Radiation","Condensation"], ans:3, exp:"The three methods of heat transfer are Conduction, Convection, and Radiation. Condensation is a change of state." },
];

// ===== FUN FACTS =====
const funFacts = [
  { emoji:"🌞", num:"8 min", text:"It takes sunlight about 8 minutes and 20 seconds to travel 150 million km from the Sun to Earth!" },
  { emoji:"🔊", num:"0", text:"Sound cannot travel in space. Explosions in space would be completely silent!" },
  { emoji:"⚡", num:"30,000°C", text:"A lightning bolt is 5× hotter than the surface of the Sun!" },
  { emoji:"🌍", num:"11.2 km/s", text:"You need to travel at 11.2 km/s to escape Earth's gravity — that's about 40,000 km/h!" },
  { emoji:"🧲", num:"N & S", text:"You can never have a magnet with only one pole. Cut it in half and you get two complete magnets!" },
  { emoji:"🏃", num:"299,792 km/s", text:"Nothing can travel faster than light. At light speed, you'd circle Earth 7.5 times in one second!" },
  { emoji:"🌊", num:"343 m/s", text:"Sound travels through steel about 15× faster than through air!" },
  { emoji:"🧊", num:"-273.15°C", text:"Absolute zero (-273.15°C) is the coldest possible temperature — atoms completely stop moving!" },
];

// ===== BACKGROUND PARTICLES =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
      color: ['#4f9eff','#a855f7','#00e5ff','#ff6b35'][Math.floor(Math.random()*4)]
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  });
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
resizeCanvas(); initParticles(); animateParticles();

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior:'smooth' });
}

// ===== RENDER TOPICS =====
function renderTopics() {
  const grid = document.getElementById('topics-grid');
  grid.innerHTML = topics.map(t => `
    <div class="topic-card ${t.color}" onclick="openTopic('${t.id}')" id="card-${t.id}">
      <span class="topic-icon">${t.icon}</span>
      <div class="topic-title">${t.title}</div>
      <div class="topic-desc">${t.desc}</div>
      <div class="topic-classes">
        ${t.classes.map(c => `<span class="class-badge">Class ${c}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// ===== TOPIC MODAL =====
function openTopic(id) {
  const t = topics.find(x => x.id === id);
  if (!t) return;
  const modal = document.getElementById('topic-modal');
  document.getElementById('modal-content').innerHTML = `
    <div class="modal-icon">${t.icon}</div>
    <div class="modal-title">${t.title}</div>
    <div class="modal-subtitle">${t.desc}</div>
    <div class="modal-concepts">
      ${t.concepts.map(c => `
        <div class="modal-concept">
          <h4>${c.title}</h4>
          <p>${c.text}</p>
          ${c.formula ? `<span class="formula">📐 ${c.formula}</span>` : ''}
        </div>
      `).join('')}
    </div>
  `;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Also update explorer
  updateExplorer(t);
}

function closeModal(e) {
  if (e.target === document.getElementById('topic-modal')) closeModalDirect();
}
function closeModalDirect() {
  document.getElementById('topic-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function updateExplorer(t) {
  document.getElementById('explorer-content').innerHTML = `
    <div class="concepts-list">
      ${t.concepts.map((c,i) => `
        <div class="concept-card" style="animation-delay:${i*0.07}s">
          <h4>${t.icon} ${c.title}</h4>
          <p>${c.text}</p>
          ${c.formula ? `<div class="formula">📐 ${c.formula}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

// ===== RENDER FUN FACTS =====
function renderFacts() {
  document.getElementById('facts-grid').innerHTML = funFacts.map(f => `
    <div class="fact-card">
      <div class="fact-emoji">${f.emoji}</div>
      <div class="fact-num">${f.num}</div>
      <div class="fact-text">${f.text}</div>
    </div>
  `).join('');
}

// ===== QUIZ =====
let qIndex = 0, score = 0, answered = false;
let shuffled = [];

function startQuiz() {
  shuffled = [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
  qIndex = 0; score = 0;
  document.getElementById('quiz-start').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-box').style.display = 'block';
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = shuffled[qIndex];
  document.getElementById('quiz-progress').textContent = `Question ${qIndex+1} / ${shuffled.length}`;
  document.getElementById('quiz-score-live').textContent = `Score: ${score}`;
  document.getElementById('quiz-bar').style.width = `${(qIndex/shuffled.length)*100}%`;
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-feedback').className = 'quiz-feedback';
  document.getElementById('quiz-next-btn').style.display = 'none';
  document.getElementById('quiz-options').innerHTML = q.opts.map((o,i) => `
    <button class="quiz-option" onclick="selectAnswer(${i})" id="opt-${i}">${o}</button>
  `).join('');
}

function selectAnswer(i) {
  if (answered) return;
  answered = true;
  const q = shuffled[qIndex];
  const fb = document.getElementById('quiz-feedback');
  document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
  document.getElementById(`opt-${q.ans}`).classList.add('correct');
  if (i === q.ans) {
    score++;
    fb.textContent = `✅ Correct! ${q.exp}`;
    fb.className = 'quiz-feedback correct';
  } else {
    document.getElementById(`opt-${i}`).classList.add('wrong');
    fb.textContent = `❌ Not quite! ${q.exp}`;
    fb.className = 'quiz-feedback wrong';
  }
  document.getElementById('quiz-score-live').textContent = `Score: ${score}`;
  document.getElementById('quiz-next-btn').style.display = 'block';
}

function nextQuestion() {
  qIndex++;
  if (qIndex >= shuffled.length) {
    showResult();
  } else {
    showQuestion();
  }
}

function showResult() {
  document.getElementById('quiz-box').style.display = 'none';
  const pct = Math.round((score/shuffled.length)*100);
  let emoji = '😊', msg = 'Good effort! Keep exploring PhysicsVerse!';
  if (pct >= 90) { emoji = '🏆'; msg = 'Outstanding! You\'re a Physics genius!'; }
  else if (pct >= 70) { emoji = '🌟'; msg = 'Great job! You have a solid understanding!'; }
  else if (pct >= 50) { emoji = '👍'; msg = 'Not bad! A bit more study and you\'ll ace it!'; }
  const res = document.getElementById('quiz-result');
  res.style.display = 'block';
  res.innerHTML = `
    <div class="result-emoji">${emoji}</div>
    <div class="result-score">${score}/${shuffled.length}</div>
    <div class="result-label">${pct}% Score</div>
    <div class="result-msg">${msg}</div>
    <button class="btn-primary" onclick="startQuiz()" style="margin-right:12px">🔄 Try Again</button>
    <button class="btn-secondary" onclick="scrollToSection('topics')">📚 Keep Learning</button>
  `;
}

// ===== PROJECTILE SIM =====
let projAnim = null;
const pCanvas = document.getElementById('projectile-canvas');
const pCtx = pCanvas.getContext('2d');

document.getElementById('angle-slider').addEventListener('input', e => {
  document.getElementById('angle-val').textContent = e.target.value;
});
document.getElementById('speed-slider').addEventListener('input', e => {
  document.getElementById('speed-val').textContent = e.target.value;
});

function launchProjectile() {
  if (projAnim) cancelAnimationFrame(projAnim);
  const angle = parseInt(document.getElementById('angle-slider').value) * Math.PI / 180;
  const speed = parseInt(document.getElementById('speed-slider').value) * 0.8;
  const g = 0.25;
  let vx = speed * Math.cos(angle);
  let vy = -speed * Math.sin(angle);
  let x = 20, y = pCanvas.height - 20;
  const trail = [];

  function animate() {
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    // Ground
    pCtx.strokeStyle = '#4f9eff44';
    pCtx.lineWidth = 1;
    pCtx.beginPath();
    pCtx.moveTo(0, pCanvas.height - 20);
    pCtx.lineTo(pCanvas.width, pCanvas.height - 20);
    pCtx.stroke();
    // Trail
    trail.forEach((pt, i) => {
      pCtx.beginPath();
      pCtx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
      pCtx.fillStyle = `rgba(79,158,255,${i/trail.length * 0.6})`;
      pCtx.fill();
    });
    // Ball
    pCtx.beginPath();
    pCtx.arc(x, y, 7, 0, Math.PI * 2);
    pCtx.fillStyle = '#4f9eff';
    pCtx.shadowBlur = 14;
    pCtx.shadowColor = '#4f9eff';
    pCtx.fill();
    pCtx.shadowBlur = 0;

    trail.push({ x, y });
    if (trail.length > 60) trail.shift();
    vy += g;
    x += vx * 0.3;
    y += vy * 0.3;
    if (y < pCanvas.height - 20 || vy < 0) {
      projAnim = requestAnimationFrame(animate);
    }
  }
  animate();
}

// ===== WAVE SIM =====
const wCanvas = document.getElementById('wave-canvas');
const wCtx = wCanvas.getContext('2d');
let waveT = 0;

document.getElementById('freq-slider').addEventListener('input', e => {
  document.getElementById('freq-val').textContent = e.target.value;
});
document.getElementById('amp-slider').addEventListener('input', e => {
  document.getElementById('amp-val').textContent = e.target.value;
});

function animateWave() {
  const freq = parseFloat(document.getElementById('freq-slider').value);
  const amp = parseFloat(document.getElementById('amp-slider').value);
  wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);
  const cy = wCanvas.height / 2;
  // Axis
  wCtx.strokeStyle = '#4f9eff22';
  wCtx.lineWidth = 1;
  wCtx.beginPath();
  wCtx.moveTo(0, cy);
  wCtx.lineTo(wCanvas.width, cy);
  wCtx.stroke();
  // Wave
  wCtx.beginPath();
  wCtx.strokeStyle = '#00e5ff';
  wCtx.lineWidth = 2.5;
  wCtx.shadowBlur = 10;
  wCtx.shadowColor = '#00e5ff';
  for (let x = 0; x < wCanvas.width; x++) {
    const y = cy + amp * Math.sin((x / wCanvas.width) * Math.PI * 2 * freq + waveT);
    x === 0 ? wCtx.moveTo(x, y) : wCtx.lineTo(x, y);
  }
  wCtx.stroke();
  wCtx.shadowBlur = 0;
  waveT += 0.06;
  requestAnimationFrame(animateWave);
}
animateWave();

// ===== REFRACTION SIM =====
const rCanvas = document.getElementById('refraction-canvas');
const rCtx = rCanvas.getContext('2d');

document.getElementById('inc-slider').addEventListener('input', e => {
  document.getElementById('inc-val').textContent = e.target.value;
  drawRefraction();
});

function drawRefraction() {
  const incDeg = parseFloat(document.getElementById('inc-slider').value);
  const n2 = parseFloat(document.getElementById('medium-select').value);
  const inc = incDeg * Math.PI / 180;
  const n1 = 1.0;
  const sinR = (n1 / n2) * Math.sin(inc);
  const ref = sinR <= 1 ? Math.asin(sinR) : null;
  const cx = rCanvas.width / 2;
  const cy = rCanvas.height / 2;

  rCtx.clearRect(0, 0, rCanvas.width, rCanvas.height);
  // Interface
  rCtx.strokeStyle = '#4f9eff33';
  rCtx.lineWidth = 1;
  rCtx.setLineDash([6, 4]);
  rCtx.beginPath();
  rCtx.moveTo(0, cy);
  rCtx.lineTo(rCanvas.width, cy);
  rCtx.stroke();
  rCtx.setLineDash([]);
  // Labels
  rCtx.fillStyle = '#4f9eff66';
  rCtx.font = '11px Outfit';
  rCtx.fillText('Air (n=1.00)', 8, cy - 8);
  rCtx.fillText(`Medium (n=${n2})`, 8, cy + 18);
  // Normal
  rCtx.strokeStyle = '#ffffff22';
  rCtx.setLineDash([4, 4]);
  rCtx.beginPath();
  rCtx.moveTo(cx, 10);
  rCtx.lineTo(cx, rCanvas.height - 10);
  rCtx.stroke();
  rCtx.setLineDash([]);
  // Incident ray
  const len = 90;
  const ix = cx - Math.sin(inc) * len;
  const iy = cy - Math.cos(inc) * len;
  rCtx.strokeStyle = '#ffd600';
  rCtx.lineWidth = 2.5;
  rCtx.shadowBlur = 10;
  rCtx.shadowColor = '#ffd600';
  rCtx.beginPath();
  rCtx.moveTo(ix, iy);
  rCtx.lineTo(cx, cy);
  rCtx.stroke();
  // Refracted ray
  if (ref !== null) {
    const rx = cx + Math.sin(ref) * len;
    const ry = cy + Math.cos(ref) * len;
    rCtx.strokeStyle = '#00e5ff';
    rCtx.shadowColor = '#00e5ff';
    rCtx.beginPath();
    rCtx.moveTo(cx, cy);
    rCtx.lineTo(rx, ry);
    rCtx.stroke();
  } else {
    rCtx.strokeStyle = '#ff4081';
    rCtx.shadowColor = '#ff4081';
    rCtx.beginPath();
    rCtx.moveTo(cx, cy);
    rCtx.lineTo(cx - Math.sin(inc) * len * 0.8, cy - Math.cos(inc) * len * 0.8);
    rCtx.stroke();
    rCtx.shadowBlur = 0;
    rCtx.fillStyle = '#ff4081';
    rCtx.font = '12px Outfit';
    rCtx.fillText('Total Internal Reflection!', cx + 10, cy + 30);
  }
  rCtx.shadowBlur = 0;
}
drawRefraction();
launchProjectile();

// ===== INIT =====
renderTopics();
renderFacts();
