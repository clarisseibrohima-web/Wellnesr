/* ================= Hydratation ================= */
let hydration = JSON.parse(localStorage.getItem("hydration")) || { count:0, goal:8 };

const hydrationText = document.getElementById("hydration-text");
const hydrationProgress = document.getElementById("hydration-progress");
const hydrationGoalInput = document.getElementById("hydration-goal");

function renderHydration(){
  hydrationText.textContent = `${hydration.count} / ${hydration.goal} verres`;
  const progress = Math.min((hydration.count / hydration.goal)*100, 100);
  hydrationProgress.style.width = progress + "%";
  localStorage.setItem("hydration", JSON.stringify(hydration));
}

document.getElementById("add-water").addEventListener("click", ()=>{
  hydration.count++;
  renderHydration();
});

document.getElementById("remove-water").addEventListener("click", ()=>{
  hydration.count = Math.max(0, hydration.count-1);
  renderHydration();
});

document.getElementById("save-hydration-goal").addEventListener("click", ()=>{
  const goal = parseInt(hydrationGoalInput.value);
  if(!goal || goal < 1) return alert("Objectif invalide !");
  hydration.goal = goal;
  renderHydration();
});

renderHydration();

/* ================= Activité ================= */
let activities = JSON.parse(localStorage.getItem("activities")) || [];
const activityList = document.getElementById("activity-list");

function renderActivities(){
  activityList.innerHTML = activities.length 
    ? activities.map(a=>`<li>${a.name} - ${a.minutes} min</li>`).join("") 
    : "<li>Aucune activité</li>";
  localStorage.setItem("activities", JSON.stringify(activities));
}

document.getElementById("add-activity").addEventListener("click", ()=>{
  const name = document.getElementById("activity-name").value.trim();
  const minutes = parseInt(document.getElementById("activity-time").value);
  if(!name || !minutes) return alert("Remplis tous les champs !");
  activities.push({ name, minutes });
  renderActivities();
  document.getElementById("activity-name").value="";
  document.getElementById("activity-time").value="";
});

renderActivities();

/* ================= Poids ================= */
let weights = JSON.parse(localStorage.getItem("weights")) || [];
let weightGoal = parseFloat(localStorage.getItem("weightGoal")) || null;

const weightValueInput = document.getElementById("weight-value");
const weightGoalInput = document.getElementById("weight-goal");
const weightList = document.getElementById("weight-list");
const weightProgress = document.getElementById("weight-progress");
const weightMotivation = document.getElementById("weight-motivation");

function renderWeights(){
  // Historique
  weightList.innerHTML = weights.length 
    ? weights.map(w => `<li>${w.date} : ${w.value} kg</li>`).join("") 
    : "<li>Aucun poids enregistré</li>";

  // Progression et motivation
  if(weightGoal && weights.length>0){
    const last = weights[weights.length-1].value;
    const diff = last - weightGoal;
    const progress = Math.min(100, Math.round((last/weightGoal)*100));
    weightProgress.style.width = progress+"%";

    let message = "";
    if(diff>=0) message = `🏆 Objectif atteint ! Bravo !`;
    else if(progress<25) message = `🌱 Commence doucement, il te reste ${Math.abs(diff).toFixed(1)} kg`;
    else if(progress<50) message = `✨ Tu avances bien ! Encore ${Math.abs(diff).toFixed(1)} kg`;
    else if(progress<75) message = `🏃‍♀️ Super progression ! Plus que ${Math.abs(diff).toFixed(1)} kg`;
    else message = `🔥 Presque arrivé ! Seulement ${Math.abs(diff).toFixed(1)} kg restants`;

    weightMotivation.textContent = message;
  } else {
    weightProgress.style.width="0%";
    weightMotivation.textContent="";
  }

  localStorage.setItem("weights", JSON.stringify(weights));
  localStorage.setItem("weightGoal", weightGoal);
}

document.getElementById("add-weight").addEventListener("click", ()=>{
  const value = parseFloat(weightValueInput.value);
  if(!value) return alert("Poids invalide !");
  const date = new Date().toLocaleDateString("fr-FR");
  weights.push({date,value});
  renderWeights();
  weightValueInput.value="";
});

document.getElementById("save-weight-goal").addEventListener("click", ()=>{
  const goal = parseFloat(weightGoalInput.value);
  if(!goal) return alert("Objectif invalide !");
  weightGoal = goal;
  renderWeights();
});

document.getElementById("reset-weights").addEventListener("click", ()=>{
  if(!confirm("Réinitialiser le suivi du poids ?")) return;
  weights = [];
  weightGoal = null;
  renderWeights();
});

renderWeights();

/* ================= Challenge ================= */
let challenge = JSON.parse(localStorage.getItem("challenge")) || { active:false, name:"", days:0, done:[] };

const challengeTitle = document.getElementById("challenge-title");
const challengeDuration = document.getElementById("challenge-duration");
const challengeDoneCount = document.getElementById("challenge-done-count");
const challengeProgress = document.getElementById("challenge-progress");
const challengeActiveDiv = document.getElementById("challenge-active");

function renderChallenge(){
  if(challenge.active){
    challengeActiveDiv.style.display="block";
    challengeTitle.textContent = challenge.name;
    challengeDuration.textContent = challenge.days;
    challengeDoneCount.textContent = challenge.done.length;
    challengeProgress.max = challenge.days;
    challengeProgress.value = challenge.done.length;
  } else {
    challengeActiveDiv.style.display="none";
  }
  localStorage.setItem("challenge", JSON.stringify(challenge));
}

document.getElementById("start-challenge").addEventListener("click", ()=>{
  const name = document.getElementById("challenge-name").value.trim();
  const days = parseInt(document.getElementById("challenge-days").value);
  if(!name || !days) return alert("Remplis tous les champs !");
  challenge = { active:true, name, days, done:[] };
  renderChallenge();
});

document.getElementById("challenge-done").addEventListener("click", ()=>{
  const today = new Date().toLocaleDateString("fr-FR");
  if(!challenge.done.includes(today)){
    challenge.done.push(today);
    renderChallenge();
  }
});

document.getElementById("reset-challenge").addEventListener("click", ()=>{
  if(!confirm("Réinitialiser ce challenge ?")) return;
  challenge = { active:false, name:"", days:0, done:[] };
  renderChallenge();
});

renderChallenge();
