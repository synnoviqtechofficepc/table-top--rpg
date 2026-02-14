// ===== GLOBAL APP FUNCTIONS =====

// Current user session
let currentUser = null;
// Initialize app
function initApp() {
  currentUser = Storage.get("currentUser");

  // CRITICAL: Apply theme FIRST before anything else
  applyStoredTheme();

  // Initialize RTL mode
  initRTL();

  // Initialize theme toggle
  initThemeToggle();

  // Initialize mobile menu
  initMobileMenu();

  // Check if user is logged in
  const publicPages = [
    "index.html",
    "",
    "careers.html",
    "404.html",
    "about.html",
    "contact.html",
    "privacy.html",
    "terms.html",
    "cookies.html",
    "faq.html",
    "support.html",
    "documentation.html",
    "blog.html",
    "tutorials.html",
  ];
  const currentPage = window.location.pathname.split("/").pop();

  if (!currentUser && !publicPages.includes(currentPage)) {
    window.location.href = "index.html";
    return;
  }

  // Update UI with user info if logged in
  if (currentUser) {
    updateUserUI();
  }
}

// Apply stored theme on page load
function applyStoredTheme() {
  const savedSettings = Storage.get("userSettings") || {};
  const theme = savedSettings.theme || "light";

  // Remove all theme classes
  document.body.classList.remove("theme-light", "theme-dark", "theme-blue");

  // Add the saved theme
applyTheme(theme);

  // Update meta theme color
  updateMetaThemeColor(theme);

  console.log("Theme loaded on page:", theme);
}

// Initialize mobile menu (hamburger)
function initMobileMenu() {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navActions = document.getElementById("navActions");

  if (hamburgerBtn && navActions) {
    // Remove existing listeners to prevent duplicates
    const newBtn = hamburgerBtn.cloneNode(true);
    hamburgerBtn.parentNode.replaceChild(newBtn, hamburgerBtn);

    newBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      newBtn.classList.toggle("active");
      navActions.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      const isClickInside =
        newBtn.contains(event.target) || navActions.contains(event.target);

      if (!isClickInside && navActions.classList.contains("active")) {
        newBtn.classList.remove("active");
        navActions.classList.remove("active");
        document.body.classList.remove("menu-open");
      }
    });

    // Close menu on window resize
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && navActions.classList.contains("active")) {
        newBtn.classList.remove("active");
        navActions.classList.remove("active");
        document.body.classList.remove("menu-open");
      }
    });
  }
}

// Update user UI elements
function updateUserUI() {
  const userNameEl = document.getElementById("userName");
  const userRoleEl = document.getElementById("userRole");
  const userAvatarEl = document.getElementById("userAvatar");

  if (userNameEl) {
    userNameEl.textContent = currentUser.name;
  }

  if (userRoleEl) {
    userRoleEl.textContent =
      currentUser.role === "gm" ? "Game Master" : "Player";
  }

  if (userAvatarEl) {
    userAvatarEl.textContent = currentUser.name.charAt(0).toUpperCase();
  }
}

// Get current user
function getCurrentUser() {
  return Storage.get("currentUser");
}

// Check if user is authenticated
function isAuthenticated() {
  return Storage.get("currentUser") !== null;
}

// Logout function
function logout() {
  if (confirm("Are you sure you want to logout?")) {
    Storage.remove("currentUser");
    showToast("Logged out successfully", "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  }
}
// ===== SIDEBAR THEME SELECTOR =====



function updateMetaThemeColor(theme) {
  let metaTheme = document.querySelector('meta[name="theme-color"]');

  if (!metaTheme) {
    metaTheme = document.createElement("meta");
    metaTheme.setAttribute("name", "theme-color");
    document.head.appendChild(metaTheme);
  }

  const colors = {
    light: "#6366f1",
    dark: "#0f172a",
    blue: "#0c4a6e",
  };

  metaTheme.setAttribute("content", colors[theme] || colors.light);
}

// Initialize sidebar theme buttons on page load
function initSidebarTheme() {
  const savedSettings = Storage.get("userSettings");
  const theme =
    savedSettings && savedSettings.theme ? savedSettings.theme : "light";

  // Update active button
  updateSidebarThemeButtons(theme);
}
// ===== APPEARANCE DROPDOWN FUNCTIONALITY =====

// Toggle between light and dark themes
function toggleTheme() {
  const currentTheme =
    document.body.classList.contains("theme-dark") ? "dark" : "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";

  applyTheme(newTheme);

  const themeLabel = newTheme === "light" ? "Light" : "Dark";
  showToast(`${themeLabel} theme applied`, "success");
}

// Keep the existing applyTheme function and update it
function applyTheme(theme) {
  // Remove all theme classes
  document.body.classList.remove("theme-light", "theme-dark", "theme-blue");

  // Add new theme class
  document.body.classList.add(`theme-${theme}`);

  // Save theme preference
  let userSettings = Storage.get("userSettings") || {};
  userSettings.theme = theme;
  Storage.set("userSettings", userSettings);

  // Update meta color
  updateMetaThemeColor(theme);

  // Update dropdown UI
  updateThemeToggleUI(theme);

  // Update sidebar buttons (if exist)
  document.querySelectorAll("[data-theme]").forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.theme === theme) {
      btn.classList.add("active");
    }
  });
}


function updateThemeToggleUI(theme) {
  const toggleIcon = document.getElementById("themeToggleIcon");
  const toggleText = document.getElementById("themeToggleText");

  if (toggleIcon) {
    toggleIcon.textContent = theme === "light" ? "☀️" : "🌙";
  }
  if (toggleText) {
    toggleText.textContent = theme === "light" ? "Light Mode" : "Dark Mode";
  }
}

// Initialize theme toggle state
function initThemeToggle() {
  const savedSettings = Storage.get("userSettings");
  const theme =
    savedSettings && savedSettings.theme ? savedSettings.theme : "light";
  updateThemeToggleUI(theme);
}
// ===== RTL (Right-to-Left) FUNCTIONALITY =====

let rtlEnabled = false;

// Initialize RTL on page load
function initRTL() {
  const savedRTL = Storage.get("rtlEnabled");
  if (savedRTL === true) {
    enableRTL();
  }
}

// Toggle RTL mode
function toggleRTL() {
  if (rtlEnabled) {
    disableRTL();
  } else {
    enableRTL();
  }
}

// Enable RTL mode
function enableRTL() {
  rtlEnabled = true;
  document.body.classList.add("rtl-mode");
  document.documentElement.setAttribute("dir", "rtl");

  // Update toggle text
  const toggleText = document.getElementById("rtlToggleText");
  if (toggleText) {
    toggleText.textContent = "Disable RTL";
  }

  // Save preference
  Storage.set("rtlEnabled", true);

  showToast("RTL mode enabled", "success");

  console.log("RTL mode enabled");
}

// Disable RTL mode
function disableRTL() {
  rtlEnabled = false;
  document.body.classList.remove("rtl-mode");
  document.documentElement.setAttribute("dir", "ltr");

  // Update toggle text
  const toggleText = document.getElementById("rtlToggleText");
  if (toggleText) {
    toggleText.textContent = "Enable RTL";
  }

  // Save preference
  Storage.set("rtlEnabled", false);

  showToast("RTL mode disabled", "success");

  console.log("RTL mode disabled");
}

// Get RTL status
function isRTL() {
  return rtlEnabled;
}

// ===== MODAL FUNCTIONS =====

function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// ===== TOAST NOTIFICATIONS =====

function showToast(message, type = "info", duration = 3000) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  const icons = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  };

  toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <div class="toast-content">
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

  container.appendChild(toast);

  // Auto remove after duration
  setTimeout(() => {
    toast.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ===== SIDEBAR TOGGLE (MOBILE) =====

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    sidebar.classList.toggle("open");
  }
}

// ===== DEMO TOUR =====

function demoTour() {
  showModal("demoModal");
}

function startCharacterDemo() {
  closeModal("demoModal");

  // Create a demo account if not logged in
  if (!getCurrentUser()) {
    createDemoAccount("player");
  }

  // Create a demo character
  createDemoCharacter();

  showToast("Starting character demo...", "success");
  setTimeout(() => {
    window.location.href = "character.html";
  }, 1000);
}

function startCampaignDemo() {
  closeModal("demoModal");

  // Create a demo account if not logged in
  if (!getCurrentUser()) {
    createDemoAccount("gm");
  }

  // Create a demo campaign
  createDemoCampaign();

  showToast("Starting campaign demo...", "success");
  setTimeout(() => {
    window.location.href = "campaign.html";
  }, 1000);
}

function startSessionDemo() {
  closeModal("demoModal");

  // Create a demo account if not logged in
  if (!getCurrentUser()) {
    createDemoAccount("gm");
  }

  // Create a demo campaign for session
  const campaignId = createDemoCampaign();
  Storage.set("currentCampaign", campaignId);

  showToast("Starting session demo...", "success");
  setTimeout(() => {
    window.location.href = "session.html";
  }, 1000);
}

function createDemoAccount(role) {
  const demoUser = {
    id: "demo_" + Date.now(),
    name: role === "gm" ? "Demo Game Master" : "Demo Player",
    email: "demo@rpgdashboard.com",
    password: "demo123",
    role: role,
    createdAt: new Date().toISOString(),
  };

  // Save demo user
  const users = Storage.get("users") || [];
  users.push(demoUser);
  Storage.set("users", users);

  // Auto-login
  Storage.set("currentUser", {
    id: demoUser.id,
    name: demoUser.name,
    email: demoUser.email,
    role: demoUser.role,
  });

  return demoUser;
}

function createDemoCharacter() {
  const user = getCurrentUser();

  const demoCharacter = {
    id: "demo_char_" + Date.now(),
    ownerId: user.id,
    name: "Thorin Oakenshield",
    class: "Fighter",
    race: "Dwarf",
    level: 5,
    stats: {
      str: 16,
      dex: 12,
      con: 16,
      int: 10,
      wis: 11,
      cha: 9,
    },
    ac: 18,
    initiative: 1,
    speed: 25,
    currentHP: 45,
    maxHP: 52,
    gold: 250,
    skills: {
      Athletics: true,
      Intimidation: true,
      Perception: true,
    },
    inventory: [
      { id: "item1", name: "Battleaxe", quantity: 1 },
      { id: "item2", name: "Potion of Healing", quantity: 3 },
      { id: "item3", name: "Chainmail Armor", quantity: 1 },
    ],
    spells: [],
    notes: "A brave dwarf warrior seeking to reclaim his homeland.",
    createdAt: new Date().toISOString(),
  };

  DB.characters.create(demoCharacter);
  Storage.set("currentCharacter", demoCharacter.id);

  return demoCharacter.id;
}

function createDemoCampaign() {
  const user = getCurrentUser();

  const demoCampaign = {
    id: "demo_camp_" + Date.now(),
    name: "The Lost Mines of Phandelver",
    description:
      "A classic D&D adventure perfect for new players and experienced adventurers alike.",
    gmId: user.id,
    players: [],
    npcs: [
      {
        id: "npc1",
        name: "Gundren Rockseeker",
        role: "Quest Giver",
        description:
          "A dwarf entrepreneur who has discovered the location of the Lost Mine.",
      },
      {
        id: "npc2",
        name: "Sildar Hallwinter",
        role: "Ally",
        description: "A human fighter and member of the Lords' Alliance.",
      },
    ],
    quests: [
      {
        id: "quest1",
        name: "Find Gundren",
        description: "Locate Gundren Rockseeker who was captured by goblins.",
        completed: false,
      },
      {
        id: "quest2",
        name: "Clear Cragmaw Castle",
        description: "Defeat the goblin king and rescue captured allies.",
        completed: false,
      },
    ],
    maps: [
      {
        id: "map1",
        name: "Cragmaw Hideout",
        type: "Dungeon",
        description: "A cave system inhabited by goblins.",
      },
    ],
    sessions: [],
    createdAt: new Date().toISOString(),
  };

  DB.campaigns.create(demoCampaign);
  Storage.set("currentCampaign", demoCampaign.id);

  return demoCampaign.id;
}
// ===== NAVIGATION =====

function navigateTo(page) {
  window.location.href = page;
}

// Initialize app when DOM is loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
