// ================================
// CONSTANTES
// ================================
const STORAGE_TASKS    = "organisationTasks";
const STORAGE_ROUTINES = "createdRoutines";

// ================================
// DOM
// ================================
const tasksEl     = document.getElementById("available-tasks");
const createBtn   = document.getElementById("create-routine-btn");
const routineName = document.getElementById("routine-name");
const startTimeEl = document.getElementById("routine-start-time");
const repeatCount = document.getElementById("repeat-count");
const dayButtons  = document.querySelectorAll(".day-btn");
const repeatHint  = document.getElementById("repeat-visual-hint");
const resetBtn    = document.getElementById("resetApp");

// ================================
// DATA
// ================================
let organisationTasks = JSON.parse(localStorage.getItem(STORAGE_TASKS)) || [];
let selectedDays = [];

// ================================
// JOURS (toggle)
// ================================
dayButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");

    selectedDays = [...dayButtons]
      .filter(b => b.classList.contains("active"))
      .map(b => b.dataset.day);

    updateRepeatHint();
  });
});

// ================================
// HINT VISUEL "TOUS LES JOURS"
// ================================
function updateRepeatHint() {
  const noDays  = selectedDays.length === 0;
  const noCount = !repeatCount.value;

  if (noDays && noCount) {
    repeatHint.classList.remove("hidden");
  } else {
    repeatHint.classList.add("hidden");
  }
}

repeatCount.addEventListener("input", updateRepeatHint);

// ================================
// NOTIFICATIONS
// ================================
function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission !== "granted" && Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                routines.forEach(r => scheduleRoutineNotification(r));
            }
        });
    } else if (Notification.permission === "granted") {
        routines.forEach(r => scheduleRoutineNotification(r));
    }
}

function sendRoutineNotification(routine) {
    if (Notification.permission === "granted") {
        new Notification("🔥 Fireball Routine !", {
            body: `N'oublie pas ta routine: ${routine.name}`,
            icon: "images/fireball.png",
            vibrate: [200, 100, 200]
        });
    }
}

function scheduleRoutineNotification(routine) {
    const now = new Date();
    const [hours, minutes] = routine.startTime.split(":").map(Number);
    let notifTime = new Date();
    notifTime.setHours(hours, minutes, 0, 0);
    if (notifTime < now) notifTime.setDate(notifTime.getDate() + 1);
    const delay = notifTime - now;

    setTimeout(() => {
        sendRoutineNotification(routine);
        // Replanifie pour le lendemain
        scheduleRoutineNotification(routine);
    }, delay);
}

// ================================
// CRÉER ROUTINE
// ================================
createBtn.addEventListener("click", () => {
  const checked = [...tasksEl.querySelectorAll("input:checked")];

  if (checked.length === 0) {
    alert("Sélectionne au moins une tâche");
    return;
  }

  const tasks = checked.map(cb => ({
    ...organisationTasks[cb.value],
    completed: false
  }));

  const countValue = parseInt(repeatCount.value);

  // 🔁 LOGIQUE RÉPÉTITION
  let repeat;

  // ✅ CAS : TOUS LES JOURS
  if (selectedDays.length === 0 && isNaN(countValue)) {
    repeat = {
      type: "daily",
      days: [],
      count: null
    };
  }
  // 📅 CAS : JOURS SÉLECTIONNÉS
  else {
    repeat = {
      type: "days",
      days: selectedDays,
      count: isNaN(countValue) ? null : countValue
    };
  }

  const routine = {
    name: routineName.value || "Routine",
    startTime: startTimeEl.value || "08:00",
    repeat,
    tasks,
    createdAt: new Date().toISOString()
  };

  const saved = JSON.parse(localStorage.getItem(STORAGE_ROUTINES)) || [];
  saved.push(routine);
  localStorage.setItem(STORAGE_ROUTINES, JSON.stringify(saved));

  alert("✅ Routine créée !");
  window.location.reload();
});

// ================================
// AFFICHER TÂCHES
// ================================
function loadTasks() {
  tasksEl.innerHTML = "";

  if (organisationTasks.length === 0) {
    tasksEl.innerHTML = "<li>Aucune tâche disponible</li>";
    return;
  }

  organisationTasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <label>
        <input type="checkbox" value="${i}">
        <span>${task.name} ${task.minutes ? `(${task.minutes} min)` : ""}</span>
      </label>
    `;
    tasksEl.appendChild(li);
  });
}

// ================================
// AFFICHER ROUTINES CRÉÉES
// ================================
function renderCreatedRoutines() {
  const list = document.getElementById("created-routines-list");
  if (!list) return;

  const routines = JSON.parse(localStorage.getItem(STORAGE_ROUTINES)) || [];

  list.innerHTML = routines.length
    ? routines.map(r => `
        <li>
          <strong>${r.name}</strong><br>
          ⏰ ${r.startTime}<br>
          🔁 ${r.repeat.type === "daily"
            ? "Tous les jours"
            : r.repeat.count
              ? r.repeat.count + " fois"
              : "Jours sélectionnés"
          }<br>
          📅 ${r.repeat.days.length ? r.repeat.days.join(", ") : "Chaque jour"}<br>
          📝 ${r.tasks.length} tâche(s)
        </li>
      `).join("")
    : "<li>Aucune routine créée</li>";
}

// ================================
// RÉINITIALISATION DANS ROUTINE CREATE
// ================================
resetBtn?.addEventListener('click', () => {
  if(!confirm("🔥 Voulez-vous vraiment réinitialiser toutes les routines et tâches ?")) return;

  localStorage.removeItem(STORAGE_TASKS);
  localStorage.removeItem(STORAGE_ROUTINES);
  selectedDays = [];

  // Reset checkboxes
  document.querySelectorAll("input[type=checkbox]").forEach(cb => cb.checked = false);
  // Reset jours
  document.querySelectorAll(".day-btn").forEach(btn => btn.classList.remove("active"));
  // Reset nom et heure
  routineName.value = "";
  startTimeEl.value = "";
  repeatCount.value = "";
  repeatHint.classList.add('hidden');

  // Vider l’affichage des routines créées
  renderCreatedRoutines();

  alert("✅ Toutes les routines et tâches ont été réinitialisées !");
});

// ================================
// INIT
// ================================
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  renderCreatedRoutines();
  updateRepeatHint();
});
