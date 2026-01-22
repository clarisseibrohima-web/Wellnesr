/* =========================
   THÈME
========================= */
const themeSelect = document.getElementById('themeSelect');

const savedTheme = localStorage.getItem('theme') || 'girlyViolet';
themeSelect.value = savedTheme;
applyTheme(savedTheme);

themeSelect.addEventListener('change', () => {
  const theme = themeSelect.value;
  applyTheme(theme);
});

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

/* =========================
   NOTIFICATIONS
========================= */
const notifToggle = document.getElementById('notifToggle');
const notifStatus = document.getElementById('notifStatus');

const notifEnabled = localStorage.getItem('notifications') === 'true';
notifToggle.checked = notifEnabled;
notifStatus.textContent = notifEnabled ? 'Notifications activées' : 'Notifications désactivées';

notifToggle.addEventListener('change', () => {
  localStorage.setItem('notifications', notifToggle.checked);
  notifStatus.textContent = notifToggle.checked ? 'Notifications activées' : 'Notifications désactivées';
});

// ================= RÉINITIALISATION GLOBALE =================
function resetAllData() {
  if(!confirm("🔥 Voulez-vous vraiment tout réinitialiser ?")) return;

  // Supprimer toutes les clés locales
  const keys = [
    'organisationTasks',
    'createdRoutines',
    'routineHistory',
    'tasks',
    'theme',
    'moods',
    'journal',
    'conseils',             // ajouté
    'routineCapillaire'     // ajouté
  ];
  keys.forEach(k => localStorage.removeItem(k));

  // Mettre à jour l'affichage
  renderTodayTasks();
  activeRoutineEl.innerHTML = '<p>Aucune routine en cours.</p>';
  routineHistoryEl.innerHTML = '<li>Aucune routine trouvée.</li>';
  focusOverlay.classList.add('hidden');

  alert("✅ Toutes les données ont été réinitialisées !");
}
/* =========================
   MESSAGE APRÈS RESET
========================= */
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('justReset') === 'true') {
    const mainSections = document.querySelectorAll('main section.carte');
    mainSections.forEach(section => {
      const msg = document.createElement('p');
      msg.textContent = '⚠️ Toutes les données ont été réinitialisées.';
      msg.style.color = '#ff4d4f';
      msg.style.fontWeight = 'bold';
      section.appendChild(msg);
    });
    localStorage.removeItem('justReset');
  }
});

// Vérifie si le navigateur supporte les notifications
if ("Notification" in window) {
    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            console.log("Notifications autorisées !");
        } else {
            console.log("Notifications refusées !");
        }
    });
}

// Fonction pour créer une notification stylée
function envoyerNotification(titre, message, icone = "images/fireball.png") {
    if (Notification.permission === "granted") {
        new Notification(titre, {
            body: message,
            icon: icone,
            vibrate: [200, 100, 200] // vibration sur mobile si supporté
        });
    }
}

// Exemple : notification pour le rappel d'ouvrir l'application
function rappelApplication() {
    envoyerNotification(
        "🚀 C'est l'heure !",
        "N'oublie pas d'aller dans l'application pour ta routine Fireball !",
        "images/fireball.png"
    );
}

// Exemple : notification de Fireball (rappel personnalisé)
function rappelFireball(message, heure) {
    const maintenant = new Date();
    const diff = heure.getTime() - maintenant.getTime();

    if (diff > 0) {
        setTimeout(() => {
            envoyerNotification(
                "🔥 Fireball !",
                message,
                "images/fireball.png"
            );
        }, diff);
    }
}

// Exemple d'utilisation
document.getElementById("testNotif").addEventListener("click", () => {
    // Notification immédiate pour tester
    rappelApplication();

    // Notification programmée dans 10 secondes
    const dixSecondes = new Date(new Date().getTime() + 10000);
    rappelFireball("N'oublie pas ta Fireball quotidienne !", dixSecondes);
});

