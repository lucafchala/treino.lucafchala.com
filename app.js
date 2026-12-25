// O programa de treino (PROGRAM) e tudo o que a página faz. Fora do HTML porque a
// CSP (_headers) só deixa rodar script de arquivo.
const PROGRAM = {
  days: [
    {
      id: "upper_strength",
      label: "Upper (Strength Focus)",
      exercises: [
        { name: "45° Incline Barbell Press", sets: "2 working", reps: "6–8", rest: "3–5 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "1 second pause at the bottom of each rep while maintaining tension on the pecs.", canonical: "45° Incline Barbell Press", alts: ["45° Incline DB Press", "45° Incline Machine Press"] },
        { name: "Cable Crossover Ladder", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Do one set low cable, one mid, one high. If only 1–2 sets, pick your preferred positions.", canonical: "Cable Crossover Ladder", alts: ["Pec Deck", "Bottom-Half DB Flye"] },
        { name: "Wide-Grip Pull-Up", sets: "2 working", reps: "8–10", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "1.5× shoulder width overhand grip. Slow 2–3 second negative. Feel your lats pulling apart on the way down.", canonical: "Wide-Grip Pull-Up", alts: ["Wide-Grip Lat Pulldown", "Dual-Handle Lat Pulldown"] },
        { name: "High-Cable Lateral Raise", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Focus on squeezing your lateral delt to move the weight.", canonical: "High-Cable Lateral Raise", alts: ["High-Cable Cuffed Lateral Raise", "Lean-In DB Lateral Raise"] },
        { name: "Pendlay Deficit Row", sets: "2 working", reps: "6–8", rest: "2–3 min", technique: "Failure + LLPs/Extend set (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Stand on a bumper plate. Focus on getting a big stretch and touch your stomach/chest on each rep!", canonical: "Pendlay Deficit Row", alts: ["Smith Machine Row", "Single-Arm DB Row"] },
        { name: "Overhead Cable Triceps Extension (Bar)", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Optionally pause for 0.5–1 second in the stretched aspect of each rep.", canonical: "Overhead Cable Triceps Extension (Bar)", alts: ["Overhead Cable Triceps Extension (Rope)", "DB Skull Crusher"] },
        { name: "Bayesian Cable Curl", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "If left-right imbalance: start with weaker arm, then match reps with the stronger. Otherwise do both arms simultaneously.", canonical: "Bayesian Cable Curl", alts: ["Seated Super-Bayesian High Cable Curl", "Incline DB Stretch Curl"] }
      ]
    },
    {
      id: "lower_strength",
      label: "Lower (Strength Focus)",
      exercises: [
        { name: "Lying Leg Curl", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure + LLPs (W5)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Set the machine so you get the biggest stretch possible at the bottom. Prevent your butt from popping up as you curl.", canonical: "Lying Leg Curl", alts: ["Seated Leg Curl", "Nordic Ham Curl"] },
        { name: "Smith Machine Squat", sets: "2 working", reps: "6–8", rest: "3–5 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Feet ~3–6 inches forward from normal squat stance. Lean back into bar for more upright torso and quad tension. If heels raise → feet more forward. If back rounds → feet back.", canonical: "Smith Machine Squat", alts: ["DB Bulgarian Split Squat", "High-Bar Back Squat"] },
        { name: "Barbell RDL", sets: "2 working", reps: "6–8", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Stop about 75% of the way to full lockout — stay in the bottom 3/4 of ROM to keep hamstring tension.", canonical: "Barbell RDL", alts: ["DB RDL", "Snatch-Grip RDL"] },
        { name: "Leg Extension", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Seat back as far as comfortable. Grab handles hard to pull butt into seat. 2–3 second negative. Feel quads pulling apart on the negative.", canonical: "Leg Extension", alts: ["Reverse Nordic", "Sissy Squat"] },
        { name: "Standing Calf Raise", sets: "2 working", reps: "6–8", rest: "1–2 min", technique: "Static Stretch 30s (W5)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "1–2 second pause at the bottom. Roll your ankle back and forth on the balls of your feet rather than just going up onto toes.", canonical: "Standing Calf Raise", alts: ["Seated Calf Raise", "Leg Press Calf Press"] },
        { name: "Cable Crunch", sets: "2 working", reps: "8–10", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Round your lower back as you crunch. Maintain a mind-muscle connection with your 6-pack.", canonical: "Cable Crunch", alts: ["Decline Weighted Crunch", "Machine Crunch"] }
      ]
    },
    {
      id: "pull_hypertrophy",
      label: "Pull (Hypertrophy Focus)",
      exercises: [
        { name: "Neutral-Grip Lat Pulldown", sets: "2 working", reps: "8–10", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Pull the handle more out in front of you — like a cross between a pullover and a pulldown. Focus on feeling your lats more than the weight.", canonical: "Neutral-Grip Lat Pulldown", alts: ["Neutral-Grip Pull-Up", "Dual-Handle Lat Pulldown"] },
        { name: "Chest-Supported Machine Row", sets: "2 working (W1–4) / 3 working (W5+)", reps: "8–10", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Flare elbows at roughly 45° and squeeze your shoulder blades together hard at the top of each rep.", canonical: "Chest-Supported Machine Row", alts: ["Chest-Supported T-Bar Row", "Incline Chest-Supported DB Row"] },
        { name: "Neutral-Grip Seated Cable Row", sets: "2 working", reps: "10–12", rest: "2–3 min", technique: "Failure + LLPs (W5)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Focus on squeezing your shoulder blades together, driving your elbows down and back.", canonical: "Neutral-Grip Seated Cable Row", alts: ["Helms Row", "Meadows Row"] },
        { name: "1-Arm 45° Cable Rear Delt Flye", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Myo-reps (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Pause 1–2 seconds in the squeeze of each rep. Contract the rear delts hard!", canonical: "1-Arm 45° Cable Rear Delt Flye", alts: ["Rope Face Pull", "Reverse Pec Deck"] },
        { name: "Machine Shrug", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Brief pause at the top. Think about pulling your shoulders up to your ears!", canonical: "Machine Shrug", alts: ["Cable Paused Shrug-In", "DB Shrug"] },
        { name: "EZ-Bar Cable Curl", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Cable at the lowest position. Constant tension on the biceps. Slow, controlled reps!", canonical: "EZ-Bar Cable Curl", alts: ["EZ-Bar Curl", "DB Curl"] },
        { name: "Machine Preacher Curl", sets: "1 working", reps: "12–15", rest: "1–2 min", technique: "Myo-reps (W2+)", rpe: "N/A early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Smooth, controlled reps. Mind-muscle connection with the biceps.", canonical: "Machine Preacher Curl", alts: ["EZ-Bar Preacher Curl", "DB Preacher Curl"] }
      ]
    },
    {
      id: "push_hypertrophy",
      label: "Push (Hypertrophy Focus)",
      exercises: [
        { name: "Barbell Bench Press", sets: "2 working", reps: "8–10", rest: "3–5 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Set up a comfortable arch, quick pause on the chest and explode up on each rep.", canonical: "Barbell Bench Press", alts: ["Machine Chest Press", "DB Bench Press"] },
        { name: "Machine Shoulder Press", sets: "2 working", reps: "8–10", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Elbows break at least 90°. Mind-muscle connection with your delts. Smooth, controlled reps.", canonical: "Machine Shoulder Press", alts: ["Cable Shoulder Press", "Seated DB Shoulder Press"] },
        { name: "Bottom-Half DB Flye", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "All reps in the bottom half of ROM only. Focus on feeling a deep stretch in your pecs at the bottom.", canonical: "Bottom-Half DB Flye", alts: ["Bottom-Half Seated Cable Flye", "Low-to-High Cable Crossover"] },
        { name: "High-Cable Lateral Raise", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Myo-reps (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Focus on squeezing your lateral delt to move the weight.", canonical: "High-Cable Lateral Raise", alts: ["High-Cable Cuffed Lateral Raise", "Lean-In DB Lateral Raise"] },
        { name: "Overhead Cable Triceps Extension (Bar)", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Optionally pause for 0.5–1 second in the stretched aspect of each rep.", canonical: "Overhead Cable Triceps Extension (Bar)", alts: ["Overhead Cable Triceps Extension (Rope)", "DB Skull Crusher"] },
        { name: "Cable Triceps Kickback", sets: "1 working", reps: "12–15", rest: "1–2 min", technique: "Myo-reps (W2+)", rpe: "N/A early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Upright or bent over — whichever feels comfortable. Key: shoulder positioned back behind torso at the full squeeze.", canonical: "Cable Triceps Kickback", alts: ["DB Triceps Kickback", "Bench Dip"] },
        { name: "Roman Chair Leg Raise", sets: "2 working", reps: "10–20", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Allow your lower back to round as you curl your legs up. 10–20 is intentionally wide — just go until you hit listed RPE with controlled form.", canonical: "Roman Chair Leg Raise", alts: ["Hanging Leg Raise", "Modified Candlestick"] }
      ]
    },
    {
      id: "legs_hypertrophy",
      label: "Legs (Hypertrophy Focus)",
      exercises: [
        { name: "Leg Press", sets: "2 working", reps: "8–10", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Feet lower on the platform for more quad focus. Deep as you can without excessive back rounding. Control the negative, slight pause at the bottom.", canonical: "Leg Press", alts: ["Smith Machine Static Lunge", "DB Walking Lunge"] },
        { name: "Seated Leg Curl", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Lean forward over the machine to get a maximum stretch in your hamstrings.", canonical: "Seated Leg Curl", alts: ["Lying Leg Curl", "Nordic Ham Curl"] },
        { name: "DB Bulgarian Split Squat", sets: "2 working", reps: "8–10", rest: "2–3 min", technique: "Failure (W2+)", rpe: "~6-7 early / ~7-8 last (W1) · RPE 10 last (W2+)", notes: "Lower all the way until front thigh is parallel to the ground. Drive through your front heel on the way up.", canonical: "DB Bulgarian Split Squat", alts: ["DB Step-Up", "Goblet Squat"] },
        { name: "Leg Extension", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Seat back as far as comfortable. Grab handles hard to pull butt into seat. 2–3 second negative. Feel quads pulling apart on the negative.", canonical: "Leg Extension", alts: ["Reverse Nordic", "Sissy Squat"] },
        { name: "Machine Hip Adduction", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "Mind-muscle connection with your inner thighs. Great for adding thigh mass from the front! Push them hard!", canonical: "Machine Hip Adduction", alts: ["Cable Hip Adduction", "Copenhagen Hip Adduction"] },
        { name: "Machine Hip Abduction", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure — last set only (W2+)", rpe: "N/A early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "If possible, use pads to increase the ROM. Lean forward and grab onto the machine rails to stretch the glutes further.", canonical: "Machine Hip Abduction", alts: ["Cable Hip Abduction", "Lateral Band Walk"] },
        { name: "Standing Calf Raise", sets: "2 working", reps: "10–12", rest: "1–2 min", technique: "Failure (W2+)", rpe: "~7-8 early / ~8-9 last (W1) · RPE 10 last (W2+)", notes: "1–2 second pause at the bottom. Roll your ankle back and forth on the balls of your feet rather than just going up onto toes.", canonical: "Standing Calf Raise", alts: ["Seated Calf Raise", "Leg Press Calf Press"] }
      ]
    }
  ]
};

// "2 working" is Nippard's shorthand; on the card it needs the noun.
const setsText = s => s.replace(/(\d+) working/g, (_, n) => `${n} working ${n === '1' ? 'set' : 'sets'}`);

let currentDay = 'all';
const shownDays = () => PROGRAM.days.filter(d => currentDay === 'all' || d.id === currentDay);

// State: { dayId_exerciseIndex: selectedAlt (string) }
let selections = {};

function loadSelections() {
  try { const s = localStorage.getItem('nippard_hevy_v2'); if (s) selections = JSON.parse(s); } catch(e) {}
}
// Relê antes de gravar: a lista salva é uma só, e outra aba aberta há dias
// gravava a dela por cima, apagando a escolha feita aqui.
function saveSelection(key, opt) {
  loadSelections();
  selections[key] = opt;
  try { localStorage.setItem('nippard_hevy_v2', JSON.stringify(selections)); } catch(e) {}
}
// E a aba que volta à tela mostra o que está salvo agora. O redesenho fecha os
// cartões abertos, então só acontece se algo mudou.
function followSelections() {
  const antes = JSON.stringify(selections);
  loadSelections();
  if (JSON.stringify(selections) !== antes) render();
}
window.addEventListener('storage', e => { if (e.key === 'nippard_hevy_v2') followSelections(); });
window.addEventListener('pageshow', e => { if (e.persisted) followSelections(); });

function getKey(dayId, idx) { return `${dayId}_${idx}`; }
function getSelected(dayId, idx, canonical, alts) {
  const k = getKey(dayId, idx);
  return selections[k] || canonical;
}

function render() {
  const main = document.getElementById('main');
  main.innerHTML = '';

  shownDays().forEach(day => {
    const sec = document.createElement('div');
    sec.className = 'day-section';
    sec.dataset.dayId = day.id;

    sec.innerHTML = `
      <div class="day-header">
        <span class="day-tag ${day.id}">${day.label.split('(')[0].trim()}</span>
        <h2 class="day-title">${day.label}</h2>
      </div>
      <div class="day-cards"></div>
    `;
    const cards = sec.lastElementChild;

    day.exercises.forEach((ex, idx) => {
      const key = getKey(day.id, idx);
      const selectedExercise = getSelected(day.id, idx, ex.canonical, ex.alts);
      const card = document.createElement('div');
      card.className = 'exercise-card';
      card.dataset.key = key;

      const allOptions = [ex.canonical, ...ex.alts];
      const altsHtml = allOptions.map(opt => `
        <button type="button" aria-pressed="${opt === selectedExercise}" class="alt-chip ${opt === selectedExercise ? 'selected-alt' : ''} ${opt === ex.canonical ? 'canonical' : ''}" 
              data-key="${key}" data-opt="${opt}" data-dayid="${day.id}" data-idx="${idx}">
          ${opt}${opt === ex.canonical ? ' · default' : ''}
        </button>
      `).join('');

      card.innerHTML = `
        <div class="card-header" role="button" tabindex="0" aria-expanded="false">
          <div>
            <div class="ex-name">${selectedExercise !== ex.canonical ? '⇄ ' : ''}${selectedExercise}</div>
            <div class="ex-meta">
              <span class="meta-item">🔢 ${setsText(ex.sets)}</span>
              <span class="meta-item">🎯 ${ex.reps} reps</span>
              <span class="meta-item">⏱ ${ex.rest}</span>
            </div>
          </div>
          <div class="card-actions">
            <svg class="toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </div>
        </div>
        <div class="card-body">
          <div class="technique-row">
            <span class="technique-chip">Technique: ${ex.technique}</span>
            <span class="rpe-chip">RPE: ${ex.rpe}</span>
          </div>
          <div class="notes-box">
            <span class="notes-label">Execution Notes</span>
            <span class="notes-text">${ex.notes}</span>
          </div>
          <div class="alts-row">
            <span class="alts-label">Exercise:</span>
            ${altsHtml}
          </div>
        </div>
      `;

      if (selectedExercise !== ex.canonical) card.classList.add('selected');
      cards.appendChild(card);
    });

    main.appendChild(sec);
  });

  // Hevy export section
  const exportDiv = document.createElement('div');
  exportDiv.className = 'hevy-export';
  exportDiv.innerHTML = `
    <h2>📱 Your Hevy Setup List</h2>
    <p>Create one routine per day in Hevy using your selected exercises below. Copy the list, then open Hevy → Workout → New Routine.</p>
    <div class="hevy-list" id="hevyList"></div>
  `;
  main.appendChild(exportDiv);
  renderHevyList();
}

function renderHevyList() {
  const list = document.getElementById('hevyList');
  if (!list) return;
  let html = '';
  shownDays().forEach(day => {
    html += `<div class="day-group"><div class="day-name">${day.label}</div>`;
    day.exercises.forEach((ex, idx) => {
      const sel = getSelected(day.id, idx, ex.canonical, ex.alts);
      const changed = sel !== ex.canonical;
      html += `<div class="ex-line">${changed ? '⇄ ' : '• '}<span>${sel}</span> — ${setsText(ex.sets)}, ${ex.reps} reps, ${ex.rest} rest</div>`;
    });
    html += '</div>';
  });
  list.innerHTML = html;
}

function toggleCard(header) {
  const card = header.closest('.exercise-card');
  header.setAttribute('aria-expanded', String(card.classList.toggle('open')));
}
// Um ouvinte só para todos os botões: a CSP não deixa onclick no HTML, e os
// cartões são refeitos a cada troca de dia.
document.addEventListener('click', e => {
  const alvo = seletor => e.target.closest(seletor);
  if (alvo('.alt-chip')) selectAlt(alvo('.alt-chip'));
  else if (alvo('.card-header')) toggleCard(alvo('.card-header'));
  else if (alvo('.filter-btn')) filterDay(alvo('.filter-btn').dataset.day, alvo('.filter-btn'));
  else if (alvo('#copyBtn')) exportHevy();
});
// O cabeçalho do cartão é um <div>: sem isto, o teclado não chegava às variações.
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.card-header')) { e.preventDefault(); toggleCard(e.target); }
});

function selectAlt(chip) {
  const key = chip.dataset.key;
  const opt = chip.dataset.opt;
  const dayId = chip.dataset.dayid;
  const idx = parseInt(chip.dataset.idx);
  const ex = PROGRAM.days.find(d => d.id === dayId).exercises[idx];

  saveSelection(key, opt);

  // Update chips
  document.querySelectorAll(`.alt-chip[data-key="${key}"]`).forEach(c => {
    c.classList.toggle('selected-alt', c.dataset.opt === opt);
    c.setAttribute('aria-pressed', String(c.dataset.opt === opt));
  });

  // Update card header
  const card = chip.closest('.exercise-card');
  const nameEl = card.querySelector('.ex-name');
  nameEl.textContent = (opt !== ex.canonical ? '⇄ ' : '') + opt;
  card.classList.toggle('selected', opt !== ex.canonical);

  renderHevyList();
}

function filterDay(dayId, btn) {
  currentDay = dayId;
  try { localStorage.setItem('nippard_hevy_day', dayId); } catch(e) {}
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b === btn);
    b.setAttribute('aria-pressed', String(b === btn));
  });
  document.getElementById('copyBtn').textContent = dayId === 'all' ? '📋 Copy Hevy List' : '📋 Copy This Day';
  // O filtro fica preso no topo: quem troca de dia no meio da página quer ver o começo do dia novo.
  const bar = document.querySelector('.filter-bar');
  const preso = bar.getBoundingClientRect().top <= 0 && window.scrollY > 0;
  render();
  if (preso) window.scrollTo(0, document.querySelector('header').offsetHeight);
  // Só rola a barra, nunca a página: no celular os últimos dias ficam fora da tela.
  bar.scrollLeft = btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2;
}

function exportHevy() {
  let text = 'JEFF NIPPARD UPPPL → HEVY TEMPLATE\n';
  text += '=====================================\n\n';
  shownDays().forEach(day => {
    text += `═══ ${day.label.toUpperCase()} ═══\n`;
    day.exercises.forEach((ex, idx) => {
      const sel = getSelected(day.id, idx, ex.canonical, ex.alts);
      const changed = sel !== ex.canonical;
      text += `${changed ? '[SWAP] ' : ''}${sel}\n`;
      text += `  Sets: ${ex.sets} | Reps: ${ex.reps} | Rest: ${ex.rest}\n`;
      text += `  Technique: ${ex.technique}\n\n`;
    });
    text += '\n';
  });

  const aviso = msg => {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  };
  // Sem permissão (ou sem a API, em navegador de aplicativo) o botão não dizia nada.
  Promise.resolve().then(() => navigator.clipboard.writeText(text))
    .then(() => aviso('Copied to clipboard!'), () => aviso('Could not copy. Select the list at the bottom of the page.'));
}

loadSelections();
// Abre no último dia escolhido: na academia, é o treino de hoje.
let lastDay = null;
try { lastDay = localStorage.getItem('nippard_hevy_day'); } catch(e) {}
const lastBtn = [...document.querySelectorAll('.filter-btn')].find(b => b.dataset.day === lastDay);
if (lastBtn) filterDay(lastDay, lastBtn); else render();
