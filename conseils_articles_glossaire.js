/* ===============================
   CONSEILS DU JOUR
================================ */
const conseils = [
  "💧 Hydratez vos cheveux peu poreux.",
  "🧴 Appliquez une huile pénétrante.",
  "🥥 Utilisez une huile scellante.",
  "🛁 Pré-shampooing chaud pour nourrir la fibre.",
  "🧑‍🦱 Coiffures protectrices : tresses, twists, vanilles.",
  "💆‍♀️ Massage du cuir chevelu quotidien.",
  "🧴 Masques protéinés toutes les 3-4 semaines.",
  "🌿 Aloe vera pour apaiser et hydrater.",
  "🍯 Ajoutez du miel à vos masques hydratants.",
  "🕒 Shampooing doux toutes les 1-2 semaines.",
  "🌞 Protection solaire pour les cheveux.",
  "💨 Limiter l’usage de la chaleur.",
  "🌸 Crèmes légères ou gels à base d’eau pour définir les boucles.",
  "💦 Rincer à l’eau tiède pour meilleure pénétration.",
  "🥭 Beurre de mangue pour sceller l’hydratation.",
  "🧊 Rinçage froid pour refermer la cuticule.",
  "✨ Routine nocturne avec bonnet satin.",
  "🌴 Éviter les produits très lourds.",
  "💙 Vaporiser légèrement avant coiffage pour éviter casse.",
  "🍋 Vinaigre de cidre dilué pour brillance et pH équilibré.",
  "🪷 Sceller les pointes uniquement.",
  "💫 Hydratation avant coiffage protecteur.",
  "🌺 Twist-out ou braid-out pour lissage sans chaleur.",
  "💦 Sprays DIY eau+aloe+huile pénétrante.",
  "🍃 Glycérine ou miel pour humidité dans environnements secs.",
  "🧖‍♀️ Bain d’huile mensuel sous bonnet chaud.",
  "🕊️ Travailler petites sections pour soin uniforme.",
  "🔥 Réduire produits chauffants.",
  "💡 Ne coiffez jamais cheveux secs sans hydratation.",
  "🥥 Mélanges d’huiles adaptés (ex: jojoba+coco+ricin).",
  "🌿 Soins naturels : hibiscus, ortie.",
  "🛀 Deep conditioning hebdomadaire.",
  "✨ Routine minimaliste mais efficace.",
  "🌊 Sceller immédiatement l’hydratation.",
  "💆‍♀️ Démêlage doux sur cheveux humides.",
  "🏝️ Adapter coiffures selon saison.",
  "💎 Patience et régularité pour cheveux 4C peu poreux.",
  "💦 Utilise de l’eau tiède ou de la vapeur avant les soins.",
  "🔥 Fais des traitements profonds avec chaleur légère.",
  "🍃 Alterne la méthode LOC ou LCO (Liquide → Crème → Huile).",
  "🧴 Évite les produits très lourds ou riches en beurre.",
  "🐚 Clarifie régulièrement pour éviter l’accumulation de produits.",
  "🌞 Protège tes cheveux la nuit avec un bonnet en satin.",
  "💦 Vaporise légèrement d’eau + aloe vera en milieu de semaine.",
  "💧 Favorise les shampooings doux sans sulfates.",
  "🔄 Ajoute de l’humectant comme glycérine ou aloe vera.",
  "✂️ Limite les traitements trop riches en protéines."
];

/* ===============================
   ARTICLES CAPILLAIRES
================================ */
const articles = [
  {
    titre: "💧 Hydratation légère quotidienne",
    texte: "Pour les cheveux peu poreux, privilégiez les sprays ou brumes légères pour hydrater sans alourdir."
  },
  {
    titre: "🧴 Huiles pénétrantes avant l’eau",
    texte: "Appliquez des huiles pénétrantes comme jojoba ou amande douce avant votre leave-in pour meilleure absorption."
  },
  {
    titre: "🥥 Huiles scellantes",
    texte: "Utilisez de l’huile de coco ou du beurre de karité après l’hydratation pour retenir l’eau dans la fibre capillaire."
  },
  {
    titre: "🛁 Pré-shampooing chaud",
    texte: "Faites chauffer légèrement vos huiles avant de masser le cuir chevelu pour nourrir la fibre."
  },
  {
    titre: "🧑‍🦱 Coiffures protectrices",
    texte: "Tresses, twists, vanilles ou chignons bas protègent vos pointes et réduisent la casse."
  },
  {
    titre: "💆‍♀️ Massage du cuir chevelu",
    texte: "Un massage doux stimule la circulation sanguine et favorise la croissance."
  },
  {
    titre: "🔥 Deep Conditioning avec chaleur",
    texte: "Pour les cheveux peu poreux, utilise un steamer ou une serviette chaude avec ton masque pour ouvrir les cuticules et maximiser l’hydratation."
  },
  {
    titre: "💦 Méthode LOC/LCO expliquée",
    texte: "La méthode LOC ou LCO (Liquide/Leave‑in → Crème → Huile) aide à retenir l’eau dans les cheveux sans les alourdir, essentielle pour la porosité faible."
  },
  {
    titre: "🍃 Éviter les produits lourds",
    texte: "Les beurres très épais et certains silicones peuvent créer un dépôt qui empêche l’humidité de pénétrer. Privilégie les formulations légères et à base d’eau."
  },
  {
    titre: "🧴 Humectants et hydratation",
    texte: "Les humectants comme glycérine, miel ou aloe vera attirent l’humidité vers la fibre capillaire, idéal pour maintenir l’hydratation entre deux lavages."
  },
  {
    titre: "🐚 Clarifier pour mieux hydrater",
    texte: "La porosité faible peut entraîner une accumulation de produits ; un shampooing clarifiant une fois par mois aide à repartir sur une base propre."
  },
  {
    titre: "🎀 Protection nocturne",
    texte: "Couvre tes cheveux avec un bonnet en satin ou une taie en satin pour réduire la friction et conserver l’hydratation pendant la nuit."
  },
  {
    titre: "🌬️ Routine hydratation express",
    texte: "Le matin, un léger spray eau + aloe vera peut redonner de la vie à tes boucles sans surcharge de produits."
  }
];

/* ===============================
   GLOSSAIRE
================================ */
const glossaire = [
  { terme: "Porosité", definition: "Capacité du cheveu à absorber et retenir l’humidité." },
  { terme: "Leave-in", definition: "Produit hydratant sans rinçage pour maintenir l’humidité." },
  { terme: "Twist-out", definition: "Technique pour définir les boucles en twistant les mèches." },
  { terme: "Braid-out", definition: "Technique pour définir les boucles en tressant les mèches." },
  { terme: "Humectant", definition: "Ingrédient qui attire et retient l’humidité dans le cheveu." },
  { terme: "Deep conditioning", definition: "Traitement intensif avec masque hydratant ou protéiné pour nourrir les cheveux." },
  { terme: "LOC / LCO", definition: "Méthode de superposition des soins : Liquide → Crème → Huile ou Crème → Liquide → Huile." },
  { terme: "Steamer", definition: "Appareil diffusant de la vapeur pour ouvrir les cuticules et aider les cheveux peu poreux à absorber l’humidité." },
  { terme: "Clarifiant", definition: "Shampooing qui élimine les résidus de produits accumulés sur les cheveux." }
];

/* ===============================
   AFFICHAGE CONSEILS, ARTICLES ET GLOSSAIRE
================================ */
const conseilDiv = document.getElementById("conseilDuJour");
const btnConseil = document.getElementById("nouveauConseil");
const articleDiv = document.getElementById("articleDuJour");
const btnArticle = document.getElementById("nouvelArticle");
const termeDiv = document.getElementById("termeDuJour");
const listeGlossaire = document.getElementById("listeGlossaire");
const inputGlossaire = document.getElementById("rechercheGlossaire");

function afficherConseil() {
  const index = Math.floor(Math.random() * conseils.length);
  conseilDiv.textContent = conseils[index];
}

function afficherArticle() {
  const index = Math.floor(Math.random() * articles.length);
  articleDiv.innerHTML = `<strong>${articles[index].titre}</strong><p>${articles[index].texte}</p>`;
}

function afficherTermeDuJour() {
  const index = Math.floor(Math.random() * glossaire.length);
  termeDiv.innerHTML = `<strong>${glossaire[index].terme}</strong>: ${glossaire[index].definition}`;
}

function rechercheGlossaire() {
  const filtre = inputGlossaire.value.toLowerCase();
  listeGlossaire.innerHTML = "";
  glossaire.forEach(item => {
    if (item.terme.toLowerCase().includes(filtre)) {
      const div = document.createElement("div");
      div.className = "glossaire-item";
      div.innerHTML = `<strong>${item.terme}</strong>: ${item.definition}`;
      listeGlossaire.appendChild(div);
    }
  });
}

btnConseil.addEventListener("click", afficherConseil);
btnArticle.addEventListener("click", afficherArticle);
inputGlossaire.addEventListener("input", rechercheGlossaire);
document.addEventListener("DOMContentLoaded", () => {
  afficherConseil();
  afficherArticle();
  afficherTermeDuJour();
});



document.addEventListener("DOMContentLoaded", () => {
  const quizContainer = document.getElementById("quizContainer");
  const resetBtn = document.getElementById("resetQuiz");
  const quizResult = document.getElementById("quizResult");

  const questions = [
    { question: "Quelle est la porosité de tes cheveux ?", answers: ["Basse","Moyenne","Haute"] },
    { question: "Tes cheveux sont plutôt :", answers: ["Secs","Moyennement hydratés","Très hydratés"] },
    { question: "Fréquence de lavage ?", answers: ["1 fois / semaine","2 fois / semaine","3 fois / semaine"] },
    { question: "Fais-tu des soins profonds ?", answers: ["Oui, régulièrement","Parfois","Jamais"] },
    { question: "Tes cheveux sont souvent :", answers: ["Cassants","Bouclés mais forts","Très fragiles"] },
    { question: "Utilises-tu des coiffures protectrices ?", answers: ["Toujours","Parfois","Jamais"] },
    { question: "Tes pointes sont :", answers: ["Sèches","Bien hydratées","Fragiles"] }
  ];

  const conseils = {
    porosite: {"Basse":"Hydratation légère et chaleur douce","Moyenne":"Routine classique","Haute":"Sceller avec huiles et beurres"},
    hydratation: {"Secs":"Plus d'hydratation","Moyennement hydratés":"Maintenir l'équilibre","Très hydratés":"Parfait"},
    lavage: {"1 fois / semaine":"Lavage parfait","2 fois / semaine":"Ok","3 fois / semaine":"Attention à l'assèchement"},
    soinProfond: {"Oui, régulièrement":"Super","Parfois":"1 fois/2 semaines conseillé","Jamais":"Faire des soins profonds"},
    fragilite: {"Cassants":"Protéger et éviter manipulation agressive","Bouclés mais forts":"Bien","Très fragiles":"Soins nourrissants"},
    coiffure: {"Toujours":"Super","Parfois":"Faire plus souvent","Jamais":"Protective styles recommandés"},
    pointes: {"Sèches":"Hydrater régulièrement","Bien hydratées":"Parfait","Fragiles":"Couper pointes abîmées"}
  };

  let currentQuestion = 0;
  let userAnswers = [];

  function renderQuestion(){
    quizContainer.innerHTML = "";
    quizResult.innerHTML = "";

    if(currentQuestion >= questions.length){
      let resultatTexte = "<h4>💡 Résultat :</h4><ul>";
      const keys = ["porosite","hydratation","lavage","soinProfond","fragilite","coiffure","pointes"];
      userAnswers.forEach((ans,i)=>{
        const key = keys[i];
        if(conseils[key] && conseils[key][ans]){
          resultatTexte += `<li>${conseils[key][ans]}</li>`;
        }
      });
      resultatTexte += "</ul>";
      quizResult.innerHTML = resultatTexte;
      // Sauvegarde pour dashboard
      localStorage.setItem("quizResult", JSON.stringify(userAnswers.map((a,i)=>conseils[keys[i]][a])));
      return;
    }

    const q = questions[currentQuestion];
    const div = document.createElement("div");
    div.innerHTML = `<p>${q.question}</p>`;
    q.answers.forEach(ans=>{
      const btn = document.createElement("button");
      btn.textContent = ans;
      btn.style.margin="5px";
      btn.addEventListener("click", ()=>{
        userAnswers.push(ans);
        currentQuestion++;
        renderQuestion();
      });
      div.appendChild(btn);
    });
    quizContainer.appendChild(div);
  }

  resetBtn.addEventListener("click", ()=>{
    currentQuestion=0;
    userAnswers=[];
    renderQuestion();
  });

  renderQuestion();
});