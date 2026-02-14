// ===== LIVE SESSION FUNCTIONS =====

let canvas, ctx;
let initiativeOrder = [];
let currentTurn = 0;
let gridEnabled = true;
let sessionStartTime = Date.now();

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return;

  initializeSession();
  initializeCanvas();
  loadPlayerStats();
  loadPlayers();
});

// ===== INITIALIZE SESSION =====

function initializeSession() {
  const campaignId = Storage.get("currentCampaign");

  if (campaignId) {
    const campaign = DB.campaigns.getById(campaignId);
    if (campaign) {
      document.getElementById("sessionTitle").textContent =
        campaign.name + " - Session";
    }
  }

  // Create session record
  const sessionData = {
    campaignId: campaignId,
    startTime: new Date().toISOString(),
    playerCount: 0,
  };

  // Save session (optional - for history tracking)
  // DB.sessions.create(sessionData);
}

// ===== CANVAS & MAP =====

function initializeCanvas() {
  canvas = document.getElementById("gameMap");
  if (!canvas) return;

  ctx = canvas.getContext("2d");

  // Make canvas responsive
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  drawGrid();
}

function resizeCanvas() {
  const container = canvas.parentElement;
  const rect = container.getBoundingClientRect();

  canvas.width = rect.width - 40;
  canvas.height = rect.height - 40;

  drawGrid();
}

function drawGrid() {
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!gridEnabled) return;

  const gridSize = 50;

  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;

  // Vertical lines
  for (let x = 0; x <= canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Horizontal lines
  for (let y = 0; y <= canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
}

function uploadMap() {
  showToast("Map upload feature coming soon!", "info");
}

function clearMap() {
  if (confirm("Clear the map?")) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid();
    showToast("Map cleared", "success");
  }
}

function toggleGrid() {
  gridEnabled = !gridEnabled;
  drawGrid();
  showToast(gridEnabled ? "Grid enabled" : "Grid disabled", "info");
}

// ===== INITIATIVE TRACKER =====

function rollInitiative() {
  // Sample initiative rolls
  initiativeOrder = [
    {
      name: "Aragorn",
      initiative: Math.floor(Math.random() * 20) + 5,
      isPlayer: true,
    },
    {
      name: "Legolas",
      initiative: Math.floor(Math.random() * 20) + 4,
      isPlayer: true,
    },
    {
      name: "Gimli",
      initiative: Math.floor(Math.random() * 20) + 2,
      isPlayer: true,
    },
    {
      name: "Orc 1",
      initiative: Math.floor(Math.random() * 20) + 1,
      isPlayer: false,
    },
    {
      name: "Orc 2",
      initiative: Math.floor(Math.random() * 20) + 1,
      isPlayer: false,
    },
    {
      name: "Orc Chief",
      initiative: Math.floor(Math.random() * 20) + 3,
      isPlayer: false,
    },
  ];

  // Sort by initiative (highest first)
  initiativeOrder.sort((a, b) => b.initiative - a.initiative);
  currentTurn = 0;

  displayInitiativeOrder();
  addLogEntry(`Initiative rolled! ${initiativeOrder[0].name} goes first!`);
}

function displayInitiativeOrder() {
  const container = document.getElementById("initiativeList");
  if (!container) return;

  container.innerHTML = initiativeOrder
    .map(
      (entity, index) => `
        <div class="initiative-item ${index === currentTurn ? "active" : ""}">
            <span class="initiative-name">${entity.name}</span>
            <span class="initiative-value">${entity.initiative}</span>
        </div>
    `,
    )
    .join("");
}

function nextTurn() {
  currentTurn = (currentTurn + 1) % initiativeOrder.length;
  displayInitiativeOrder();

  const currentEntity = initiativeOrder[currentTurn];
  addLogEntry(`${currentEntity.name}'s turn`);
  showToast(`${currentEntity.name}'s turn`, "info");
}

// ===== PLAYERS STATUS =====

function loadPlayers() {
  const container = document.getElementById("playersStatusList");
  if (!container) return;

  // Sample player data
  const players = [
    { name: "Aragorn", hp: 45, maxHp: 52 },
    { name: "Legolas", hp: 38, maxHp: 45 },
    { name: "Gimli", hp: 50, maxHp: 50 },
  ];

  container.innerHTML = players
    .map((player) => {
      const hpPercent = (player.hp / player.maxHp) * 100;
      return `
            <div class="player-status-item">
                <div class="player-status-header">
                    <span class="player-name">${player.name}</span>
                    <span class="player-hp-text">${player.hp}/${player.maxHp}</span>
                </div>
                <div class="hp-bar-container">
                    <div class="hp-bar-fill" style="width: ${hpPercent}%"></div>
                </div>
            </div>
        `;
    })
    .join("");
}

function loadPlayerStats() {
  // Load current user's character if available
  const user = getCurrentUser();
  const characters = DB.characters.getByOwner(user.id);

  if (characters.length > 0) {
    const char = characters[0]; // Use first character

    document.getElementById("quickHP").textContent = char.currentHP || 45;
    document.getElementById("quickMaxHP").textContent = char.maxHP || 52;
    document.getElementById("quickAC").textContent = char.ac || 16;
    document.getElementById("quickInit").textContent =
      "+" + (char.initiative || 2);

    const hpPercent = ((char.currentHP || 45) / (char.maxHP || 52)) * 100;
    document.getElementById("quickHPBar").style.width = hpPercent + "%";
  }
}

// ===== COMBAT LOG =====

function addLogEntry(message = null) {
  const input = document.getElementById("logInput");
  const text = message || input.value.trim();

  if (!text) return;

  const logEntries = document.getElementById("logEntries");
  const timestamp = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const entry = document.createElement("div");
  entry.className = "log-entry";
  entry.innerHTML = `
        <span class="log-timestamp">[${timestamp}]</span>
        <span>${text}</span>
    `;

  logEntries.appendChild(entry);
  logEntries.scrollTop = logEntries.scrollHeight;

  if (!message) {
    input.value = "";
  }
}

function clearLog() {
  if (confirm("Clear combat log?")) {
    document.getElementById("logEntries").innerHTML = "";
    showToast("Log cleared", "success");
  }
}

// ===== QUICK ACTIONS =====

function rollAttack() {
  const result = rollDice(20, 1, 0);
  const totalWithBonus = result.total + 5; // +5 attack bonus

  let message = `Attack Roll: ${result.total} + 5 = ${totalWithBonus}`;

  if (result.isCritical) {
    message += " ⭐ CRITICAL HIT!";
  } else if (result.isFumble) {
    message += " ❌ CRITICAL MISS!";
  }

  addLogEntry(message);
  showToast(message, result.isCritical ? "success" : "info");
}

function rollSave() {
  const saves = [
    "Strength",
    "Dexterity",
    "Constitution",
    "Intelligence",
    "Wisdom",
    "Charisma",
  ];
  const randomSave = saves[Math.floor(Math.random() * saves.length)];
  const result = rollDice(20, 1, 0);

  const message = `${randomSave} Save: ${result.total}`;
  addLogEntry(message);
  showToast(message, "info");
}

function rollSkillCheck() {
  const skills = [
    "Perception",
    "Stealth",
    "Athletics",
    "Persuasion",
    "Investigation",
  ];
  const randomSkill = skills[Math.floor(Math.random() * skills.length)];
  const result = rollDice(20, 1, 0);

  const message = `${randomSkill} Check: ${result.total}`;
  addLogEntry(message);
  showToast(message, "info");
}

function castSpell() {
  const spells = [
    "Fireball",
    "Magic Missile",
    "Cure Wounds",
    "Shield",
    "Thunderwave",
  ];
  const randomSpell = spells[Math.floor(Math.random() * spells.length)];

  addLogEntry(`Cast ${randomSpell}!`);
  showToast(`Cast ${randomSpell}!`, "success");
}

// ===== DICE ROLLING =====

function rollSessionDice(sides) {
  const result = rollDice(sides, 1, 0);
  displaySessionDiceResult(result, sides);
  addLogEntry(`Rolled d${sides}: ${result.total}`);
}

function displaySessionDiceResult(result, sides) {
  const resultBox = document.getElementById("diceResultBox");
  if (!resultBox) return;

  let criticalText = "";
  if (result.isCritical) {
    criticalText =
      '<div style="color: var(--success-500); font-weight: 700; margin-top: 0.5rem;">CRITICAL!</div>';
  } else if (result.isFumble) {
    criticalText =
      '<div style="color: var(--danger-500); font-weight: 700; margin-top: 0.5rem;">FUMBLE!</div>';
  }

  resultBox.innerHTML = `
        <div class="dice-result-number" style="animation: rollDice 0.5s ease;">
            ${result.total}
        </div>
        <div class="dice-result-label">d${sides}</div>
        ${criticalText}
    `;
}

// ===== SESSION CONTROLS =====

function toggleMusic() {
  showToast("Music controls coming soon!", "info");
}

function quickDiceRoll() {
  const result = rollDice(20, 1, 0);
  displaySessionDiceResult(result, 20);
  addLogEntry(`Quick d20 roll: ${result.total}`);
}

function endSession() {
  if (
    confirm(
      "Are you sure you want to end this session? This will save your progress and return to the campaign.",
    )
  ) {
    const duration = Math.floor((Date.now() - sessionStartTime) / 1000 / 60); // minutes

    // Create session record
    const campaignId = Storage.get("currentCampaign");
    if (campaignId) {
      const campaign = DB.campaigns.getById(campaignId);
      const sessionNumber = (campaign.sessions?.length || 0) + 1;

      DB.sessions.create({
        campaignId: campaignId,
        campaignName: campaign.name,
        number: sessionNumber,
        date: new Date().toISOString(),
        duration: `${duration} minutes`,
        playerCount: 3,
        notes: "Session completed",
      });
    }

    showToast("Session ended. Saving...", "success");

    setTimeout(() => {
      window.location.href = "campaign.html";
    }, 1500);
  }
}
