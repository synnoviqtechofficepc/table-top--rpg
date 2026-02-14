// ===== SETTINGS FUNCTIONS =====

let userSettings = {
  notifications: true,
  autoSave: true,
  sounds: false,
  compact: false,
  publicRolls: false,
  criticals: true,
  flanking: false,
  theme: "light",
};

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return;

  loadUserProfile();
  loadUserStats();
  loadSettings();

  // Show GM settings if user is GM
  if (user.role === "gm") {
    document.getElementById("gmSettings").style.display = "block";
  }
});

// ===== LOAD USER PROFILE =====

function loadUserProfile() {
  const user = getCurrentUser();
  if (!user) return;

  document.getElementById("settingsUsername").value = user.name;
  document.getElementById("settingsEmail").value = user.email;
  document.getElementById("settingsRole").value =
    user.role === "gm" ? "Game Master" : "Player";

  // Update avatar
  const avatar = user.name.charAt(0).toUpperCase();
  document.getElementById("profileAvatar").textContent = avatar;
}

// ===== LOAD USER STATISTICS =====

function loadUserStats() {
  const user = getCurrentUser();
  if (!user) return;

  // Get user's data
  const characters = DB.characters.getByOwner(user.id);
  const campaigns =
    user.role === "gm"
      ? DB.campaigns.getByGM(user.id)
      : DB.campaigns.getByPlayer(user.id);

  const allSessions = DB.sessions.getAll();
  const userSessions = allSessions.filter((s) => {
    const campaign = DB.campaigns.getById(s.campaignId);
    return (
      campaign &&
      (campaign.gmId === user.id || campaign.players?.includes(user.id))
    );
  });

  // Calculate days active
  const accountCreated = new Date(user.createdAt || Date.now());
  const today = new Date();
  const daysActive = Math.floor(
    (today - accountCreated) / (1000 * 60 * 60 * 24),
  );

  // Update stats
  document.getElementById("statCharacters").textContent = characters.length;
  document.getElementById("statCampaigns").textContent = campaigns.length;
  document.getElementById("statSessions").textContent = userSessions.length;
  document.getElementById("statDaysActive").textContent = daysActive;
}

// ===== LOAD SETTINGS =====

function loadSettings() {
  // Load settings from localStorage
  const saved = Storage.get("userSettings");
  if (saved) {
    userSettings = { ...userSettings, ...saved };
  }

  // Apply settings to toggles
  document.getElementById("toggleNotifications").checked =
    userSettings.notifications;
  document.getElementById("toggleAutoSave").checked = userSettings.autoSave;
  document.getElementById("toggleSounds").checked = userSettings.sounds;
  document.getElementById("toggleCompact").checked = userSettings.compact;

  if (document.getElementById("togglePublicRolls")) {
    document.getElementById("togglePublicRolls").checked =
      userSettings.publicRolls;
  }
  if (document.getElementById("toggleCriticals")) {
    document.getElementById("toggleCriticals").checked = userSettings.criticals;
  }
  if (document.getElementById("toggleFlanking")) {
    document.getElementById("toggleFlanking").checked = userSettings.flanking;
  }

  // Apply theme
  function applyTheme(theme) {
    // Remove all theme classes
    document.body.classList.remove("theme-light", "theme-dark", "theme-blue");

    // Add the selected theme class
    document.body.classList.add(`theme-${theme}`);

    // Save to localStorage
    userSettings.theme = theme;
    Storage.set("userSettings", userSettings);

    // Update active state in theme options
    updateThemeOptions(theme);

    // Apply special styles for dark mode
    if (theme === "dark") {
      applyDarkModeStyles();
    } else if (theme === "blue") {
      applyBlueModeStyles();
    } else {
      removeDarkModeStyles();
    }
  }

  function updateThemeOptions(theme) {
    if (!document.querySelector(".theme-options")) return;

    document.querySelectorAll(".theme-option").forEach((opt) => {
      opt.classList.remove("active");
    });

    const themeMap = {
      light: 0,
      dark: 1,
      blue: 2,
    };

    const options = document.querySelectorAll(".theme-option");
    if (options[themeMap[theme]]) {
      options[themeMap[theme]].classList.add("active");
    }
  }

  function applyDarkModeStyles() {
    // Additional dark mode adjustments if needed
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", "#0f172a");
    }
  }

  function applyBlueModeStyles() {
    // Additional blue theme adjustments if needed
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", "#0c4a6e");
    }
  }

  function removeDarkModeStyles() {
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", "#6366f1");
    }
  }

  // Update selectTheme function
  function selectTheme(theme) {
    applyTheme(theme);
    showToast(
      `${theme.charAt(0).toUpperCase() + theme.slice(1)} theme applied`,
      "success",
    );
  }
}

// ===== PROFILE MANAGEMENT =====

function updateProfile() {
  const user = getCurrentUser();
  if (!user) return;

  const newName = document.getElementById("settingsUsername").value.trim();
  const newEmail = document.getElementById("settingsEmail").value.trim();

  if (!newName || !newEmail) {
    showToast("Please fill in all fields", "error");
    return;
  }

  // Update user in database
  DB.users.update(user.id, {
    name: newName,
    email: newEmail,
  });

  // Update current session
  const updatedUser = { ...user, name: newName, email: newEmail };
  Storage.set("currentUser", updatedUser);

  // Update UI
  document.getElementById("userName").textContent = newName;
  document.getElementById("profileAvatar").textContent = newName
    .charAt(0)
    .toUpperCase();
  document.getElementById("userAvatar").textContent = newName
    .charAt(0)
    .toUpperCase();

  showToast("Profile updated successfully!", "success");
}

function changeAvatar() {
  showToast("Avatar upload feature coming soon!", "info");
}

function removeAvatar() {
  showToast("Avatar removed", "success");
}

// ===== THEME MANAGEMENT =====

function selectTheme(theme) {
  // Update active state
  document
    .querySelectorAll(".theme-option")
    .forEach((opt) => opt.classList.remove("active"));
  event.target.closest(".theme-option").classList.add("active");

  userSettings.theme = theme;
  Storage.set("userSettings", userSettings);

  applyTheme(theme);
  showToast(
    `${theme.charAt(0).toUpperCase() + theme.slice(1)} theme applied`,
    "success",
  );
}

function applyTheme(theme) {
  // In a full implementation, this would change CSS variables
  // For now, we'll just store the preference
  document.body.className = `theme-${theme}`;
}

// ===== TOGGLE SETTINGS =====

function toggleSetting(settingName) {
  const checkbox = document.getElementById(
    `toggle${settingName.charAt(0).toUpperCase() + settingName.slice(1)}`,
  );
  userSettings[settingName] = checkbox.checked;

  Storage.set("userSettings", userSettings);

  const status = checkbox.checked ? "enabled" : "disabled";
  showToast(`${formatSettingName(settingName)} ${status}`, "success");
}

function formatSettingName(settingName) {
  const names = {
    notifications: "Notifications",
    autoSave: "Auto-Save",
    sounds: "Sound Effects",
    compact: "Compact Mode",
    publicRolls: "Public Dice Rolls",
    criticals: "Critical Hit Rules",
    flanking: "Flanking Advantage",
  };
  return names[settingName] || settingName;
}
// RTL Toggle in Settings
function toggleRTLSetting() {
  const checkbox = document.getElementById("toggleRTL");
  if (checkbox.checked) {
    enableRTL();
  } else {
    disableRTL();
  }
}

// Load RTL setting
function loadRTLSetting() {
  const rtlEnabled = Storage.get("rtlEnabled");
  const checkbox = document.getElementById("toggleRTL");
  if (checkbox && rtlEnabled === true) {
    checkbox.checked = true;
  }
}

// Update loadSettings function
function loadSettings() {
  // ... existing code ...

  // Load RTL setting
  loadRTLSetting();
}

// ===== DATA MANAGEMENT =====

function exportData() {
  const user = getCurrentUser();
  if (!user) return;

  // Gather all user data
  const exportData = {
    user: user,
    characters: DB.characters.getByOwner(user.id),
    campaigns: user.role === "gm" ? DB.campaigns.getByGM(user.id) : [],
    settings: userSettings,
    exportDate: new Date().toISOString(),
  };

  // Create downloadable file
  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `rpg-dashboard-backup-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast("Data exported successfully!", "success");
}

function importData() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";

  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);

        if (!importedData.characters && !importedData.campaigns) {
          showToast("Invalid backup file", "error");
          return;
        }

        if (confirm("This will import data from the backup file. Continue?")) {
          // Import characters
          if (importedData.characters) {
            importedData.characters.forEach((char) => {
              DB.characters.create(char);
            });
          }

          // Import campaigns (GM only)
          if (importedData.campaigns && getCurrentUser().role === "gm") {
            importedData.campaigns.forEach((campaign) => {
              DB.campaigns.create(campaign);
            });
          }

          showToast("Data imported successfully! Refreshing...", "success");

          setTimeout(() => {
            window.location.reload();
          }, 2000);
        }
      } catch (error) {
        showToast("Error reading backup file", "error");
        console.error(error);
      }
    };

    reader.readAsText(file);
  };

  input.click();
}

// ===== SECURITY =====

function changePassword() {
  showModal("passwordModal");
  document.getElementById("currentPassword").value = "";
  document.getElementById("newPassword").value = "";
  document.getElementById("confirmPassword").value = "";
}

function saveNewPassword(event) {
  event.preventDefault();

  const user = getCurrentUser();
  const fullUser = DB.users.getById(user.id);

  const currentPassword = document.getElementById("currentPassword").value;
  const newPassword = document.getElementById("newPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Verify current password
  if (currentPassword !== fullUser.password) {
    showToast("Current password is incorrect", "error");
    return;
  }

  // Check if new passwords match
  if (newPassword !== confirmPassword) {
    showToast("New passwords do not match", "error");
    return;
  }

  // Check password length
  if (newPassword.length < 6) {
    showToast("Password must be at least 6 characters", "error");
    return;
  }

  // Update password
  DB.users.update(user.id, { password: newPassword });

  closeModal("passwordModal");
  showToast("Password updated successfully!", "success");
}

function manageSessions() {
  showToast("Active sessions management coming soon!", "info");
}

// ===== DANGER ZONE =====

function deleteAccount() {
  const confirmation = prompt(
    'This action cannot be undone. Type "DELETE" to confirm:',
  );

  if (confirmation !== "DELETE") {
    showToast("Account deletion cancelled", "info");
    return;
  }

  const finalConfirmation = confirm(
    "Are you absolutely sure? All your data will be permanently deleted.",
  );

  if (!finalConfirmation) {
    showToast("Account deletion cancelled", "info");
    return;
  }

  const user = getCurrentUser();

  // Delete user's characters
  const characters = DB.characters.getByOwner(user.id);
  characters.forEach((char) => DB.characters.delete(char.id));

  // Delete user's campaigns (if GM)
  if (user.role === "gm") {
    const campaigns = DB.campaigns.getByGM(user.id);
    campaigns.forEach((campaign) => DB.campaigns.delete(campaign.id));
  }

  // Remove user from all campaigns (if player)
  const allCampaigns = DB.campaigns.getAll();
  allCampaigns.forEach((campaign) => {
    if (campaign.players && campaign.players.includes(user.id)) {
      campaign.players = campaign.players.filter((p) => p !== user.id);
      DB.campaigns.update(campaign.id, campaign);
    }
  });

  // Delete user account
  const users = DB.users.getAll();
  const filteredUsers = users.filter((u) => u.id !== user.id);
  Storage.set("users", filteredUsers);

  // Clear session
  Storage.remove("currentUser");
  Storage.remove("userSettings");

  showToast("Account deleted. Goodbye.", "success");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
}
