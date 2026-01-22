// ========== THEME GLOBAL ==========

// Sélection du select dans Paramètres
const choixTheme = document.getElementById('themeSelect');

// Charger le thème depuis localStorage
let theme = localStorage.getItem('theme') || 'clair';

// Fonction pour appliquer le thème
function appliquerTheme(theme) {
  // Supprime les anciennes classes de thème
  document.body.classList.remove('clair', 'jungle', 'coucherSoleil', 'girlyViolet', 'sombre');
  document.body.classList.add(theme);
}

// Appliquer le thème au chargement
appliquerTheme(theme);

// Si la page contient le select (Paramètres), on gère les changements
if (choixTheme) {
  choixTheme.value = theme;

  choixTheme.addEventListener('change', () => {
    const nouveauTheme = choixTheme.value;
    localStorage.setItem('theme', nouveauTheme);
    appliquerTheme(nouveauTheme);
  });
}