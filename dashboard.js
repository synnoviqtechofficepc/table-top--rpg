// ===== DASHBOARD FUNCTIONS =====

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return;

  // Load appropriate dashboard
  if (user.role === "gm") {
    loadGMDashboard();
  } else {
    loadPlayerDashboard();
  }
});

// ===== GM DASHBOARD =====

function loadGMDashboard() {
  const gmDashboard = document.getElementById("gmDashboard");
  const playerDashboard = document.getElementById("playerDashboard");

  if (gmDashboard) gmDashboard.style.display = "block";
  if (playerDashboard) playerDashboard.style.display = "none";

  loadGMCampaigns();
  loadUpcomingSessions();
}

function loadGMCampaigns() {
  const user = getCurrentUser();
  const campaigns = DB.campaigns.getByGM(user.id);
  const container = document.getElementById("campaignsList");

  if (!container) return;

  if (campaigns.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🗺️</div>
                <h3 class="empty-state-title">No Campaigns Yet</h3>
                <p class="empty-state-message">Create your first campaign to start your adventure!</p>
                <button class="btn btn-primary" onclick="createNewCampaign()">Create Campaign</button>
            </div>
        `;
    return;
  }

  container.innerHTML = campaigns
    .map(
      (campaign) => `
        <div class="campaign-card" onclick="openCampaign('${campaign.id}')">
            <div class="campaign-card-header">
                <h3 class="campaign-card-title">${campaign.name}</h3>
                <p class="campaign-card-description">${campaign.description || "No description"}</p>
            </div>
            <div class="campaign-card-meta">
                <span>👥 ${campaign.players?.length || 0} players</span>
                <span>📅 ${formatDate(campaign.createdAt)}</span>
            </div>
        </div>
    `,
    )
    .join("");
}

function loadUpcomingSessions() {
  const sessions = DB.sessions.getAll();
  const upcoming = sessions.filter((s) => new Date(s.date) > new Date());
  const container = document.getElementById("upcomingSessions");

  if (!container) return;

  if (upcoming.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎮</div>
                <p class="empty-state-message">No upcoming sessions scheduled</p>
            </div>
        `;
    return;
  }

  container.innerHTML = upcoming
    .map(
      (session) => `
        <div class="session-item">
            <div class="session-info">
                <h4>${session.campaignName || "Session"}</h4>
                <div class="session-date">${formatDateTime(session.date)}</div>
            </div>
            <button class="btn btn-primary" onclick="joinSession('${session.id}')">Join</button>
        </div>
    `,
    )
    .join("");
}

// ===== PLAYER DASHBOARD =====

function loadPlayerDashboard() {
  const gmDashboard = document.getElementById("gmDashboard");
  const playerDashboard = document.getElementById("playerDashboard");

  if (gmDashboard) gmDashboard.style.display = "none";
  if (playerDashboard) playerDashboard.style.display = "block";

  loadPlayerCharacters();
  loadPlayerCampaigns();
}

function loadPlayerCharacters() {
  const user = getCurrentUser();
  const characters = DB.characters.getByOwner(user.id);
  const container = document.getElementById("charactersList");

  if (!container) return;

  if (characters.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">⚔️</div>
                <h3 class="empty-state-title">No Characters Yet</h3>
                <p class="empty-state-message">Create your first character to begin your journey!</p>
                <button class="btn btn-primary" onclick="createNewCharacter()">Create Character</button>
            </div>
        `;
    return;
  }

  container.innerHTML = characters
    .map(
      (char) => `
        <div class="character-card" onclick="openCharacter('${char.id}')">
            <div class="character-card-banner"></div>
            <div class="character-card-body">
                <h3 class="character-card-name">${char.name || "Unnamed Character"}</h3>
                <p class="character-card-class">${char.class || "No Class"} • Level ${char.level || 1}</p>
                <div class="character-stats-row">
                    <div class="character-stat">
                        <div class="character-stat-label">HP</div>
                        <div class="character-stat-value">${char.currentHP || 0}/${char.maxHP || 0}</div>
                    </div>
                    <div class="character-stat">
                        <div class="character-stat-label">AC</div>
                        <div class="character-stat-value">${char.ac || 10}</div>
                    </div>
                    <div class="character-stat">
                        <div class="character-stat-label">Level</div>
                        <div class="character-stat-value">${char.level || 1}</div>
                    </div>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

function loadPlayerCampaigns() {
  const user = getCurrentUser();
  const campaigns = DB.campaigns.getByPlayer(user.id);
  const container = document.getElementById("playerCampaignsList");

  if (!container) return;

  if (campaigns.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🗺️</div>
                <p class="empty-state-message">You haven't joined any campaigns yet</p>
                <button class="btn btn-secondary" onclick="joinCampaignPrompt()">Join Campaign</button>
            </div>
        `;
    return;
  }

  container.innerHTML = campaigns
    .map(
      (campaign) => `
        <div class="campaign-list-item">
            <div class="campaign-list-info">
                <h4>${campaign.name}</h4>
                <p>${campaign.description || "No description"}</p>
            </div>
            <button class="btn btn-secondary" onclick="viewCampaign('${campaign.id}')">View</button>
        </div>
    `,
    )
    .join("");
}

// ===== ACTIONS =====

function createNewCampaign() {
  const name = prompt("Enter campaign name:");
  if (!name || name.trim() === "") return;

  const description = prompt("Enter campaign description (optional):");

  const user = getCurrentUser();
  const newCampaign = DB.campaigns.create({
    name: name.trim(),
    description: description?.trim() || "",
    gmId: user.id,
  });

  showToast("Campaign created successfully!", "success");

  if (user.role === "gm") {
    loadGMCampaigns();
  }
}

function createNewCharacter() {
  window.location.href = "character.html?new=true";
}

function joinCampaignPrompt() {
  const code = prompt("Enter campaign join code:");
  if (!code) return;

  // In a real app, this would verify the code
  showToast("Campaign join feature coming soon!", "info");
}

function openCampaign(campaignId) {
  Storage.set("currentCampaign", campaignId);
  window.location.href = "campaign.html";
}

function openCharacter(characterId) {
  Storage.set("currentCharacter", characterId);
  window.location.href = "character.html";
}

function viewCampaign(campaignId) {
  Storage.set("currentCampaign", campaignId);
  window.location.href = "campaign.html";
}

function startQuickSession() {
  window.location.href = "session.html";
}

function joinSession(sessionId) {
  Storage.set("currentSession", sessionId);
  window.location.href = "session.html";
}

function quickDiceRoll() {
  showModal("diceModal");
}

function showNotifications() {
  showToast("You have 3 new notifications", "info");
}
