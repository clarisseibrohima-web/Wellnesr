// ================================
// ORGANISATION – TÂCHES
// ================================

// Clé unique partagée avec Routine
const STORAGE_KEY = "organisationTasks";

// Chargement
let organisationTasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Éléments DOM
const taskList = document.getElementById("task-list");
const addTaskBtn = document.getElementById("add-task");
const taskNameInput = document.getElementById("task-name");
const taskMinutesInput = document.getElementById("task-minutes");
const goToRoutineBtn = document.getElementById("go-to-routine");

// -------------------------------
// Ajouter une tâche
// -------------------------------
addTaskBtn.addEventListener("click", () => {
  const name = taskNameInput.value.trim();
  const minutes = parseInt(taskMinutesInput.value) || 0;

  if (!name) {
    alert("Entrez le nom de la tâche");
    return;
  }

  organisationTasks.push({
    id: Date.now(),
    name,
    minutes
  });

  saveTasks();
  renderTasks();

  taskNameInput.value = "";
  taskMinutesInput.value = "";
});

// -------------------------------
// Sauvegarde
// -------------------------------
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(organisationTasks));
}

// -------------------------------
// Affichage
// -------------------------------
function renderTasks() {
  taskList.innerHTML = "";

  if (organisationTasks.length === 0) {
    taskList.innerHTML = "<li>Aucune tâche créée</li>";
    return;
  }

  organisationTasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task.name} (${task.minutes} min)</span>
      <button class="edit-task">✏️</button>
      <button class="delete-task">🗑️</button>
    `;

    li.querySelector(".edit-task").onclick = () => editTask(task.id);
    li.querySelector(".delete-task").onclick = () => deleteTask(task.id);

    taskList.appendChild(li);
  });
}

// -------------------------------
// Modifier
// -------------------------------
function editTask(id) {
  const task = organisationTasks.find(t => t.id === id);
  if (!task) return;

  const newName = prompt("Nom de la tâche :", task.name);
  if (!newName) return;

  const newMinutes = parseInt(prompt("Durée (minutes) :", task.minutes)) || 0;

  task.name = newName;
  task.minutes = newMinutes;

  saveTasks();
  renderTasks();
}

// -------------------------------
// Supprimer
// -------------------------------
function deleteTask(id) {
  organisationTasks = organisationTasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

// -------------------------------
// Aller vers création de routine
// -------------------------------
goToRoutineBtn.addEventListener("click", () => {
  window.location.href = "routine-create.html";
});

// Init
renderTasks();