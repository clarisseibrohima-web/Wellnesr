const historyList = document.getElementById("routine-history-list");
const filterSelect = document.getElementById("filter-date");

const messages = [
  "🌟 Super ! Tu as complété cette routine !",
  "💪 Bien joué ! Chaque étape compte.",
  "✨ Ta régularité paie ! Continue comme ça."
];

// Charger l'historique
function loadRoutineHistory(filter = "all") {
  const routines = JSON.parse(localStorage.getItem("routineHistory")) || [];
  const today = new Date();
  
  let filtered = routines;

  if(filter !== "all") {
    filtered = routines.filter(r => {
      const rDate = new Date(r.date);
      if(filter === "today") {
        return rDate.toDateString() === today.toDateString();
      } else if(filter === "week") {
        const start = new Date(today);
        start.setDate(today.getDate() - today.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 7);
        return rDate >= start && rDate <= end;
      } else if(filter === "month") {
        return rDate.getMonth() === today.getMonth() && rDate.getFullYear() === today.getFullYear();
      }
    });
  }

  historyList.innerHTML = "";

  if(filtered.length === 0) {
    historyList.innerHTML = "<li>Aucune routine trouvée.</li>";
    return;
  }

  filtered.sort((a,b) => new Date(b.date) - new Date(a.date)); // Dernières en haut

  filtered.forEach(r => {
    const li = document.createElement("li");
    li.className = "routine-entry";

    const date = new Date(r.date).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
    const status = r.completed ? "✅ Terminée" : "❌ Non terminée";
    const message = r.completed ? messages[Math.floor(Math.random()*messages.length)] : "";

    const tasksHTML = r.tasks.map(t => 
      `<li>${t.name} (${t.minutes || 0} min) ${t.completed ? "✅" : "❌"}</li>`
    ).join("");

    li.innerHTML = `
      <strong>${r.name}</strong> — ${date} — <span class="status">${status}</span>
      ${message ? `<p class="motivation">${message}</p>` : ""}
      <ul class="task-list">${tasksHTML}</ul>
    `;
    historyList.appendChild(li);
  });
}

// Filtrer selon sélection
filterSelect.addEventListener("change", () => {
  loadRoutineHistory(filterSelect.value);
});

// Initialisation
document.addEventListener("DOMContentLoaded", () => loadRoutineHistory());