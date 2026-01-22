document.addEventListener("DOMContentLoaded", () => {
  const etatInput = document.getElementById("etatCheveux");
  const produitsInput = document.getElementById("produitsJournal");
  const noteInput = document.getElementById("noteJournal");
  const photoInput = document.getElementById("photoInput");
  const listeJournal = document.getElementById("journalList");
  const btnAdd = document.getElementById("btnAdd");
  const btnInit = document.getElementById("initJournal");

  let editId = null; // ID de l'entrée en cours de modification

  // ===== AJOUT / MODIFICATION =====
  btnAdd.addEventListener("click", () => {
    const journal = JSON.parse(localStorage.getItem("journal")) || [];

    const entry = {
      id: editId || Date.now(),
      date: Date.now(),
      etat: etatInput.value,
      produits: produitsInput.value,
      note: noteInput.value,
      photos: []
    };

    // Si modification, garder les anciennes photos
    if (editId) {
      const old = journal.find(e => e.id === editId);
      if (old && old.photos) entry.photos = [...old.photos];
    }

    const files = [...photoInput.files];
    if (files.length > 0) {
      let loaded = 0;

      files.forEach(file => {
        // Support HEIC
        if (file.type === "image/heic" || file.name.toLowerCase().endsWith(".heic")) {
          heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 })
            .then(result => {
              const reader = new FileReader();
              reader.onload = () => {
                entry.photos.push(reader.result);
                loaded++;
                if (loaded === files.length) finalizeSave(journal, entry);
              };
              if (Array.isArray(result)) reader.readAsDataURL(result[0]);
              else reader.readAsDataURL(result);
            })
            .catch(err => {
              console.error("Erreur conversion HEIC :", err);
              loaded++;
              if (loaded === files.length) finalizeSave(journal, entry);
            });
        } else {
          // JPEG ou PNG classique
          const reader = new FileReader();
          reader.onload = () => {
            entry.photos.push(reader.result);
            loaded++;
            if (loaded === files.length) finalizeSave(journal, entry);
          };
          reader.readAsDataURL(file);
        }
      });
    } else {
      finalizeSave(journal, entry);
    }
  });

  function finalizeSave(journal, entry) {
    if (editId) {
      const index = journal.findIndex(e => e.id === editId);
      journal[index] = entry;
      editId = null;
      btnAdd.textContent = "➕ Ajouter";
    } else {
      journal.push(entry);
    }

    localStorage.setItem("journal", JSON.stringify(journal));
    resetForm();
    renderJournal();
  }

  // ===== AFFICHAGE DES ENTRÉES =====
  function renderJournal() {
    listeJournal.innerHTML = "";
    const journal = JSON.parse(localStorage.getItem("journal")) || [];
    journal.sort((a, b) => b.date - a.date).forEach(entry => {
      const card = document.createElement("div");
      card.className = "journal-card";

      card.innerHTML = `
        <strong>📅 ${new Date(entry.date).toLocaleDateString()}</strong>
        <div>🌿 ${entry.etat || "—"}</div>
        <div>🧴 ${entry.produits || ""}</div>
        <div>✏️ ${entry.note || ""}</div>
      `;

      // Galerie photos
      if (entry.photos.length > 0) {
        const gallery = document.createElement("div");
        gallery.className = "photo-gallery";

        entry.photos.forEach((src, idx) => {
          const div = document.createElement("div");
          div.className = "photo-item";

          const img = document.createElement("img");
          img.src = src;
          img.addEventListener("click", () => ouvrirPhoto(src));

          const delBtn = document.createElement("button");
          delBtn.textContent = "✕";
          delBtn.title = "Supprimer cette photo";
          delBtn.addEventListener("click", e => {
            e.stopPropagation();
            if (!confirm("Supprimer cette photo ?")) return;
            entry.photos.splice(idx, 1);
            localStorage.setItem("journal", JSON.stringify(
              journal.map(e => e.id === entry.id ? entry : e)
            ));
            renderJournal();
          });

          div.appendChild(img);
          div.appendChild(delBtn);
          gallery.appendChild(div);
        });

        card.appendChild(gallery);
      }

      // Boutons Modifier / Supprimer
      const btnGroup = document.createElement("div");
      btnGroup.className = "btn-group";

      const editBtn = document.createElement("button");
      editBtn.className = "edit";
      editBtn.textContent = "✏️";
      editBtn.title = "Modifier cette entrée";
      editBtn.addEventListener("click", () => {
        etatInput.value = entry.etat;
        produitsInput.value = entry.produits;
        noteInput.value = entry.note;
        editId = entry.id;
        btnAdd.textContent = "💾 Valider modification";
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete";
      deleteBtn.textContent = "🗑️";
      deleteBtn.title = "Supprimer cette entrée";
      deleteBtn.addEventListener("click", () => {
        if (!confirm("Supprimer cette entrée ?")) return;
        const updatedJournal = journal.filter(e => e.id !== entry.id);
        localStorage.setItem("journal", JSON.stringify(updatedJournal));
        renderJournal();
      });

      btnGroup.appendChild(editBtn);
      btnGroup.appendChild(deleteBtn);
      card.appendChild(btnGroup);

      listeJournal.appendChild(card);
    });
  }

  // ===== INITIALISER LE JOURNAL =====
  btnInit.addEventListener("click", () => {
    if (!confirm("⚠️ Supprimer tout le journal ?")) return;
    localStorage.removeItem("journal");
    listeJournal.innerHTML = "";
    resetForm();
    editId = null;
    btnAdd.textContent = "➕ Ajouter";
  });

  function resetForm() {
    etatInput.value = "";
    produitsInput.value = "";
    noteInput.value = "";
    photoInput.value = "";
  }

  renderJournal();
});

// ===== ZOOM PHOTO =====
const photoViewer = document.getElementById("photoViewer");
const photoViewerImg = document.getElementById("photoViewerImg");

function ouvrirPhoto(src) {
  photoViewerImg.src = src;
  photoViewer.classList.remove("hidden");
}

photoViewer.addEventListener("click", () => {
  photoViewer.classList.add("hidden");
  photoViewerImg.src = "";
});