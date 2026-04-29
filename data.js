// ===== TOPICS =====
const topics = [
  { id:"motion", icon:"🏃", title:"Motion & Forces", color:"topic-blue",
    desc:"Speed, velocity, acceleration, Newton's laws and momentum.",
    classes:["6","7","8"],
    concepts:[
      { title:"Speed & Velocity", text:"Speed is how fast an object moves. Velocity adds direction. 60 km/h is speed; 60 km/h heading North is velocity.", formula:"Speed = Distance ÷ Time" },
      { title:"Acceleration", text:"Rate of change of velocity. Press the gas pedal → you accelerate. Braking is negative acceleration.", formula:"a = (v − u) ÷ t" },
      { title:"Newton's 1st Law", text:"An object at rest stays at rest, in motion stays in motion — unless a force acts. This is inertia!", formula:"Net Force = 0 → No acceleration" },
      { title:"Newton's 2nd Law", text:"Force = mass × acceleration. Heavier objects need more force for the same acceleration.", formula:"F = m × a" },
      { title:"Newton's 3rd Law", text:"Every action has an equal & opposite reaction. Rockets work because of this!", formula:"F₁ = −F₂" },
    ]},
  { id:"gravity", icon:"🌍", title:"Gravity & Weight", color:"topic-purple",
    desc:"What keeps us on the ground, free fall, and cosmic gravity.",
    classes:["6","7","9"],
    concepts:[
      { title:"What is Gravity?", text:"Attractive force between all masses. Earth pulls everything at 9.8 m/s².", formula:"g = 9.8 m/s²" },
      { title:"Weight vs Mass", text:"Mass = amount of matter (constant). Weight = gravitational force (changes on Moon!).", formula:"W = m × g" },
      { title:"Free Fall", text:"Only gravity acts → free fall. All objects fall at the same rate regardless of mass.", formula:"h = ½ g t²" },
      { title:"Escape Velocity", text:"Minimum speed to escape Earth's gravity without further thrust: 11.2 km/s!", formula:"v = √(2gR)" },
    ]},
  { id:"light", icon:"💡", title:"Light & Optics", color:"topic-yellow",
    desc:"Reflection, refraction, rainbows and lenses.", classes:["6","7","8","10"],
    concepts:[
      { title:"Speed of Light", text:"Light travels at 299,792,458 m/s in vacuum. Sun → Earth takes ~8 minutes!", formula:"c = 3×10⁸ m/s" },
      { title:"Reflection", text:"Light bounces off surfaces. Angle of incidence = angle of reflection.", formula:"∠i = ∠r" },
      { title:"Refraction", text:"Light bends when changing medium (air → water). Straw looks bent in water!", formula:"n₁sinθ₁ = n₂sinθ₂" },
      { title:"Dispersion & Rainbows", text:"White light splits into VIBGYOR colours by a prism or raindrops.", formula:"Violet bends most, Red least" },
    ]},
  { id:"sound", icon:"🔊", title:"Sound & Waves", color:"topic-green",
    desc:"Waves, echoes, frequency and pitch.", classes:["6","8","9"],
    concepts:[
      { title:"What is Sound?", text:"Mechanical wave from vibrations. Needs a medium — silent in space!", formula:"Needs solid/liquid/gas" },
      { title:"Frequency & Pitch", text:"Frequency = vibrations per second. High freq → high pitch (whistle). Low freq → low pitch (drum).", formula:"Human range: 20 Hz – 20 kHz" },
      { title:"Speed of Sound", text:"~343 m/s in air. Much faster in solids. Lightning before thunder!", formula:"v ≈ 343 m/s (air, 20°C)" },
      { title:"Echo", text:"Reflected sound. Need 17 m+ from wall for distinct echo.", formula:"d = v × t ÷ 2" },
    ]},
  { id:"electricity", icon:"⚡", title:"Electricity & Magnetism", color:"topic-orange",
    desc:"Charges, circuits, Ohm's law and magnets.", classes:["8","9","10"],
    concepts:[
      { title:"Electric Charge", text:"Like charges repel, unlike attract. Electrons (−), Protons (+).", formula:"F = kq₁q₂/r²" },
      { title:"Current & Voltage", text:"Current = flow of charge (Amperes). Voltage = push that drives it (Volts).", formula:"I = Q ÷ t" },
      { title:"Ohm's Law", text:"V = I × R. Double voltage → double current at same resistance.", formula:"V = I × R" },
      { title:"Magnetism", text:"N & S poles. Like repel, unlike attract. Earth is a giant magnet!", formula:"F = qvB" },
    ]},
  { id:"heat", icon:"🌡️", title:"Heat & Temperature", color:"topic-pink",
    desc:"Heat transfer, temperature scales and thermal energy.", classes:["6","7","8","9"],
    concepts:[
      { title:"Temperature Scales", text:"Celsius (°C) everyday use. Kelvin (K) for science. Absolute zero = −273.15°C.", formula:"K = °C + 273.15" },
      { title:"Conduction", text:"Heat through solids. Metals conduct; wood/plastic insulate.", formula:"Q = kA(ΔT/d)t" },
      { title:"Convection", text:"Heat in liquids/gases. Hot rises, cool sinks → convection currents, wind.", formula:"Hot rises, cool sinks" },
      { title:"Radiation", text:"Heat without medium. Sun heats Earth through space vacuum. Dark absorbs more.", formula:"P = σAT⁴" },
    ]},
];

// ===== COMPETENCY QUESTIONS BY CLASS =====
const competencyQuestions = {
  "6": [
    { q:"Riya walks 3 km in 1 hour. What is her speed?", opts:["1 km/h","2 km/h","3 km/h","4 km/h"], ans:2, exp:"Speed = Distance ÷ Time = 3 ÷ 1 = 3 km/h", cls:"6" },
    { q:"A book lies on a table. Which force keeps it from falling?", opts:["Friction","Normal force","Gravity alone","Magnetic force"], ans:1, exp:"The table exerts a Normal force upward, balancing gravity.", cls:"6" },
    { q:"You push a toy car and it slows down. What causes this?", opts:["Gravity","Inertia","Friction","Speed"], ans:2, exp:"Friction between wheels and floor slows the car.", cls:"6" },
    { q:"Which has more mass — a 5 kg stone on Earth or the same stone on Moon?", opts:["Earth","Moon","Same everywhere","Depends on gravity"], ans:2, exp:"Mass doesn't change with location. Only weight changes!", cls:"6" },
    { q:"Sound cannot travel through:", opts:["Water","Air","Steel","Vacuum"], ans:3, exp:"Sound needs a medium. Vacuum has no particles to vibrate.", cls:"6" },
    { q:"When you shout into a large empty hall, you hear your echo. Why?", opts:["Absorption","Reflection of sound","Refraction","Diffraction"], ans:1, exp:"Echo is caused by reflection of sound from walls.", cls:"6" },
    { q:"The Sun's light reaches Earth in about:", opts:["8 seconds","8 minutes","8 hours","8 days"], ans:1, exp:"Light travels 150 million km at 3×10⁸ m/s in ~8 minutes.", cls:"6" },
    { q:"A metal spoon gets hot when left in hot soup. This is:", opts:["Convection","Radiation","Conduction","Evaporation"], ans:2, exp:"Heat flows through the metal spoon by conduction.", cls:"6" },
  ],
  "7": [
    { q:"A car travels 120 km in 2 hours. What is its average speed?", opts:["40 km/h","60 km/h","80 km/h","100 km/h"], ans:1, exp:"Speed = 120 ÷ 2 = 60 km/h", cls:"7" },
    { q:"Which of Newton's laws explains why seatbelts save lives?", opts:["1st","2nd","3rd","Law of Gravitation"], ans:0, exp:"1st Law: your body keeps moving forward (inertia) when car stops abruptly.", cls:"7" },
    { q:"If you double the force on an object, the acceleration:", opts:["Halves","Stays same","Doubles","Quadruples"], ans:2, exp:"F = ma → double F with same m → double a (Newton's 2nd Law).", cls:"7" },
    { q:"A straw appears bent in water. This is due to:", opts:["Reflection","Refraction","Dispersion","Diffraction"], ans:1, exp:"Light bends when it moves from water to air — refraction.", cls:"7" },
    { q:"On the Moon, your weight would be:", opts:["Same as Earth","6× more","About 1/6th of Earth","Zero"], ans:2, exp:"Moon's gravity is 1/6th of Earth's, so W = mg gives 1/6th weight.", cls:"7" },
    { q:"A whistle produces a higher pitch than a drum. This means the whistle has:", opts:["Lower frequency","Higher frequency","Same frequency","Lower amplitude"], ans:1, exp:"Higher pitch = higher frequency of vibration.", cls:"7" },
    { q:"Hot air balloons rise because hot air:", opts:["Is heavier","Is lighter (less dense)","Has more oxygen","Expands sideways"], ans:1, exp:"Hot air is less dense → rises (convection principle).", cls:"7" },
    { q:"Which material is the best conductor of heat?", opts:["Wood","Plastic","Copper","Glass"], ans:2, exp:"Metals like copper are excellent conductors due to free electrons.", cls:"7" },
  ],
  "8": [
    { q:"A ball is thrown at 20 m/s and decelerates at 4 m/s². Time to stop?", opts:["2 s","4 s","5 s","8 s"], ans:2, exp:"t = (v−u)/a = (0−20)/(−4) = 5 seconds", cls:"8" },
    { q:"A 10 kg object accelerates at 3 m/s². What force acts on it?", opts:["3 N","10 N","30 N","13 N"], ans:2, exp:"F = ma = 10 × 3 = 30 N (Newton's 2nd Law)", cls:"8" },
    { q:"Ohm's Law: V=12V, R=4Ω. What is the current?", opts:["3 A","48 A","8 A","0.3 A"], ans:0, exp:"I = V/R = 12/4 = 3 Amperes", cls:"8" },
    { q:"A circuit has I=2A, R=5Ω. What is the voltage?", opts:["2.5 V","7 V","10 V","25 V"], ans:2, exp:"V = IR = 2 × 5 = 10 Volts", cls:"8" },
    { q:"Light travels from glass to air. The refracted ray bends:", opts:["Toward normal","Away from normal","Parallel to normal","No bending"], ans:1, exp:"Going to less dense medium → bends away from normal.", cls:"8" },
    { q:"A sound wave has frequency 440 Hz. This note is:", opts:["Infrasound","Audible","Ultrasound","Silent"], ans:1, exp:"440 Hz is within human hearing range (20 Hz–20 kHz) — it's musical note A!", cls:"8" },
    { q:"Which of these uses a convex lens?", opts:["Magnifying glass","Rear-view mirror","Spectacles for myopia","Periscope"], ans:0, exp:"A magnifying glass uses a convex lens to form enlarged virtual images.", cls:"8" },
    { q:"In series circuit, if one bulb fuses:", opts:["Others stay on","All go off","Brightness increases","Current doubles"], ans:1, exp:"Series circuit: single path, so all bulbs go off if one breaks.", cls:"8" },
  ],
  "9": [
    { q:"An object falls from rest. Using h=½gt², how far in 3 s? (g=10)", opts:["15 m","30 m","45 m","90 m"], ans:2, exp:"h = ½ × 10 × 9 = 45 m", cls:"9" },
    { q:"Momentum = mass × velocity. A 2 kg ball at 5 m/s has momentum:", opts:["2.5 kg·m/s","7 kg·m/s","10 kg·m/s","0.4 kg·m/s"], ans:2, exp:"p = mv = 2 × 5 = 10 kg·m/s", cls:"9" },
    { q:"Work done = Force × Displacement. 50 N over 4 m = ?", opts:["12.5 J","54 J","200 J","46 J"], ans:2, exp:"W = F × d = 50 × 4 = 200 Joules", cls:"9" },
    { q:"Power = Work / Time. 600 J in 30 s = ?", opts:["18000 W","20 W","630 W","570 W"], ans:1, exp:"P = W/t = 600/30 = 20 Watts", cls:"9" },
    { q:"Total internal reflection occurs when light hits the boundary at:", opts:["Any angle","Angle less than critical","Angle greater than critical","Normal incidence"], ans:2, exp:"TIR happens only when angle of incidence > critical angle, going to less dense medium.", cls:"9" },
    { q:"Archimedes' Principle: buoyant force equals:", opts:["Weight of object","Weight of fluid displaced","Volume of object","Mass of fluid"], ans:1, exp:"Buoyant force = weight of fluid displaced by the submerged object.", cls:"9" },
    { q:"A wave has speed 340 m/s and frequency 170 Hz. Its wavelength is:", opts:["0.5 m","2 m","57,800 m","170 m"], ans:1, exp:"λ = v/f = 340/170 = 2 metres", cls:"9" },
    { q:"Kinetic energy = ½mv². A 4 kg object at 6 m/s has KE:", opts:["12 J","24 J","72 J","144 J"], ans:2, exp:"KE = ½ × 4 × 36 = 72 Joules", cls:"9" },
  ],
  "10": [
    { q:"Gravitational PE = mgh. 5 kg object at 10 m height (g=10) has PE:", opts:["50 J","500 J","15 J","150 J"], ans:1, exp:"PE = 5 × 10 × 10 = 500 Joules", cls:"10" },
    { q:"In a transformer, V₁/V₂ = N₁/N₂. If N₁=100, N₂=500, V₁=20V, V₂=?", opts:["4 V","100 V","500 V","20 V"], ans:1, exp:"V₂ = V₁ × N₂/N₁ = 20 × 5 = 100 V (step-up transformer)", cls:"10" },
    { q:"Resistance R = ρL/A. Doubling length of a wire:", opts:["Halves R","Doubles R","No change","Quadruples R"], ans:1, exp:"R ∝ L, so doubling L doubles resistance.", cls:"10" },
    { q:"Electric power P = V²/R. At 10V across 5Ω, power is:", opts:["2 W","50 W","20 W","0.5 W"], ans:2, exp:"P = V²/R = 100/5 = 20 Watts", cls:"10" },
    { q:"Snell's Law: n₁=1, θ₁=30°, n₂=1.5. sinθ₂ = ?", opts:["0.75","0.33","0.50","1.5"], ans:1, exp:"sinθ₂ = (n₁/n₂)×sinθ₁ = (1/1.5)×0.5 = 0.33", cls:"10" },
    { q:"Which phenomenon proves light is a transverse wave?", opts:["Reflection","Refraction","Polarisation","Diffraction"], ans:2, exp:"Only transverse waves can be polarised — proving light is transverse.", cls:"10" },
    { q:"An object's weight on Earth is 98 N. Its mass is:", opts:["9.8 kg","98 kg","10 kg","980 kg"], ans:2, exp:"m = W/g = 98/9.8 = 10 kg", cls:"10" },
    { q:"Fleming's Left Hand Rule relates to:", opts:["Electric generators","Force on current-carrying conductor in B field","Light refraction","Transformer action"], ans:1, exp:"Fleming's LHR: thumb=motion, index=B field, middle=current direction for motors.", cls:"10" },
  ],
  "all": [] // populated at runtime
};

// Merge all for "all" mode
competencyQuestions["all"] = Object.values(competencyQuestions)
  .filter(v => Array.isArray(v))
  .flat();

// ===== FUN FACTS =====
const funFacts = [
  { emoji:"🌞", num:"8 min", text:"Sunlight takes 8 min 20 s to travel 150 million km to Earth!" },
  { emoji:"🔊", num:"0", text:"Sound cannot travel in space. Explosions would be completely silent!" },
  { emoji:"⚡", num:"30,000°C", text:"A lightning bolt is 5× hotter than the surface of the Sun!" },
  { emoji:"🌍", num:"11.2 km/s", text:"Escape Earth's gravity at 11.2 km/s — that's ~40,000 km/h!" },
  { emoji:"🧲", num:"N & S", text:"Cut a magnet in half and you get TWO complete magnets — never a single pole!" },
  { emoji:"💡", num:"3×10⁸ m/s", text:"Nothing travels faster than light. You'd circle Earth 7.5 times per second!" },
  { emoji:"🌊", num:"5000 m/s", text:"Sound through steel is ~15× faster than through air!" },
  { emoji:"🧊", num:"−273°C", text:"Absolute zero: the coldest possible temperature — atoms stop moving!" },
];
