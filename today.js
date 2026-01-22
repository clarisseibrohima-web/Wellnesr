// ===========================
// ÉLÉMENTS DOM
// ===========================
const todayTasksList   = document.getElementById('todayTasks');
const activeRoutineEl  = document.getElementById('active-routine');
const routineHistoryEl = document.getElementById('routine-history');
const widgetSummaryEl  = document.getElementById('widget-summary');

const focusOverlay     = document.getElementById('focus-overlay');
const focusTitle       = document.getElementById('focus-title');
const focusMessage     = document.getElementById('focus-message');
const focusTime        = document.getElementById('focus-time');
const focusDone        = document.getElementById('focus-done');
const focusSkip        = document.getElementById('focus-skip');
const focusCancel      = document.getElementById('focus-cancel');

let allTodayTasks = [];
let routineTasks = [];
let currentFocusIndex = 0;
let timerInterval = null;

// ===========================
// MESSAGES MOTIVANTS
// ===========================
const messages = [
  "🌟 Super ! Continue comme ça !",
  "💪 Chaque étape compte !",
  "✨ La régularité paie !"
];

// ===========================
// UTILITAIRES
// ===========================
function getDayLetter(date){
  return ['D','L','M','M2','J','V','S'][date.getDay()];
}

// ===========================
// CHARGER TÂCHES DU JOUR
// ===========================
function loadTodayTasks() {
  const tasks = JSON.parse(localStorage.getItem('organisationTasks')) || [];
  const routines = JSON.parse(localStorage.getItem('createdRoutines')) || [];
  const todayLetter = getDayLetter(new Date());

  let todayTasks = [...tasks];

  routines.forEach(r => {
    const repeatDays = r.repeat?.days;
    const isToday = !repeatDays || repeatDays.length === 0 || repeatDays.includes(todayLetter);
    if(isToday){
      todayTasks = todayTasks.concat(
        r.tasks.map(t => ({...t, routineName: r.name}))
      );
    }
  });

  allTodayTasks = todayTasks;
  routineTasks = [...allTodayTasks];
}

// ===========================
// WIDGET RÉSUMÉ
// ===========================
function updateWidgetSummary(){
  if(!widgetSummaryEl) return;
  const total = allTodayTasks.length;
  const completed = allTodayTasks.filter(t => t.completed).length;
  widgetSummaryEl.textContent = `📝 ${completed}/${total} tâches complétées aujourd'hui`;
}

// ===========================
// AFFICHAGE ROUTINE EN COURS
// ===========================
function renderActiveRoutines() {
  activeRoutineEl.innerHTML = '';

  const routines = JSON.parse(localStorage.getItem('createdRoutines')) || [];
  if(routines.length === 0){
    activeRoutineEl.innerHTML = '<p>Aucune routine en cours.</p>';
    return;
  }

  routines.forEach((r, idx) => {
    const repeatDays = r.repeat?.days;
    const todayLetter = getDayLetter(new Date());
    const isToday = !repeatDays || repeatDays.length === 0 || repeatDays.includes(todayLetter);

    if(isToday){
      const div = document.createElement('div');
      div.classList.add('active-routine-item');
      div.innerHTML = `
        <strong>${r.name}</strong> ⏰ ${r.startTime || "--:--"} 
        <button data-idx="${idx}" class="view-tasks-btn">Voir tâches</button>
      `;
      activeRoutineEl.appendChild(div);
    }
  });

  // Lien clic sur "Voir tâches"
  document.querySelectorAll('.view-tasks-btn').forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.idx);
      const routines = JSON.parse(localStorage.getItem('createdRoutines')) || [];
      const r = routines[idx];
      routineTasks = r.tasks.map(t => ({...t})); // copie
      renderTodayTasks();
    };
  });

  if(activeRoutineEl.innerHTML.trim() === '') activeRoutineEl.innerHTML = '<p>Aucune routine en cours.</p>';
}

// ===========================
// AFFICHAGE TÂCHES DU JOUR
// ===========================
function renderTodayTasks(){
  todayTasksList.innerHTML = '';

  if(routineTasks.length === 0){
    todayTasksList.innerHTML = '<li>Aucune tâche pour aujourd’hui.</li>';
    updateWidgetSummary();
    return;
  }

  routineTasks.forEach((task, idx)=>{
    const li = document.createElement('li');
    li.innerHTML = `
      <label>
        <input type="checkbox" class="today-task" data-idx="${idx}" ${task.completed ? 'checked' : ''}>
        ${task.name} (${task.minutes || 0} min)
      </label>
      ${task.minutes ? `<button class="start-focus" data-idx="${idx}">⏱️ Démarrer</button>` : ''}
    `;
    todayTasksList.appendChild(li);
  });

  // Checkbox
  document.querySelectorAll('.today-task').forEach(cb=>{
    cb.onchange = () => {
      const idx = parseInt(cb.dataset.idx);
      routineTasks[idx].completed = cb.checked;
      saveRoutineHistory(false);
      updateWidgetSummary();
      renderTodayTasks();
    };
  });

  // Focus
  document.querySelectorAll('.start-focus').forEach(btn=>{
    btn.onclick = () => startFocus(parseInt(btn.dataset.idx));
  });

  updateWidgetSummary();
}

// ===========================
// FOCUS / MINUTERIE
// ===========================
function startFocus(idx){
  currentFocusIndex = idx;
  showFocus();
}

function showFocus(){
  if(currentFocusIndex >= routineTasks.length){
    focusOverlay.classList.add('hidden');
    saveRoutineHistory();
    renderTodayTasks();
    alert("🎉 Toutes les tâches sont terminées !");
    return;
  }

  const task = routineTasks[currentFocusIndex];
  focusTitle.textContent = task.name;
  focusMessage.textContent = messages[Math.floor(Math.random()*messages.length)];

  let remaining = task.minutes * 60 || 0;
  focusTime.textContent = `${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;
  focusOverlay.classList.remove('hidden');

  clearInterval(timerInterval);
  timerInterval = setInterval(()=>{
    remaining--;
    focusTime.textContent = `${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`;
    if(remaining <=0) clearInterval(timerInterval);
  },1000);
}

focusDone.onclick   = ()=>{ routineTasks[currentFocusIndex].completed=true; currentFocusIndex++; showFocus(); };
focusSkip.onclick   = ()=>{ currentFocusIndex++; showFocus(); };
focusCancel.onclick = ()=>{ clearInterval(timerInterval); focusOverlay.classList.add('hidden'); };

// ===========================
// HISTORIQUE
// ===========================
function saveRoutineHistory(addEntry=true){
  const today = new Date();
  const history = JSON.parse(localStorage.getItem('routineHistory')) || [];

  if(addEntry){
    const routineEntry = {
      name: "Routine du jour",
      date: today.toISOString(),
      completed: routineTasks.every(t=>t.completed),
      tasks: routineTasks
    };
    history.push(routineEntry);
  }

  localStorage.setItem('routineHistory', JSON.stringify(history));
  renderRoutineHistory();
}

function renderRoutineHistory(){
  const history = JSON.parse(localStorage.getItem('routineHistory')) || [];
  routineHistoryEl.innerHTML = '';
  if(history.length === 0){
    routineHistoryEl.innerHTML = '<li>Aucune routine effectuée.</li>';
    return;
  }

  history.sort((a,b)=> new Date(b.date)-new Date(a.date));
  history.forEach(r=>{
    const li = document.createElement('li');
    const date = new Date(r.date).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'});
    const status = r.completed?'✅ Terminée':'❌ Non terminée';
    const tasksHTML = r.tasks.map(t=>`<li>${t.name} (${t.minutes||0} min) ${t.completed?"✅":"❌"}</li>`).join('');
    li.innerHTML = `<strong>${r.name}</strong> — ${date} — ${status}<ul>${tasksHTML}</ul>`;
    routineHistoryEl.appendChild(li);
  });
}

// ===========================
// RÉINITIALISATION
// ===========================
function resetAllData(){
  if(!confirm("🔥 Voulez-vous vraiment tout réinitialiser ?")) return;
  const keys = ['organisationTasks','createdRoutines','routineHistory','tasks','theme','moods','journal','conseil','routineCapillaire'];
  keys.forEach(k=>localStorage.removeItem(k));

  renderTodayTasks();
  renderActiveRoutines();
  routineHistoryEl.innerHTML = '<li>Aucune routine trouvée.</li>';
  if(widgetSummaryEl) widgetSummaryEl.textContent='';
  focusOverlay.classList.add('hidden');
  alert("✅ Toutes les données ont été réinitialisées !");
}

function resetRoutineHistory(){
  if(!confirm("🔥 Voulez-vous réinitialiser l'historique des routines ?")) return;
  localStorage.removeItem('routineHistory');
  routineHistoryEl.innerHTML = '<li>Aucune routine trouvée.</li>';
  activeRoutineEl.innerHTML = '<p>Aucune routine en cours.</p>';
  alert("✅ Historique des routines réinitialisé !");
}

// ===========================
// LIAISONS BOUTONS
// ===========================
document.getElementById('resetApp')?.addEventListener('click', resetAllData);
document.getElementById('resetHistoryBtn')?.addEventListener('click', resetRoutineHistory);

// ===========================
// INITIALISATION
// ===========================
document.addEventListener('DOMContentLoaded', ()=>{
  loadTodayTasks();
  renderActiveRoutines();
  renderTodayTasks();
  renderRoutineHistory();
  updateWidgetSummary();
});