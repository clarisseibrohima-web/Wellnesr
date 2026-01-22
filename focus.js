const focusOverlay = document.getElementById('focus-overlay');
const focusTaskTitle = document.getElementById('focus-task-title');
const focusTime = document.getElementById('focus-time');
const focusTimerCircle = document.getElementById('focus-timer-circle');
const focusMessage = document.getElementById('focus-message');
const focusNext = document.getElementById('focus-next');
const focusCancel = document.getElementById('focus-cancel');
const focusDone = document.getElementById('focus-done');

let routineTasks = [];
let currentTaskIndex = 0;
let progressInterval = null;
let focusDuration = 0;
let elapsed = 0;

const messages = [
  "Tu peux le faire ! 💪",
  "Garde le rythme 🔥",
  "Chaque effort compte 🌟",
  "Focus et respire 🌿",
  "Bientôt terminé ! 🎯",
  "Tu gères ! ✨"
];

// Démarre le focus
function startFocus(tasks) {
  if(!tasks || tasks.length === 0) return alert("Aucune tâche à focus !");
  routineTasks = tasks;
  currentTaskIndex = 0;
  showFocusTask();
  focusOverlay.classList.remove('hidden');
}

// Affiche la tâche actuelle
function showFocusTask() {
  const task = routineTasks[currentTaskIndex];
  if(!task) return endFocus();

  focusTaskTitle.textContent = `🔹 ${task.name}`;
  focusDuration = (task.minutes || 1) * 60; // secondes
  elapsed = 0;
  focusMessage.textContent = messages[Math.floor(Math.random()*messages.length)];

  updateTimerCircle(0);
  clearInterval(progressInterval);
  progressInterval = setInterval(()=>{
    elapsed++;
    const percent = Math.min((elapsed/focusDuration)*100,100);
    updateTimerCircle(percent);
    if(elapsed >= focusDuration) clearInterval(progressInterval);
  },1000);
}

// Met à jour le cercle et le texte
function updateTimerCircle(percent) {
  const deg = (percent/100)*360;
  focusTimerCircle.style.background = `conic-gradient(#00bfff ${deg}deg, #ddd ${deg}deg)`;
  const remaining = Math.max(focusDuration - elapsed,0);
  const m = Math.floor(remaining/60).toString().padStart(2,'0');
  const s = (remaining%60).toString().padStart(2,'0');
  focusTime.textContent = `${m}:${s}`;
}

// Boutons
focusDone.addEventListener('click', ()=>{
  routineTasks[currentTaskIndex].completed = true;
  nextTask();
});

focusNext.addEventListener('click', nextTask);

focusCancel.addEventListener('click', ()=>{
  clearInterval(progressInterval);
  focusOverlay.classList.add('hidden');
});

// Passe à la tâche suivante
function nextTask() {
  currentTaskIndex++;
  if(currentTaskIndex < routineTasks.length) showFocusTask();
  else endFocus();
}

// Fin du focus
function endFocus() {
  clearInterval(progressInterval);
  focusOverlay.classList.add('hidden');
  alert("🎉 Toutes les tâches de la routine sont terminées ! Bravo 👏");
}

// Ex: pour test
// startFocus([
//   {name:"Hydratation cheveux", minutes:1},
//   {name:"Massage cuir chevelu", minutes:2},
//   {name:"Boire de l'eau", minutes:1}
// ]);