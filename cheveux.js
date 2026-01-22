/***********************
 * 📖 CITATIONS
 ***********************/
const citations = {
  debut: ["🌱 Chaque petit geste compte.", "💧 Le soin commence aujourd’hui."],
  milieu: ["✨ Tu es sur la bonne voie.", "🌸 Continue, tes cheveux ressentent l’amour."],
  avance: ["🔥 Tu peux être fière de toi.", "🌺 Les résultats arrivent."],
  presque: ["🏝️ Tu touches au but.", "💫 Encore un pas."],
  fini: ["🏆 Objectif accompli !", "🌈 Tes cheveux te remercient."]
};

/***********************
 * 🌺 MOOD CAPILLAIRE
 ***********************/
const moodResult = document.getElementById("moodResult");
const moodHistorique = document.getElementById("moodHistorique");
const moodButtons = document.querySelectorAll(".mood-options button");

let moods = JSON.parse(localStorage.getItem("moods")) || [];

function renderMoodHistorique() {
  moodHistorique.innerHTML = "";
  moods.slice().reverse().forEach(m => {
    const div = document.createElement("div");
    div.className = "mood-card";
    div.innerHTML = `<span>${m.date}</span> <span>${m.mood}</span>`;
    moodHistorique.appendChild(div);
  });
}

function loadTodayMood() {
  const today = new Date().toLocaleDateString("fr-FR");
  const todayMood = moods.find(m => m.date === today);
  if (todayMood) moodResult.textContent = "Aujourd’hui : " + todayMood.mood;
  renderMoodHistorique();
}

moodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const today = new Date().toLocaleDateString("fr-FR");
    moods = moods.filter(m => m.date !== today);
    moods.push({ date: today, mood: btn.dataset.mood });
    localStorage.setItem("moods", JSON.stringify(moods));
    moodResult.textContent = "Aujourd’hui : " + btn.dataset.mood;
    renderMoodHistorique();
  });
});

/***********************
 * 📊 DASHBOARD
 ***********************/
function updateDashboard() {
  const journal = JSON.parse(localStorage.getItem("journal")) || [];
  let routines = JSON.parse(localStorage.getItem("routineData")) || [];

  const depuisSoins = document.querySelector("#depuisSoins p");
  const entreesJournal = document.querySelector("#entreesJournal p");
  const derniereRoutine = document.querySelector("#derniereRoutine p");

  entreesJournal.textContent =
    `Tu as noté ${journal.length} moment${journal.length > 1 ? "s" : ""}`;

  if (routines.length === 0) {
    depuisSoins.textContent = "Aucun soin enregistré";
    derniereRoutine.textContent = "—";
    return;
  }

  // ✅ TRI PAR DATE
  routines = routines
    .filter(r => r.date)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const today = new Date();
  const firstDate = new Date(routines[0].date);
  const lastRoutine = routines[routines.length - 1];
  const lastDate = new Date(lastRoutine.date);

  const daysSinceStart =
    Math.floor((today - firstDate) / 86400000) + 1;

  const daysSinceLast =
    Math.floor((today - lastDate) / 86400000);

  depuisSoins.textContent =
    `Tu prends soin de tes cheveux depuis ${daysSinceStart} jour${daysSinceStart > 1 ? "s" : ""} 🌱`;

  derniereRoutine.textContent =
    `Dernier soin : ${lastRoutine.nom || "—"} (il y a ${daysSinceLast} jour${daysSinceLast > 1 ? "s" : ""})`;
}

/***********************
 * 📈 PROGRESSION + CITATION
 ***********************/
function updateProgression() {
  const data = JSON.parse(localStorage.getItem("routineData")) || [];
  const total = data.length;
  const done = data.filter(r => r.completee).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  const bar = document.getElementById("progressionBar");
  const text = document.getElementById("progressionText");
  const citation = document.getElementById("citation");

  if (bar) bar.style.width = percent + "%";
  if (text) text.textContent = `Progression : ${percent}% (${done}/${total})`;

  let pool;
  if (percent < 26) pool = citations.debut;
  else if (percent < 51) pool = citations.milieu;
  else if (percent < 76) pool = citations.avance;
  else if (percent < 100) pool = citations.presque;
  else pool = citations.fini;

  citation.textContent = pool[Math.floor(Math.random() * pool.length)];
}

/***********************
 * 🔄 SYNCHRO AUTO
 ***********************/
window.addEventListener("storage", () => {
  loadTodayMood();
  updateDashboard();
  updateProgression();
});

/***********************
 * 🚀 INIT
 ***********************/
document.addEventListener("DOMContentLoaded", () => {
  loadTodayMood();
  updateDashboard();
  updateProgression();
});

/***********************
 * 🗓️ ROUTINE DU JOUR
 ***********************/
const routineDuJourEl = document.getElementById("routineDuJour");

function getRoutineDuJour() {
  const routines = JSON.parse(localStorage.getItem("routineData")) || [];
  const today = new Date();

  let todayTasks = [];

  routines.forEach(routine => {
    if (!routine.dateDebut) return; // ignore si pas de date

    const startDate = new Date(routine.dateDebut);
    const recurrence = routine.recurrence || "daily"; // daily, weekly, monthly
    const tasks = routine.tasks || [];

    tasks.forEach(task => {
      let include = false;

      switch (recurrence) {
        case "daily":
          include = today >= startDate;
          break;
        case "weekly":
          // On vérifie le jour de la semaine
          const todayWeekDay = today.getDay(); // 0 dimanche, 1 lundi...
          const routineDays = task.days || []; // ex ["L","M","V"]
          const mapping = { "D":0,"L":1,"M":2,"M2":3,"J":4,"V":5,"S":6 };
          include = today >= startDate && routineDays.some(d => mapping[d] === todayWeekDay);
          break;
        case "monthly":
          const dayOfMonth = today.getDate();
          const routineDaysMonth = task.days || []; // ex [1,15,30]
          include = today >= startDate && routineDaysMonth.includes(dayOfMonth);
          break;
      }

      if (include) {
        todayTasks.push(task);
      }
    });
  });

  return todayTasks;
}

function renderRoutineDuJour() {
  const tasks = getRoutineDuJour();
  routineDuJourEl.innerHTML = "";

  if (tasks.length === 0) {
    routineDuJourEl.innerHTML = "<li>Aucune routine aujourd'hui.</li>";
    return;
  }

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <label>
        <input type="checkbox" data-id="${i}" ${task.completed ? "checked" : ""}>
        ${task.name} (${task.minutes || 0} min)
      </label>
    `;
    routineDuJourEl.appendChild(li);

    // Checkbox
    li.querySelector("input").addEventListener("change", e => {
      task.completed = e.target.checked;
      // sauvegarde si tu veux
      let routines = JSON.parse(localStorage.getItem("routineData")) || [];
      const routineIndex = routines.findIndex(r => r.id === task.routineId);
      if (routineIndex !== -1) {
        const taskIndex = routines[routineIndex].tasks.findIndex(t => t.id === task.id);
        if (taskIndex !== -1) {
          routines[routineIndex].tasks[taskIndex].completed = task.completed;
          localStorage.setItem("routineData", JSON.stringify(routines));
        }
      }
    });
  });
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  renderRoutineDuJour();
});