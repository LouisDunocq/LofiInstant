console.log("Ça marche !");

const pathSounds = "Media/Audio_egalises/"
/* initialisation des sons et implémentation */

const sounds = [
    // ==================== NATURE ====================
    {
        name: "Bird",
        category: "Nature",
        file: `${pathSounds}bird.mp3`,
        icon: "fa-dove"
    },
    {
        name: "Wind",
        category: "Nature",
        file: `${pathSounds}wind.mp3`,
        icon: "fa-wind"
    },
    {
        name: "Forest",
        category: "Nature",
        file: "Media/forest.mp3",
        icon: "fa-tree"
    },
    {
        name: "River",
        category: "Nature",
        file: "Media/river.mp3",
        icon: "fa-water"
    },
    {
        name: "Leaves",
        category: "Nature",
        file: "Media/leaves.mp3",
        icon: "fa-leaf"
    },
    {
        name: "Crickets",
        category: "Nature",
        file: `${pathSounds}crickets.mp3`,
        icon: "fa-bug"
    },
    {
        name: "Frogs",
        category: "Nature",
        file: "Media/frogs.mp3",
        icon: "fa-frog"
    },
    {
        name: "Waterfall",
        category: "Nature",
        file: "Media/waterfall.mp3",
        icon: "fa-water"
    },

    // ==================== WEATHER ====================
    {
        name: "Rain",
        category: "Weather",
        file: `${pathSounds}rain.mp3`,
        icon: "fa-cloud-rain"
    },
    {
        name: "Heavy Rain",
        category: "Weather",
        file: "Media/heavy_rain.mp3",
        icon: "fa-cloud-showers-heavy"
    },
    {
        name: "Thunder",
        category: "Weather",
        file: "Media/thunder.mp3",
        icon: "fa-cloud-bolt"
    },
    {
        name: "Storm",
        category: "Weather",
        file: "Media/storm.mp3",
        icon: "fa-cloud-bolt"
    },
    {
        name: "Ocean",
        category: "Weather",
        file: "Media/ocean.mp3",
        icon: "fa-water"
    },
    {
        name: "Dripping",
        category: "Weather",
        file: "Media/dripping.mp3",
        icon: "fa-droplet"
    },

    // ==================== INTERIOR ====================
    {
        name: "Fireplace",
        category: "Interior",
        file: `${pathSounds}fireplace.mp3`,
        icon: "fa-fire"
    },
    {
        name: "Vinyl",
        category: "Interior",
        file: `${pathSounds}vinyl.mp3`,
        icon: "fa-record-vinyl"
    },
    {
        name: "Coffee Shop",
        category: "Interior",
        file: "Media/cafe.mp3",
        icon: "fa-mug-hot"
    },
    {
        name: "Typing",
        category: "Interior",
        file: `${pathSounds}typing.mp3`,
        icon: "fa-keyboard"
    },
    {
        name: "Clock",
        category: "Interior",
        file: `${pathSounds}clock.mp3`,
        icon: "fa-clock"
    },
    {
        name: "Page Turning",
        category: "Interior",
        file: `${pathSounds}page_turn.mp3`,
        icon: "fa-book-open"
    },

    // ==================== CITY ====================
    {
        name: "City",
        category: "City",
        file: "Media/city.mp3",
        icon: "fa-city"
    },
    {
        name: "Traffic",
        category: "City",
        file: "Media/traffic.mp3",
        icon: "fa-car"
    },
    {
        name: "Train",
        category: "City",
        file: `${pathSounds}train.mp3`,
        icon: "fa-train"
    },
    {
        name: "Crowd",
        category: "City",
        file: "Media/crowd.mp3",
        icon: "fa-users"
    },

    // ==================== SOUND TEXTURES ====================
    {
        name: "Cassette",
        category: "Textures",
        file: "Media/cassette.mp3",
        icon: "fa-tape"
    },
    {
        name: "White Noise",
        category: "Textures",
        file: "Media/white_noise.mp3",
        icon: "fa-wave-square"
    },
    {
        name: "Pink Noise",
        category: "Textures",
        file: "Media/pink_noise.mp3",
        icon: "fa-wave-square"
    },
    {
        name: "Brown Noise",
        category: "Textures",
        file: "Media/brown_noise.mp3",
        icon: "fa-wave-square"
    },

    // ==================== DDLC ====================
    {
        name: "My Confession",
        category: "Doki Doki Literature Club",
        file: `${pathSounds}My Confession (ddlc).mp3`,
        icon: "fa-solid fa-heart-crack"
    },
    {
        name: "Piece by Piece",
        category: "Doki Doki Literature Club",
        file: `${pathSounds}Piece by Piece (ddlc plus).mp3`,
        icon: "fa-book"
    },
    {
        name: "Dusk",
        category: "Doki Doki Literature Club",
        file: `${pathSounds}Dusk (ddlc plus).mp3`,
        icon: "fa-star"
    }
];

// la liste des fonds
const fonds = [
    { name: "Default", image: "Media/bg/default.jpg", couleur: "#A970FF" },
    { name: "Misty Forest", image: "Media/bg/wood.jpg", couleur: "#9FC1D6" },
    { name: "Rainy Leaves", image: "Media/bg/nature-rain.jpg", couleur: "#7FE3C8" },
    { name: "Rainy Street", image: "Media/bg/rain-city.jpg", couleur: "#C9D1D9" },
    { name: "Porsche", image: "Media/bg/porsche.jpg", couleur: "#FF7A59" },
    { name: "City Night", image: "Media/bg/anime-girl-in-city.jpg", couleur: "#6CD9D0" },
    // { name: "Pluie", image: "Media/pluie.jpg", couleur: "#7FB8FF" },
];

/* ===== Les fonds ===== */
let minuteur = null;
const sauvegarde = localStorage.getItem("indexFond");
let indexFond = 0;   // numéro du fond actuel
if (sauvegarde !== null || sauvegarde <= fonds.length - 1 ) {
  indexFond = Number(sauvegarde);
}
const nomFond = document.getElementById("nomFond");

// affiche le fond qui correspond à indexFond
function afficherFond() {
    const fond = fonds[indexFond];

    // l'image : ici le chemin part de index.html (donc "Media/..."), alors que dans le CSS il partait du fichier CSS (donc "../Media/...")
    document.body.style.backgroundImage = `url("${fond.image}")`;

    const assombrissement = 0.55;  // intensité assombrissement fond
    // superpositipn deux images (l'assombrissement et l'image de fond)
    document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, ${assombrissement}), rgba(0, 0, 0, ${assombrissement})), url("${fond.image}")`;

    // la couleur : on change la variable CSS sur <html> (:root), donc tous les éléments qui l'utilisent changent d'un coup
    document.documentElement.style.setProperty("--couleur-secondaire", fond.couleur);

    // on affiche le nom, puis on le cache au bout de 2 secondes
    nomFond.textContent = fond.name;
    nomFond.classList.add("visible");
    clearTimeout(minuteur); // on annule l'ancien minuteur (sinon le nom disparaîtrait trop tôt)
    minuteur = setTimeout(() => nomFond.classList.remove("visible"), 2000);

    // save du fond utilisé (pour les cas de rechargement/réouverture page)
    localStorage.setItem("indexFond", indexFond);
}

// fond precedent
document.getElementById("fondPrecedent").addEventListener("click", function() {
    if (indexFond !== 0) {
        indexFond = indexFond - 1;
    }
    else {
        indexFond = fonds.length - 1;
    }
    afficherFond();
});

// fond suivant
document.getElementById("fondSuivant").addEventListener("click", function() {
    indexFond = (indexFond + 1) % fonds.length;
    afficherFond();
});

// pour afficher le premier fond dès le chargement de la page
afficherFond();


// le haut-parleur (le même pour toutes les cartes, donc on l'écrit une seule fois ici)
const hautParleurSVG = `<svg viewBox="-10 -14 52 52" xmlns="http://www.w3.org/2000/svg" width="50">
    <g stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="transparent">
        <path stroke-width="4" fill="white" d="M8 9H5v6h3l5 4V5L8 9z"></path>
        <path d="M18.5 8a3.657 5 0 010 8" class="low hidden"></path>
        <path d="M23 6a2.657 6.5 0 010 12" class="medium hidden"></path>
        <path d="M27 3a3.5 9.1 0 010 18" class="high hidden"></path>
        <path d="M20 9L26 15M26 9L20 15" class="mute hidden"></path>
    </g>
</svg>`;

const soundContainer = document.getElementById("sound-container");

// pour retenir la grille de chaque catégorie déjà créée, par exemple : categories["Nature"] = la grille de Nature
const categories = {};

sounds.forEach(function(sound) {

    // création d'une catégorie si elle n'existe pas
    if (!categories[sound.category]) {
        const bloc = document.createElement("div");
        bloc.classList.add("categorie");
        bloc.id = sound.category.toLowerCase();  // attribution de l'id

        const titre = document.createElement("h2");
        titre.textContent = sound.category;
        bloc.appendChild(titre);

        const grille = document.createElement("div");
        grille.classList.add("main-container");
        bloc.appendChild(grille);

        soundContainer.appendChild(bloc);
        categories[sound.category] = grille;   // on retient la grille pour les prochains sons
    }

    // carte du son
    const carte = document.createElement("div");
    carte.classList.add("box");
    carte.innerHTML = `
        <audio loop preload="none">
            <source src="${sound.file}">
        </audio>
        <i class="fa-solid ${sound.icon}"></i>
        <div class="field">
            ${hautParleurSVG}
            <input type="range" class="volume" min="0" max="100" value="0">
        </div>
        <h3>${sound.name}</h3>
    `;

    // on met la carte dans la grille de SA catégorie
    categories[sound.category].appendChild(carte);
});

/* ===== Volume général ===== */

// volume général de 0 à 1 (1 = 100%), il multiplie le volume de chaque son
let volumeGlobal = 1;

// liste des fonctions "recalcule le volume de ce son", une par son (on les appelle quand le volume général change)
const majVolumesSons = [];


/* ===== Une barre de volume (haut-parleur + slider) ===== */

/**
 * Relie le slider et le haut-parleur d'une barre de volume (utilisé pour les sons ET pour le volume général).
 * Gère le dessin du haut-parleur et le clic qui coupe/remet le son avec un fondu.
 * @param {HTMLElement} conteneur l'élément qui contient le slider et le haut-parleur
 * @param {Function} quandChange fonction appelée avec la valeur du slider (0 à 100) à chaque changement
 * @returns {HTMLInputElement} le slider
 */
function initialiserBarre(conteneur, quandChange) {

  // récupération des éléments DE CE CONTENEUR (on cherche dedans et pas dans tout le document)
  const slider = conteneur.querySelector(".volume");
  const hautParleur = conteneur.querySelector("svg");
  // les 4 petits dessins du haut-parleur : low, medium, high, mute (dans cet ordre)
  const ondes = Array.from(conteneur.querySelectorAll(".low, .medium, .high, .mute"));

  let dernierVolume = 50;   // volume à retrouver quand on réactive le son
  let fondu = null;         // sert à arrêter un fondu en cours si on reclique

  // met à jour le dessin du haut-parleur puis prévient celui qui utilise la barre
  function appliquer() {
    const valeur = Number(slider.value);

    // niveau du haut-parleur : 3 = fort, 2 = moyen, 1 = faible, 0 = muet
    const niveau = valeur >= 70 ? 3 : (valeur >= 30 ? 2 : (valeur > 0 ? 1 : 0));
    ondes.forEach(onde => onde.classList.add("hidden"));
    if (niveau === 0) {
      ondes[3].classList.remove("hidden");   // la croix du mute
    }
    for (let i = 0; i < niveau; i++) {
      ondes[i].classList.remove("hidden");
    }

    quandChange(valeur);
  }

  // "input" = se déclenche pendant qu'on glisse la barre (avec "change", ça ne réagissait qu'au relâchement)
  slider.addEventListener("input", appliquer);

  // clic sur le haut-parleur : fondu jusqu'à 0, ou retour au dernier volume
  hautParleur.addEventListener("click", function() {
    clearInterval(fondu);   // on coupe l'éventuel fondu précédent (sinon ils s'additionnent)

    let cible;
    if (Number(slider.value) > 0) {
      dernierVolume = Number(slider.value);   // on retient le volume avant de couper
      cible = 0;
    }
    else {
      cible = dernierVolume;
    }

    // toutes les 10 ms le slider avance de 1 vers la cible
    fondu = setInterval(() => {
      const valeur = Number(slider.value);
      if (valeur === cible) {
        clearInterval(fondu);
        return;
      }
      slider.value = valeur < cible ? valeur + 1 : valeur - 1;
      appliquer();   // changer .value dans le code ne déclenche pas "input", donc on l'appelle nous-mêmes
    }, 10);
  });

  appliquer();
  return slider;
}


/* ===== Les sons d'ambiance ===== */

/**
 * Prépare UNE carte de son : relie sa barre de volume à son audio.
 * On appelle cette fonction pour chaque carte, donc pas besoin de recopier le code pour chaque son !
 * @param {HTMLElement} box la carte (la div "box") à préparer
 */
function initialiserSon(box) {

  const audio = box.querySelector("audio");
  const slider = box.querySelector(".volume");

  // initialisation : tout est à 0 au départ
  audio.volume = 0;
  slider.value = 0;

  // appelée à chaque changement du slider de CE son
  function changerVolume(valeur) {
    // volume réel = volume du son x volume général (le volume d'un audio va de 0 à 1, le slider de 0 à 100)
    audio.volume = (valeur / 100) * volumeGlobal;

    if (valeur === 0) {
      audio.pause();
    }
    else if (audio.paused) {
      // play() peut échouer (fichier introuvable...), le catch évite l'erreur rouge dans la console
      audio.play().catch(erreur => console.warn("Lecture impossible : ", erreur.message));
    }
  }

  initialiserBarre(box, changerVolume);

  // quand le volume général bouge, on recalcule juste le volume de ce son (sans toucher à la lecture)
  majVolumesSons.push(function() {
    audio.volume = (Number(slider.value) / 100) * volumeGlobal;
  });
}

// on prépare toutes les cartes de la page d'un coup
document.querySelectorAll(".box").forEach(initialiserSon);


/* ===== Barre du volume général (footer) ===== */

initialiserBarre(document.querySelector(".volumeGlobal"), function(valeur) {
  volumeGlobal = valeur / 100;
  majVolumesSons.forEach(maj => maj());   // on prévient tous les sons
});

console.log("JS chargé 👍");