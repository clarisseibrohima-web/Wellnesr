// ================================
// ROUTINE CAPILLAIRE – HYDRATATION
// ================================

const container = document.getElementById("routineContainer");

const citations = [
  "✨ Chaque soin te rapproche de tes cheveux de rêve !",
  "🌱 La régularité fait pousser la confiance !",
  "💖 Tu prends soin de toi, et ça se voit !",
  "🔥 Continue, tu es alignée !",
  "🌸 Tes cheveux te remercient 💕"
];

const joursRef = ["L","M","M2","J","V","S","D"];

const soinsBase = [
  { nom: "Hydratation", emoji: "💧", checked: false },
  { nom: "Massage cuir chevelu", emoji: "💆🏾‍♀️", checked: false }
];

// ================= INITIALISATION =================
let data = JSON.parse(localStorage.getItem("routineData"));
if (!data) {
  data = [];
  for (let i = 1; i <= 12; i++) {
    data.push({
      semaine: i,
      soins: JSON.parse(JSON.stringify(soinsBase)),
      joursHydratation: [false,false,false,false,false,false,false],
      completee: false,
      note: "",
      date: null
    });
  }
  saveData();
}

function saveData() {
  localStorage.setItem("routineData", JSON.stringify(data));
}

// ================= SAUVEGARDE DES JOURS HYDRATATION =================
function saveHydrationDays() {
  const sem = data.find(s => !s.completee) || data[0];
  const hydrationDays = sem.joursHydratation
    .map((v,i) => v ? joursRef[i] : null)
    .filter(Boolean);
  localStorage.setItem("hydrationDays", JSON.stringify(hydrationDays));
}

// ================= RENDER SEMAINE =================
function renderSemaine(sem) {
  const div = document.createElement("div");
  div.className = "semaine carte";

  div.innerHTML = `<h4>📅 Semaine ${sem.semaine} ${sem.completee ? "🏆" : "⏳"}</h4>`;

  // Soins
  sem.soins.forEach(soin => {
    const label = document.createElement("label");
    label.className = "soin";
    label.innerHTML = `
      <span class="emoji">${soin.emoji}</span>
      <span class="texte-soin ${soin.checked ? "done" : ""}">${soin.nom}</span>
      <input type="checkbox" ${soin.checked ? "checked" : ""}>
    `;
    label.querySelector("input").addEventListener("change", e => {
      soin.checked = e.target.checked;
      sem.completee = sem.soins.every(s => s.checked);
      if (sem.completee && !sem.date) sem.date = new Date().toISOString();
      saveData();
      render();
    });
    div.appendChild(label);
  });

  // ===== JOURS D’HYDRATATION =====
  const joursDiv = document.createElement("div");
  joursDiv.className = "jours-hydratation";

  sem.joursHydratation.forEach((actif, i) => {
    const btn = document.createElement("button");
    btn.className = "jour-btn" + (actif ? " actif" : "");
    btn.textContent = joursRef[i];

    btn.onclick = () => {
      // 1 clic = 3 jours automatiques
      sem.joursHydratation = [false,false,false,false,false,false,false];
      [0,2,4].forEach(offset => {
        sem.joursHydratation[(i + offset) % 7] = true;
      });
      saveData();
      saveHydrationDays();
      render();
    };

    joursDiv.appendChild(btn);
  });

  div.appendChild(joursDiv);

  // Note
  const note = document.createElement("textarea");
  note.placeholder = "💭 Ressenti de la semaine...";
  note.value = sem.note;
  note.oninput = e => {
    sem.note = e.target.value;
    saveData();
  };
  div.appendChild(note);

  // Citation
  const citation = document.createElement("div");
  citation.className = "motivation";
  citation.textContent = citations[Math.floor(Math.random() * citations.length)];
  div.appendChild(citation);

  return div;
}

// ================= RENDER GLOBAL =================
let afficherToutes = false;

function render() {
  container.innerHTML = "";

  const semaines = afficherToutes
    ? data
    : [data.find(s => !s.completee) || data[data.length - 1]];

  semaines.forEach(s => container.appendChild(renderSemaine(s)));

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "btn-init";
  toggleBtn.textContent = afficherToutes
    ? "⬆️ Semaine en cours"
    : "📜 Voir toutes les semaines";
  toggleBtn.onclick = () => {
    afficherToutes = !afficherToutes;
    render();
  };

  container.appendChild(toggleBtn);
}

// ================= AJOUT INPUT HEURE + BOUTON 💆🏾‍♀️🔔 =================
const timeLabel = document.createElement("label");
timeLabel.innerHTML = `⏰ Heure d’hydratation : <input type="time" id="hydrationTime" value="08:00">`;
timeLabel.style.display = "block";
timeLabel.style.margin = "12px 0";
container.parentNode.insertBefore(timeLabel, container.nextSibling);

const hairBtn = document.createElement("button");
hairBtn.className = "btn-primary";
hairBtn.textContent = "💆🏾‍♀️🔔 Créer routine d’hydratation";

hairBtn.onclick = () => {
  const hydrationDays = JSON.parse(localStorage.getItem("hydrationDays")) || [];
  const timeInput = document.getElementById("hydrationTime");
  const startTime = timeInput?.value || "08:00";

  if (hydrationDays.length !== 3) {
    alert("❌ Sélectionne d’abord tes 3 jours d’hydratation");
    return;
  }

  const routine = {
    name: "Hydratation Capillaire 💧",
    startTime,
    repeat: {
      count: 1,
      interval: "weeks",
      days: hydrationDays
    },
    tasks: [
      { name: "Hydratation cheveux", minutes: 10, completed: false }
    ],
    createdAt: new Date().toISOString()
  };

  const routines = JSON.parse(localStorage.getItem("createdRoutines")) || [];
  routines.push(routine);
  localStorage.setItem("createdRoutines", JSON.stringify(routines));

  alert("✅ Routine d’hydratation créée !");
  window.location.href = "routine-create.html";
};

container.parentNode.insertBefore(hairBtn, container.nextSibling);

// ================= RÉINITIALISATION =================
const resetBtn = document.createElement("button");
resetBtn.className = "btn-init";
resetBtn.textContent = "🔥 Réinitialiser la routine";

resetBtn.onclick = () => {
  if (!confirm("Réinitialiser toute la routine capillaire ?")) return;

  data.forEach(sem => {
    sem.soins.forEach(s => s.checked = false);
    sem.joursHydratation = [false,false,false,false,false,false,false];
    sem.completee = false;
    sem.note = "";
    sem.date = null;
  });

  localStorage.removeItem("hydrationDays");
  saveData();
  render();
};

container.parentNode.insertBefore(resetBtn, container.nextSibling);

// ================= LANCEMENT =================
render();