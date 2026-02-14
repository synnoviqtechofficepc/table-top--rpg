// ===== LOCAL STORAGE MANAGER =====

const Storage = {
  // Get item from localStorage
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error);
      return null;
    }
  },

  // Set item in localStorage
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
      return false;
    }
  },

  // Remove item from localStorage
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
      return false;
    }
  },

  // Clear all localStorage
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error("Error clearing localStorage:", error);
      return false;
    }
  },
};

// ===== DATA MODELS =====

const DB = {
  // Initialize database with sample data if empty
  init() {
    if (!Storage.get("users")) {
      Storage.set("users", []);
    }
    if (!Storage.get("characters")) {
      Storage.set("characters", []);
    }
    if (!Storage.get("campaigns")) {
      Storage.set("campaigns", []);
    }
    if (!Storage.get("sessions")) {
      Storage.set("sessions", []);
    }
  },

  // User operations
  users: {
    getAll() {
      return Storage.get("users") || [];
    },
    getById(id) {
      const users = this.getAll();
      return users.find((u) => u.id === id);
    },
    getByEmail(email) {
      const users = this.getAll();
      return users.find((u) => u.email === email);
    },
    create(userData) {
      const users = this.getAll();
      const newUser = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        ...userData,
      };
      users.push(newUser);
      Storage.set("users", users);
      return newUser;
    },
    update(id, updates) {
      const users = this.getAll();
      const index = users.findIndex((u) => u.id === id);
      if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        Storage.set("users", users);
        return users[index];
      }
      return null;
    },
  },

  // Character operations
  characters: {
    getAll() {
      return Storage.get("characters") || [];
    },
    getById(id) {
      const characters = this.getAll();
      return characters.find((c) => c.id === id);
    },
    getByOwner(ownerId) {
      const characters = this.getAll();
      return characters.filter((c) => c.ownerId === ownerId);
    },
    create(characterData) {
      const characters = this.getAll();
      const newCharacter = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        ...characterData,
      };
      characters.push(newCharacter);
      Storage.set("characters", characters);
      return newCharacter;
    },
    update(id, updates) {
      const characters = this.getAll();
      const index = characters.findIndex((c) => c.id === id);
      if (index !== -1) {
        characters[index] = { ...characters[index], ...updates };
        Storage.set("characters", characters);
        return characters[index];
      }
      return null;
    },
    delete(id) {
      const characters = this.getAll();
      const filtered = characters.filter((c) => c.id !== id);
      Storage.set("characters", filtered);
      return true;
    },
  },

  // Campaign operations
  campaigns: {
    getAll() {
      return Storage.get("campaigns") || [];
    },
    getById(id) {
      const campaigns = this.getAll();
      return campaigns.find((c) => c.id === id);
    },
    getByGM(gmId) {
      const campaigns = this.getAll();
      return campaigns.filter((c) => c.gmId === gmId);
    },
    getByPlayer(playerId) {
      const campaigns = this.getAll();
      return campaigns.filter((c) => c.players && c.players.includes(playerId));
    },
    create(campaignData) {
      const campaigns = this.getAll();
      const newCampaign = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        players: [],
        npcs: [],
        quests: [],
        maps: [],
        sessions: [],
        ...campaignData,
      };
      campaigns.push(newCampaign);
      Storage.set("campaigns", campaigns);
      return newCampaign;
    },
    update(id, updates) {
      const campaigns = this.getAll();
      const index = campaigns.findIndex((c) => c.id === id);
      if (index !== -1) {
        campaigns[index] = { ...campaigns[index], ...updates };
        Storage.set("campaigns", campaigns);
        return campaigns[index];
      }
      return null;
    },
    delete(id) {
      const campaigns = this.getAll();
      const filtered = campaigns.filter((c) => c.id !== id);
      Storage.set("campaigns", filtered);
      return true;
    },
  },

  // Session operations
  sessions: {
    getAll() {
      return Storage.get("sessions") || [];
    },
    getById(id) {
      const sessions = this.getAll();
      return sessions.find((s) => s.id === id);
    },
    getByCampaign(campaignId) {
      const sessions = this.getAll();
      return sessions.filter((s) => s.campaignId === campaignId);
    },
    create(sessionData) {
      const sessions = this.getAll();
      const newSession = {
        id: generateId(),
        createdAt: new Date().toISOString(),
        ...sessionData,
      };
      sessions.push(newSession);
      Storage.set("sessions", sessions);
      return newSession;
    },
  },
};

// ===== UTILITY FUNCTIONS =====

function generateId() {
  return "id_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatDateTime(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Initialize database on load
DB.init();
