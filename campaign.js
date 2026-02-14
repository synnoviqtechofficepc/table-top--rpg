// ===== CAMPAIGN MANAGEMENT =====

let currentCampaign = null;
let currentTab = "overview";

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return;

  const campaignId = Storage.get("currentCampaign");

  if (!campaignId) {
  const user = getCurrentUser();
  const campaigns = DB.campaigns.getByGM(user.id);

  if (campaigns.length > 0) {
    Storage.set("currentCampaign", campaigns[0].id);
    loadCampaign(campaigns[0].id);
    return;
  } else {
    showToast("No campaigns available", "error");
    setTimeout(() => (window.location.href = "dashboard.html"), 1500);
    return;
  }
}


  loadCampaign(campaignId);
});

// ===== LOAD CAMPAIGN =====

function loadCampaign(campaignId) {
  currentCampaign = DB.campaigns.getById(campaignId);

  if (!currentCampaign) {
    showToast("Campaign not found", "error");
    setTimeout(() => (window.location.href = "dashboard.html"), 2000);
    return;
  }

  // Populate form
  document.getElementById("campaignTitle").textContent = currentCampaign.name;
  document.getElementById("campaignName").value = currentCampaign.name || "";
  document.getElementById("campaignDescription").value =
    currentCampaign.description || "";

  // Generate invite code
  generateInviteCode();

  // Load current tab
  loadTabContent(currentTab);
  updateStatistics();
}

// ===== TAB MANAGEMENT =====

function switchTab(tabName) {
  // Update active tab button
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  // Hide all tabs
  document
    .querySelectorAll(".tab-content")
    .forEach((tab) => tab.classList.remove("active"));

  // Show selected tab
  document.getElementById(tabName + "Tab").classList.add("active");

  currentTab = tabName;
  loadTabContent(tabName);
}

function loadTabContent(tabName) {
  switch (tabName) {
    case "overview":
      loadSessionHistory();
      break;
    case "npcs":
      loadNPCs();
      break;
    case "quests":
      loadQuests();
      break;
    case "maps":
      loadMaps();
      break;
    case "players":
      loadPlayers();
      break;
  }
}

// ===== STATISTICS =====

function updateStatistics() {
  const sessions = DB.sessions.getByCampaign(currentCampaign.id);
  const npcs = currentCampaign.npcs || [];
  const quests = currentCampaign.quests || [];
  const activeQuestsCount = quests.filter((q) => !q.completed).length;
  const players = currentCampaign.players || [];

  document.getElementById("totalSessions").textContent = sessions.length;
  document.getElementById("totalPlayers").textContent = players.length;
  document.getElementById("totalNPCs").textContent = npcs.length;
  document.getElementById("activeQuests").textContent = activeQuestsCount;
}

// ===== SESSION HISTORY =====

function loadSessionHistory() {
  const sessions = DB.sessions.getByCampaign(currentCampaign.id);
  const container = document.getElementById("sessionHistory");

  if (!container) return;

  if (sessions.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎮</div>
                <p class="empty-state-message">No sessions yet. Start your first session!</p>
            </div>
        `;
    return;
  }

  // Sort by date (newest first)
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  container.innerHTML = sortedSessions
    .map(
      (session) => `
        <div class="session-card">
            <h4>Session #${session.number || "Unknown"}</h4>
            <div class="session-meta">
                <span>📅 ${formatDateTime(session.createdAt)}</span>
                <span>⏱️ Duration: ${session.duration || "N/A"}</span>
                <span>👥 ${session.playerCount || 0} players</span>
            </div>
            ${session.notes ? `<p style="margin-top: 0.75rem; color: var(--gray-600);">${session.notes}</p>` : ""}
        </div>
    `,
    )
    .join("");
}

// ===== NPCs =====

function loadNPCs() {
  const container = document.getElementById("npcsList");
  if (!container) return;

  const npcs = currentCampaign.npcs || [];

  if (npcs.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">👤</div>
                <p class="empty-state-message">No NPCs yet. Create your first character!</p>
            </div>
        `;
    return;
  }

  container.innerHTML = npcs
    .map(
      (npc) => `
        <div class="npc-card">
            <h3 class="card-title">${npc.name}</h3>
            ${npc.role ? `<p style="color: var(--primary-600); font-weight: 600; margin-bottom: 0.5rem;">${npc.role}</p>` : ""}
            <p class="card-description">${npc.description || "No description"}</p>
            <div class="card-actions">
                <button class="btn btn-secondary btn-sm" onclick="editNPC('${npc.id}')">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteNPC('${npc.id}')">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function addNPC() {
  showModal("npcModal");
  document.getElementById("npcName").value = "";
  document.getElementById("npcRole").value = "";
  document.getElementById("npcDescription").value = "";
}

function saveNPC(event) {
  event.preventDefault();

  const name = document.getElementById("npcName").value.trim();
  const role = document.getElementById("npcRole").value.trim();
  const description = document.getElementById("npcDescription").value.trim();

  if (!name) return;

  if (!currentCampaign.npcs) {
    currentCampaign.npcs = [];
  }

  const newNPC = {
    id: generateId(),
    name,
    role,
    description,
    createdAt: new Date().toISOString(),
  };

  currentCampaign.npcs.push(newNPC);
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  closeModal("npcModal");
  loadNPCs();
  updateStatistics();
  showToast("NPC added successfully!", "success");
}

function editNPC(npcId) {
  const npc = currentCampaign.npcs.find((n) => n.id === npcId);
  if (!npc) return;

  const newName = prompt("NPC Name:", npc.name);
  if (!newName) return;

  const newRole = prompt("Role/Title:", npc.role || "");
  const newDescription = prompt("Description:", npc.description || "");

  npc.name = newName.trim();
  npc.role = newRole.trim();
  npc.description = newDescription.trim();

  DB.campaigns.update(currentCampaign.id, currentCampaign);
  loadNPCs();
  showToast("NPC updated!", "success");
}

function deleteNPC(npcId) {
  if (!confirm("Delete this NPC?")) return;

  currentCampaign.npcs = currentCampaign.npcs.filter((n) => n.id !== npcId);
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  loadNPCs();
  updateStatistics();
  showToast("NPC deleted", "success");
}

// ===== QUESTS =====

function loadQuests() {
  const container = document.getElementById("questsList");
  if (!container) return;

  const quests = currentCampaign.quests || [];

  if (quests.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📜</div>
                <p class="empty-state-message">No quests yet. Create your first quest!</p>
            </div>
        `;
    return;
  }

  container.innerHTML = quests
    .map(
      (quest) => `
        <div class="quest-card">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.75rem;">
                <h3 class="card-title">${quest.name}</h3>
                <span class="quest-status ${quest.completed ? "completed" : "active"}">
                    ${quest.completed ? "Completed" : "Active"}
                </span>
            </div>
            <p class="card-description">${quest.description || "No description"}</p>
            ${quest.reward ? `<p style="color: var(--warning-500); font-weight: 600; margin-top: 0.5rem;">🎁 Reward: ${quest.reward}</p>` : ""}
            <div class="card-actions" style="margin-top: 1rem;">
                <button class="btn btn-secondary btn-sm" onclick="toggleQuestStatus('${quest.id}')">
                    ${quest.completed ? "Mark Incomplete" : "Mark Complete"}
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteQuest('${quest.id}')">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function addQuest() {
  showModal("questModal");
  document.getElementById("questName").value = "";
  document.getElementById("questDescription").value = "";
  document.getElementById("questReward").value = "";
}

function saveQuest(event) {
  event.preventDefault();

  const name = document.getElementById("questName").value.trim();
  const description = document.getElementById("questDescription").value.trim();
  const reward = document.getElementById("questReward").value.trim();

  if (!name) return;

  if (!currentCampaign.quests) {
    currentCampaign.quests = [];
  }

  const newQuest = {
    id: generateId(),
    name,
    description,
    reward,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  currentCampaign.quests.push(newQuest);
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  closeModal("questModal");
  loadQuests();
  updateStatistics();
  showToast("Quest added successfully!", "success");
}

function toggleQuestStatus(questId) {
  const quest = currentCampaign.quests.find((q) => q.id === questId);
  if (!quest) return;

  quest.completed = !quest.completed;
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  loadQuests();
  updateStatistics();
  showToast(quest.completed ? "Quest completed!" : "Quest reopened", "success");
}

function deleteQuest(questId) {
  if (!confirm("Delete this quest?")) return;

  currentCampaign.quests = currentCampaign.quests.filter(
    (q) => q.id !== questId,
  );
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  loadQuests();
  updateStatistics();
  showToast("Quest deleted", "success");
}

// ===== MAPS =====

function loadMaps() {
  const container = document.getElementById("mapsList");
  if (!container) return;

  const maps = currentCampaign.maps || [];

  if (maps.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🗺️</div>
                <p class="empty-state-message">No maps yet. Add your first location!</p>
            </div>
        `;
    return;
  }

  container.innerHTML = maps
    .map(
      (map) => `
        <div class="map-card">
            <h3 class="card-title">${map.name}</h3>
            ${map.type ? `<p style="color: var(--primary-600); font-weight: 600; margin-bottom: 0.5rem;">📍 ${map.type}</p>` : ""}
            <p class="card-description">${map.description || "No description"}</p>
            <div class="card-actions">
                <button class="btn btn-secondary btn-sm" onclick="editMap('${map.id}')">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteMap('${map.id}')">Delete</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function addMap() {
  showModal("mapModal");
  document.getElementById("mapName").value = "";
  document.getElementById("mapType").value = "";
  document.getElementById("mapDescription").value = "";
}

function saveMap(event) {
  event.preventDefault();

  const name = document.getElementById("mapName").value.trim();
  const type = document.getElementById("mapType").value.trim();
  const description = document.getElementById("mapDescription").value.trim();

  if (!name) return;

  if (!currentCampaign.maps) {
    currentCampaign.maps = [];
  }

  const newMap = {
    id: generateId(),
    name,
    type,
    description,
    createdAt: new Date().toISOString(),
  };

  currentCampaign.maps.push(newMap);
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  closeModal("mapModal");
  loadMaps();
  showToast("Map added successfully!", "success");
}

function editMap(mapId) {
  const map = currentCampaign.maps.find((m) => m.id === mapId);
  if (!map) return;

  const newName = prompt("Map Name:", map.name);
  if (!newName) return;

  const newType = prompt("Location Type:", map.type || "");
  const newDescription = prompt("Description:", map.description || "");

  map.name = newName.trim();
  map.type = newType.trim();
  map.description = newDescription.trim();

  DB.campaigns.update(currentCampaign.id, currentCampaign);
  loadMaps();
  showToast("Map updated!", "success");
}

function deleteMap(mapId) {
  if (!confirm("Delete this map?")) return;

  currentCampaign.maps = currentCampaign.maps.filter((m) => m.id !== mapId);
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  loadMaps();
  showToast("Map deleted", "success");
}

// ===== PLAYERS =====

function loadPlayers() {
  const container = document.getElementById("playersList");
  if (!container) return;

  const playerIds = currentCampaign.players || [];

  if (playerIds.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">👥</div>
                <p class="empty-state-message">No players yet. Share the invite code to add players!</p>
            </div>
        `;
    return;
  }

  const users = DB.users.getAll();

  container.innerHTML = playerIds
    .map((playerId) => {
      const player = users.find((u) => u.id === playerId);
      if (!player) return "";

      return `
            <div class="player-card">
                <div class="player-info">
                    <div class="player-avatar">${player.name.charAt(0).toUpperCase()}</div>
                    <div class="player-details">
                        <h4>${player.name}</h4>
                        <p>${player.email}</p>
                    </div>
                </div>
                <button class="btn btn-danger" onclick="removePlayer('${playerId}')">Remove</button>
            </div>
        `;
    })
    .join("");
}

function generateInviteCode() {
  // Generate a simple invite code based on campaign ID
  const code = "CAMP-" + currentCampaign.id.substr(-6).toUpperCase();
  document.getElementById("inviteCode").textContent = code;
}

function copyInviteCode() {
  const code = document.getElementById("inviteCode").textContent;
  navigator.clipboard
    .writeText(code)
    .then(() => {
      showToast("Invite code copied to clipboard!", "success");
    })
    .catch(() => {
      showToast("Failed to copy code", "error");
    });
}

function removePlayer(playerId) {
  if (!confirm("Remove this player from the campaign?")) return;

  currentCampaign.players = currentCampaign.players.filter(
    (p) => p !== playerId,
  );
  DB.campaigns.update(currentCampaign.id, currentCampaign);

  loadPlayers();
  updateStatistics();
  showToast("Player removed", "success");
}

// ===== SAVE CAMPAIGN =====

function saveCampaign() {
  currentCampaign.name = document.getElementById("campaignName").value.trim();
  currentCampaign.description = document
    .getElementById("campaignDescription")
    .value.trim();
  currentCampaign.updatedAt = new Date().toISOString();

  DB.campaigns.update(currentCampaign.id, currentCampaign);

  document.getElementById("campaignTitle").textContent = currentCampaign.name;
  showToast("Campaign saved successfully!", "success");
}

// ===== START SESSION =====

function startSession() {
  Storage.set("currentSession", currentCampaign.id);
  window.location.href = "session.html";
}
// ===== DELETE CAMPAIGN =====

function deleteCampaign() {
  if (!confirm("Are you sure you want to delete this entire campaign? This cannot be undone.")) {
    return;
  }

  // Remove campaign from DB
  DB.campaigns.delete(currentCampaign.id);

  // Clear stored campaign
  Storage.remove("currentCampaign");

  showToast("Campaign deleted successfully", "success");

  // Redirect back to dashboard
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
}
