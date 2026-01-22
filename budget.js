document.addEventListener("DOMContentLoaded", () => {

  const $ = id => document.getElementById(id);

  // Elements
  const revenuNom = $("revenu-nom");
  const revenuMontant = $("revenu-montant");
  const revenuDate = $("revenu-date");

  const chargeNom = $("charge-nom");
  const chargeMontant = $("charge-montant");

  const depenseNom = $("depense-nom");
  const depenseMontant = $("depense-montant");
  const depenseDate = $("depense-date");

  const listeRevenus = $("liste-revenus");
  const listeCharges = $("liste-charges");
  const listeDepenses = $("liste-depenses");

  const totalRevenusEl = $("total-revenus");
  const totalChargesEl = $("total-charges");
  const totalDepensesEl = $("total-depenses");
  const soldeRestantEl = $("solde-restant");

  const objectifInput = $("objectif-budget");
  const objectifInfo = $("objectif-info");

  // Données
  let revenus = JSON.parse(localStorage.getItem("budget_revenus")) || [];
  let charges = JSON.parse(localStorage.getItem("budget_charges")) || [];
  let depenses = JSON.parse(localStorage.getItem("budget_depenses")) || [];
  let objectif = Number(localStorage.getItem("budget_objectif")) || 0;

  // ===== Fonctions =====
  function saveData() {
    localStorage.setItem("budget_revenus", JSON.stringify(revenus));
    localStorage.setItem("budget_charges", JSON.stringify(charges));
    localStorage.setItem("budget_depenses", JSON.stringify(depenses));
    localStorage.setItem("budget_objectif", objectif);
  }

  function renderList(ul, data, key) {
    ul.innerHTML = "";
    data.forEach((item, i) => {
      const li = document.createElement("li");
      li.innerHTML = `${item.nom} – ${item.montant} € ${item.date ? `(${item.date})` : ""} <button>🗑️</button>`;
      li.querySelector("button").onclick = () => {
        data.splice(i, 1);
        saveData();
        render();
      };
      ul.appendChild(li);
    });
  }

  function renderTotals() {
    const totalR = revenus.reduce((s, r) => s + r.montant, 0);
    const totalC = charges.reduce((s, c) => s + c.montant, 0);
    const totalD = depenses.reduce((s, d) => s + d.montant, 0);
    const solde = totalR - totalC - totalD;

    totalRevenusEl.textContent = `Total revenus : ${totalR} €`;
    totalChargesEl.textContent = `Total charges : ${totalC} €`;
    totalDepensesEl.textContent = `Total dépenses : ${totalD} €`;
    soldeRestantEl.textContent = `Solde restant : ${solde} €`;

    if (objectif > 0) {
      const restant = objectif - solde;
      if (restant > 0) {
        const phrases = [
          `💪 Encore ${restant} € pour atteindre ton objectif !`,
          `✨ Plus que ${restant} € et tu y es !`,
          `🌟 Objectif proche, garde le rythme !`,
          `🔥 Tu peux le faire, plus que ${restant} € !`
        ];
        objectifInfo.textContent = phrases[Math.floor(Math.random() * phrases.length)];
      } else {
        objectifInfo.textContent = "🎉 Objectif atteint ! Tu es incroyable 💛";
      }
    } else {
      objectifInfo.textContent = "—";
    }
  }

  function render() {
    renderList(listeRevenus, revenus, "budget_revenus");
    renderList(listeCharges, charges, "budget_charges");
    renderList(listeDepenses, depenses, "budget_depenses");
    renderTotals();
  }

  // ===== Événements =====
  $("add-revenu").onclick = () => {
    if (!revenuNom.value || !revenuMontant.value || !revenuDate.value) return alert("Remplis tous les champs du revenu");
    revenus.push({ nom: revenuNom.value, montant: +revenuMontant.value, date: revenuDate.value });
    saveData();
    render();
    revenuNom.value = revenuMontant.value = revenuDate.value = "";
  };

  $("add-charge").onclick = () => {
    if (!chargeNom.value || !chargeMontant.value) return alert("Remplis tous les champs de la charge");
    charges.push({ nom: chargeNom.value, montant: +chargeMontant.value });
    saveData();
    render();
    chargeNom.value = chargeMontant.value = "";
  };

  $("add-depense").onclick = () => {
    if (!depenseNom.value || !depenseMontant.value || !depenseDate.value) return alert("Remplis tous les champs de la dépense");
    depenses.push({ nom: depenseNom.value, montant: +depenseMontant.value, date: depenseDate.value });
    saveData();
    render();
    depenseNom.value = depenseMontant.value = depenseDate.value = "";
  };

  $("save-objectif").onclick = () => {
    if (!objectifInput.value) return alert("Indique un montant objectif");
    objectif = +objectifInput.value;
    saveData();
    render();
    objectifInput.value = "";
  };

  $("reset-budget").onclick = () => {
    if (!confirm("Tout supprimer ?")) return;
    revenus = [];
    charges = [];
    depenses = [];
    objectif = 0;
    saveData();
    render();
  };

  // ===== INIT =====
  render();
});