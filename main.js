// ================================
// TOGGLE GLOBAL NOTIFICATIONS
// ================================
const notifToggle = document.getElementById("notifToggle");
const notifStatus = document.getElementById("notifStatus");
const testNotifBtn = document.getElementById("testNotif");

// Charger l'état depuis localStorage
notifToggle.checked = localStorage.getItem("notifEnabled") === "true";
notifStatus.textContent = notifToggle.checked ? "Notifications activées 🔔" : "Notifications désactivées ❌";

// ================================
// FONCTION ENVOYER NOTIFICATION
// ================================
function envoyerNotification(titre, message, icone = "images/fireball.png") {
    if (Notification.permission === "granted") {
        new Notification(titre, { body: message, icon: icone, vibrate: [200, 100, 200] });
    }
}

// ================================
// PLANIFIER NOTIFICATIONS FIXES
// ================================
function planifierRappel(heure, minute, message) {
    const maintenant = new Date();
    const notifTime = new Date();
    notifTime.setHours(heure, minute, 0, 0);
    if (notifTime < maintenant) notifTime.setDate(notifTime.getDate() + 1);
    const diff = notifTime - maintenant;

    setTimeout(() => {
        envoyerNotification("🔥 Fireball !", message);
        planifierRappel(heure, minute, message); // Replanifie le lendemain
    }, diff);
}

// ================================
// DEMANDER PERMISSION ET PLANIFIER
// ================================
function activerNotifications() {
    if (Notification.permission === "default") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                notifStatus.textContent = "Notifications activées 🔔";
                lancerRappels();
            } else {
                notifToggle.checked = false;
                localStorage.setItem("notifEnabled", false);
                notifStatus.textContent = "Notifications désactivées ❌";
                alert("Tu as refusé les notifications.");
            }
        });
    } else if (Notification.permission === "granted") {
        lancerRappels();
    } else {
        notifToggle.checked = false;
        localStorage.setItem("notifEnabled", false);
        notifStatus.textContent = "Notifications désactivées ❌";
    }
}

// ================================
// LANCER TOUS LES RAPPELS FIXES
// ================================
function lancerRappels() {
    // Rappels fixes journaliers
    planifierRappel(6, 0, "🚀 N'oublie pas d'aller dans l'application Wellnest !");
    planifierRappel(8, 0, "🚀 N'oublie pas d'aller dans l'application Wellnest !");
    planifierRappel(13, 0, "🚀 N'oublie pas d'aller dans l'application Wellnest !");
    planifierRappel(20, 30, "🌙 N'oublie pas d'aller dans l'application Wellnest !");
}

// ================================
// GESTION DU TOGGLE
// ================================
notifToggle.addEventListener("change", () => {
    localStorage.setItem("notifEnabled", notifToggle.checked);
    if (notifToggle.checked) activerNotifications();
    else notifStatus.textContent = "Notifications désactivées ❌";
});

// ================================
// BOUTON TEST NOTIF
// ================================
testNotifBtn?.addEventListener("click", () => {
    if (Notification.permission === "granted") {
        envoyerNotification("🔥 Fireball Test !", "Ceci est une notification test pour Wellnest !");
    } else {
        alert("Tu dois d'abord activer les notifications !");
    }
});

// ================================
// INITIALISATION AU CHARGEMENT
// ================================
document.addEventListener("DOMContentLoaded", () => {
    if (notifToggle.checked) activerNotifications();
});

// ================================
// SERVICE WORKER (PWA)
// ================================
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('✅ Service Worker enregistré', reg))
    .catch(err => console.log('❌ Erreur Service Worker', err));
}

// ================================
// FIREBASE MESSAGING (Notifications push)
// ================================
if (firebase && firebase.messaging) {
    const messaging = firebase.messaging();
    
    // Obtenir token pour push notifications
    messaging.getToken({ vapidKey: 'VOTRE_VAPID_KEY_ICI' })
    .then(currentToken => {
        if (currentToken) {
            console.log("Token Firebase Messaging:", currentToken);
            // Ici, envoyer le token à ton serveur si nécessaire
        } else {
            console.log('Aucun token disponible. Demande la permission pour notifications.');
        }
    }).catch(err => console.log('Erreur récupération token:', err));

    // Gestion des notifications reçues en foreground
    messaging.onMessage(payload => {
        console.log('Notification reçue (foreground):', payload);
        const { title, body, icon } = payload.notification;
        envoyerNotification(title, body, icon);
    });
}

document.addEventListener("DOMContentLoaded", async () => {
  if (!("Notification" in window)) {
    alert("Notifications non supportées");
    return;
  }

  const permission = await Notification.requestPermission();
  console.log("Permission:", permission);

  if (permission === "granted") {
    setTimeout(() => {
      new Notification("🔥 Test Wellnest", {
        body: "Si tu vois ça, tout est OK 🎉",
        icon: "icons/icon-192.png"
      });
    }, 3000);
  }
});