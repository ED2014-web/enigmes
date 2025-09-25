let player = {
  name: "",
  score: 0,
  zone: "Entrée",
  doors: {},
  pieces: 0
};

const zones = {
  "Entrée": {
    description: "Tu es devant le Manoir. Une porte verrouillée bloque l'accès.",
    actions: [
      { type: "door", code: "7391", target: "Hall des Leviers" }
    ]
  },
  "Hall des Leviers": {
    description: "Trois leviers sont devant toi. Trouve la bonne séquence !",
    actions: [
      { type: "puzzle", puzzle: "Séquence de leviers (2-1-3)", target: "Couloir des Plateformes" }
    ]
  },
  "Couloir des Plateformes": {
    description: "Des plateformes instables. Appuie sur le bouton au bon moment !",
    actions: [
      { type: "button", target: "Bibliothèque" }
    ]
  },
  "Bibliothèque": {
    description: "Une immense bibliothèque remplie de livres et de pièces.",
    actions: [
      { type: "collect", item: "piece" },
      { type: "door", code: "4827", target: "Grenier" }
    ]
  },
  "Grenier": {
    description: "Le grenier sombre contient des gemmes magiques.",
    actions: [
      { type: "collect", item: "Gem1" },
      { type: "collect", item: "Gem2" },
      { type: "collect", item: "Gem3" },
      { type: "door", code: "6153", target: "Salle des Combinaisons" }
    ]
  },
  "Salle des Combinaisons": {
    description: "Combine les gemmes pour créer la clé finale.",
    actions: [
      { type: "combine", items: ["Gem1","Gem2","Gem3"], target: "Chambre du Boss" }
    ]
  },
  "Chambre du Boss": {
    description: "Un monstre garde la sortie !",
    actions: [
      { type: "monster", target: "Sortie" }
    ]
  },
  "Sortie": {
    description: "Bravo ! Tu as terminé le Manoir des Mystères 🎉",
    actions: []
  }
};

function login() {
  const username = document.getElementById("username").value.trim();
  if (!username) return;
  const save = localStorage.getItem("manoir_"+username);
  if (save) {
    player = JSON.parse(save);
  } else {
    player.name = username;
  }
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");
  document.getElementById("welcome").innerText = "Bienvenue, " + player.name;
  updateUI();
}

function updateUI() {
  document.getElementById("score").innerText = player.score;
  const zone = zones[player.zone];
  const container = document.getElementById("zone-container");
  container.innerHTML = `<h3 class='zone-title'>${player.zone}</h3><p>${zone.description}</p>`;
  zone.actions.forEach(action => {
    if (action.type === "door") {
      container.innerHTML += `<div class='item' onclick='tryDoor("${action.code}","${action.target}")'>🚪 Porte (code)</div>`;
    } else if (action.type === "puzzle") {
      container.innerHTML += `<div class='item' onclick='solvePuzzle("${action.target}")'>🎚️ Résoudre le puzzle</div>`;
    } else if (action.type === "button") {
      container.innerHTML += `<div class='item' onclick='pressButton("${action.target}")'>🔘 Bouton</div>`;
    } else if (action.type === "collect") {
      container.innerHTML += `<div class='item' onclick='collectItem("${action.item}")'>💎 Ramasser ${action.item}</div>`;
    } else if (action.type === "combine") {
      container.innerHTML += `<div class='item' onclick='combineItems(${JSON.stringify(action.items)},"${action.target}")'>⚗️ Combiner</div>`;
    } else if (action.type === "monster") {
      container.innerHTML += `<div class='item' onclick='fightMonster("${action.target}")'>👹 Combattre le monstre</div>`;
    }
  });
  saveGame();
}

function tryDoor(code, target) {
  const entered = prompt("Entre le code :");
  if (entered === code) {
    alert("✅ Porte ouverte !");
    player.zone = target;
    player.score += 50;
  } else {
    alert("❌ Mauvais code !");
    player.score -= 10;
  }
  updateUI();
}

function solvePuzzle(target) {
  const answer = prompt("Trouve la séquence (indice : 2-1-3)");
  if (answer === "213") {
    alert("✅ Puzzle résolu !");
    player.zone = target;
    player.score += 100;
  } else {
    alert("❌ Échec !");
    player.score -= 20;
  }
  updateUI();
}

function pressButton(target) {
  alert("✅ Tu as appuyé au bon moment !");
  player.zone = target;
  player.score += 30;
  updateUI();
}

function collectItem(item) {
  alert("✅ Tu as ramassé " + item);
  player[item] = true;
  player.score += 10;
  updateUI();
}

function combineItems(items, target) {
  if (items.every(it => player[it])) {
    alert("✅ Tu as créé la clé finale !");
    player.zone = target;
    player.score += 150;
  } else {
    alert("❌ Il te manque des objets !");
  }
  updateUI();
}

function fightMonster(target) {
  const win = Math.random() > 0.3;
  if (win) {
    alert("✅ Tu as vaincu le monstre !");
    player.zone = target;
    player.score += 200;
  } else {
    alert("❌ Le monstre t'a blessé ! -50 points");
    player.score -= 50;
  }
  updateUI();
}

function saveGame() {
  localStorage.setItem("manoir_"+player.name, JSON.stringify(player));
}

function resetGame() {
  localStorage.removeItem("manoir_"+player.name);
  location.reload();
}
