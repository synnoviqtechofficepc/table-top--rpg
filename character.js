// ===== CHARACTER SHEET FUNCTIONS =====

let currentCharacter = null;
const SKILLS = [
  { name: "Acrobatics", ability: "dex" },
  { name: "Animal Handling", ability: "wis" },
  { name: "Arcana", ability: "int" },
  { name: "Athletics", ability: "str" },
  { name: "Deception", ability: "cha" },
  { name: "History", ability: "int" },
  { name: "Insight", ability: "wis" },
  { name: "Intimidation", ability: "cha" },
  { name: "Investigation", ability: "int" },
  { name: "Medicine", ability: "wis" },
  { name: "Nature", ability: "int" },
  { name: "Perception", ability: "wis" },
  { name: "Performance", ability: "cha" },
  { name: "Persuasion", ability: "cha" },
  { name: "Religion", ability: "int" },
  { name: "Sleight of Hand", ability: "dex" },
  { name: "Stealth", ability: "dex" },
  { name: "Survival", ability: "wis" },
];

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return;

  loadCharacterSelector();
  loadSkills();

  // Check if creating new character or editing existing
  const urlParams = new URLSearchParams(window.location.search);
  const characterId = Storage.get("currentCharacter");

  if (urlParams.get("new") === "true" || !characterId) {
    createNewCharacterData();
  } else {
    loadCharacter(characterId);
  }
});

// ===== CHARACTER SELECTOR =====

function loadCharacterSelector() {
  const user = getCurrentUser();
  const characters = DB.characters.getByOwner(user.id);
  const selector = document.getElementById("characterSelector");

  if (!selector) return;

  selector.innerHTML =
    '<option value="">Select Character...</option>' +
    characters
      .map(
        (char) => `
            <option value="${char.id}" ${currentCharacter && currentCharacter.id === char.id ? "selected" : ""}>
                ${char.name || "Unnamed Character"}
            </option>
        `,
      )
      .join("");
}

function switchCharacter(characterId) {
  if (!characterId) return;

  if (currentCharacter && hasUnsavedChanges()) {
    if (
      !confirm(
        "You have unsaved changes. Do you want to switch characters without saving?",
      )
    ) {
      loadCharacterSelector(); // Reset selector
      return;
    }
  }

  Storage.set("currentCharacter", characterId);
  loadCharacter(characterId);
}

// ===== CHARACTER DATA =====

function createNewCharacterData() {
  const user = getCurrentUser();
  currentCharacter = {
    id: generateId(),
    ownerId: user.id,
    name: "",
    class: "",
    race: "",
    level: 1,
    experience: 0,
    stats: {
      str: 10,
      dex: 10,
      con: 10,
      int: 10,
      wis: 10,
      cha: 10,
    },
    ac: 10,
    initiative: 0,
    speed: 30,
    currentHP: 10,
    maxHP: 10,
    tempHP: 0,
    hitDice: "1d10",
    proficiencyBonus: 2,
    skills: {},
    savingThrows: {},
    inventory: [],
    spells: [],
    gold: 0,
    notes: "",
    features: [],
    createdAt: new Date().toISOString(),
  };

  populateForm();
}

function loadCharacter(characterId) {
  const character = DB.characters.getById(characterId);

  if (!character) {
    showToast("Character not found", "error");
    createNewCharacterData();
    return;
  }

  currentCharacter = character;
  populateForm();
  loadCharacterSelector();
}

function populateForm() {
  if (!currentCharacter) return;

  // Basic info
  document.getElementById("charName").value = currentCharacter.name || "";
  document.getElementById("charClass").value = currentCharacter.class || "";
  document.getElementById("charRace").value = currentCharacter.race || "";
  document.getElementById("charLevel").value = currentCharacter.level || 1;

  // Update portrait
  const portrait = document.getElementById("characterPortrait");
  if (portrait) {
    portrait.textContent = (currentCharacter.name || "C")
      .charAt(0)
      .toUpperCase();
  }

  // Ability scores
  const stats = currentCharacter.stats || {};
  document.getElementById("strScore").value = stats.str || 10;
  document.getElementById("dexScore").value = stats.dex || 10;
  document.getElementById("conScore").value = stats.con || 10;
  document.getElementById("intScore").value = stats.int || 10;
  document.getElementById("wisScore").value = stats.wis || 10;
  document.getElementById("chaScore").value = stats.cha || 10;

  updateModifiers();

  // Combat stats
  document.getElementById("ac").value = currentCharacter.ac || 10;
  document.getElementById("initiative").value =
    currentCharacter.initiative || 0;
  document.getElementById("speed").value = currentCharacter.speed || 30;
  document.getElementById("currentHP").value = currentCharacter.currentHP || 10;
  document.getElementById("maxHP").value = currentCharacter.maxHP || 10;

  // Gold
  document.getElementById("goldAmount").value = currentCharacter.gold || 0;

  // Notes
  document.getElementById("charNotes").value = currentCharacter.notes || "";

  // Load inventory and spells
  loadInventory();
  loadSpells();
}

// ===== ABILITY SCORES & MODIFIERS =====

function updateModifiers() {
  const abilities = ["str", "dex", "con", "int", "wis", "cha"];

  abilities.forEach((ability) => {
    const score =
      parseInt(document.getElementById(ability + "Score").value) || 10;
    const modifier = Math.floor((score - 10) / 2);
    const modElement = document.getElementById(ability + "Mod");

    if (modElement) {
      modElement.textContent = (modifier >= 0 ? "+" : "") + modifier;
    }
  });

  // Update skills with new modifiers
  updateSkillModifiers();
}

// ===== SKILLS =====

function loadSkills() {
  const container = document.getElementById("skillsList");
  if (!container) return;

  container.innerHTML = SKILLS.map((skill) => {
    const isProficient = currentCharacter?.skills?.[skill.name] || false;
    return `
            <div class="skill-item">
                <input type="checkbox" 
                       class="skill-checkbox" 
                       id="skill_${skill.name.replace(/\s/g, "_")}"
                       ${isProficient ? "checked" : ""}
                       onchange="toggleSkillProficiency('${skill.name}')">
                <span class="skill-name">${skill.name} (${skill.ability.toUpperCase()})</span>
                <span class="skill-modifier" id="mod_${skill.name.replace(/\s/g, "_")}">+0</span>
            </div>
        `;
  }).join("");

  updateSkillModifiers();
}

function toggleSkillProficiency(skillName) {
  if (!currentCharacter.skills) {
    currentCharacter.skills = {};
  }

  currentCharacter.skills[skillName] = !currentCharacter.skills[skillName];
  updateSkillModifiers();
}

function updateSkillModifiers() {
  const profBonus = currentCharacter?.proficiencyBonus || 2;

  SKILLS.forEach((skill) => {
    const abilityScore =
      parseInt(document.getElementById(skill.ability + "Score")?.value) || 10;
    const abilityMod = Math.floor((abilityScore - 10) / 2);
    const isProficient = currentCharacter?.skills?.[skill.name] || false;
    const totalMod = abilityMod + (isProficient ? profBonus : 0);

    const modElement = document.getElementById(
      "mod_" + skill.name.replace(/\s/g, "_"),
    );
    if (modElement) {
      modElement.textContent = (totalMod >= 0 ? "+" : "") + totalMod;
    }
  });
}

// ===== COMBAT STATS =====

function adjustHP(amount) {
  const currentHPInput = document.getElementById("currentHP");
  const maxHP = parseInt(document.getElementById("maxHP").value) || 10;

  let currentHP = parseInt(currentHPInput.value) || 0;
  currentHP = Math.max(0, Math.min(currentHP + amount, maxHP));

  currentHPInput.value = currentHP;

  if (amount < 0) {
    showToast(`Took ${Math.abs(amount)} damage`, "warning");
  } else {
    showToast(`Healed ${amount} HP`, "success");
  }
}

// ===== INVENTORY =====

function loadInventory() {
  const container = document.getElementById("inventoryList");
  if (!container) return;

  if (!currentCharacter.inventory || currentCharacter.inventory.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🎒</div>
                <p class="empty-state-message">No items in inventory</p>
            </div>
        `;
    return;
  }

  container.innerHTML = currentCharacter.inventory
    .map(
      (item) => `
        <div class="inventory-item">
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-details">Quantity: ${item.quantity || 1}${item.weight ? ` • Weight: ${item.weight} lbs` : ""}</div>
            </div>
            <div class="item-actions">
                <button class="btn btn-secondary" onclick="editItem('${item.id}')">Edit</button>
                <button class="btn btn-danger" onclick="removeItem('${item.id}')">Remove</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function addItemPrompt() {
  const name = prompt("Item name:");
  if (!name || name.trim() === "") return;

  const quantity = parseInt(prompt("Quantity:", "1")) || 1;
  const weight = parseFloat(prompt("Weight (lbs, optional):", "0")) || 0;

  if (!currentCharacter.inventory) {
    currentCharacter.inventory = [];
  }

  const newItem = {
    id: generateId(),
    name: name.trim(),
    quantity,
    weight: weight > 0 ? weight : null,
    addedAt: new Date().toISOString(),
  };

  currentCharacter.inventory.push(newItem);
  loadInventory();
  showToast("Item added to inventory", "success");
}

function editItem(itemId) {
  const item = currentCharacter.inventory.find((i) => i.id === itemId);
  if (!item) return;

  const newQuantity =
    parseInt(prompt("New quantity:", item.quantity)) || item.quantity;
  item.quantity = newQuantity;

  loadInventory();
  showToast("Item updated", "success");
}

function removeItem(itemId) {
  if (!confirm("Remove this item from inventory?")) return;

  currentCharacter.inventory = currentCharacter.inventory.filter(
    (i) => i.id !== itemId,
  );
  loadInventory();
  showToast("Item removed", "success");
}

// ===== SPELLS =====

function loadSpells() {
  const container = document.getElementById("spellsList");
  if (!container) return;

  if (!currentCharacter.spells || currentCharacter.spells.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">✨</div>
                <p class="empty-state-message">No spells yet</p>
            </div>
        `;
    return;
  }

  // Sort spells by level
  const sortedSpells = [...currentCharacter.spells].sort(
    (a, b) => a.level - b.level,
  );

  container.innerHTML = sortedSpells
    .map(
      (spell) => `
        <div class="spell-item">
            <div class="spell-header">
                <div class="spell-name">${spell.name}</div>
                <div class="spell-level">Level ${spell.level}</div>
            </div>
            <div class="spell-description">${spell.description || "No description"}</div>
            <div style="margin-top: 1rem;">
                <button class="btn btn-danger btn-sm" onclick="removeSpell('${spell.id}')">Remove</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function addSpellPrompt() {
  const name = prompt("Spell name:");
  if (!name || name.trim() === "") return;

  const level = parseInt(prompt("Spell level (0-9):", "0")) || 0;
  const description = prompt("Spell description (optional):") || "";

  if (!currentCharacter.spells) {
    currentCharacter.spells = [];
  }

  const newSpell = {
    id: generateId(),
    name: name.trim(),
    level: Math.max(0, Math.min(9, level)),
    description: description.trim(),
    addedAt: new Date().toISOString(),
  };

  currentCharacter.spells.push(newSpell);
  loadSpells();
  showToast("Spell added", "success");
}

function removeSpell(spellId) {
  if (!confirm("Remove this spell?")) return;

  currentCharacter.spells = currentCharacter.spells.filter(
    (s) => s.id !== spellId,
  );
  loadSpells();
  showToast("Spell removed", "success");
}

// ===== SAVE CHARACTER =====

function saveCharacter() {
  if (!currentCharacter) return;

  // Collect all data
  currentCharacter.name = document.getElementById("charName").value.trim();
  currentCharacter.class = document.getElementById("charClass").value.trim();
  currentCharacter.race = document.getElementById("charRace").value.trim();
  currentCharacter.level =
    parseInt(document.getElementById("charLevel").value) || 1;

  currentCharacter.stats = {
    str: parseInt(document.getElementById("strScore").value) || 10,
    dex: parseInt(document.getElementById("dexScore").value) || 10,
    con: parseInt(document.getElementById("conScore").value) || 10,
    int: parseInt(document.getElementById("intScore").value) || 10,
    wis: parseInt(document.getElementById("wisScore").value) || 10,
    cha: parseInt(document.getElementById("chaScore").value) || 10,
  };

  currentCharacter.ac = parseInt(document.getElementById("ac").value) || 10;
  currentCharacter.initiative =
    parseInt(document.getElementById("initiative").value) || 0;
  currentCharacter.speed =
    parseInt(document.getElementById("speed").value) || 30;
  currentCharacter.currentHP =
    parseInt(document.getElementById("currentHP").value) || 0;
  currentCharacter.maxHP =
    parseInt(document.getElementById("maxHP").value) || 10;
  currentCharacter.gold =
    parseInt(document.getElementById("goldAmount").value) || 0;
  currentCharacter.notes = document.getElementById("charNotes").value;

  currentCharacter.updatedAt = new Date().toISOString();

  // Save to database
  const existing = DB.characters.getById(currentCharacter.id);

  if (existing) {
    DB.characters.update(currentCharacter.id, currentCharacter);
    showToast("Character updated successfully!", "success");
  } else {
    DB.characters.create(currentCharacter);
    Storage.set("currentCharacter", currentCharacter.id);
    showToast("Character created successfully!", "success");
  }

  loadCharacterSelector();
}

function hasUnsavedChanges() {
  // Simple check - in production, you'd want more sophisticated tracking
  return true;
}

function uploadPortrait() {
  showToast("Portrait upload feature coming soon!", "info");
}
