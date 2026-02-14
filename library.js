// ===== LIBRARY DATA =====

const LIBRARY_DATA = {
  spells: [
    {
      id: "spell_1",
      name: "Fireball",
      level: 3,
      school: "Evocation",
      castingTime: "1 action",
      range: "150 feet",
      components: "V, S, M",
      duration: "Instantaneous",
      description:
        "A bright streak flashes from your pointing finger to a point you choose within range and then blossoms with a low roar into an explosion of flame. Each creature in a 20-foot-radius sphere centered on that point must make a Dexterity saving throw. A target takes 8d6 fire damage on a failed save, or half as much damage on a successful one.",
      higherLevels:
        "When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d6 for each slot level above 3rd.",
    },
    {
      id: "spell_2",
      name: "Magic Missile",
      level: 1,
      school: "Evocation",
      castingTime: "1 action",
      range: "120 feet",
      components: "V, S",
      duration: "Instantaneous",
      description:
        "You create three glowing darts of magical force. Each dart hits a creature of your choice that you can see within range. A dart deals 1d4 + 1 force damage to its target. The darts all strike simultaneously.",
      higherLevels:
        "When you cast this spell using a spell slot of 2nd level or higher, the spell creates one more dart for each slot level above 1st.",
    },
    {
      id: "spell_3",
      name: "Cure Wounds",
      level: 1,
      school: "Evocation",
      castingTime: "1 action",
      range: "Touch",
      components: "V, S",
      duration: "Instantaneous",
      description:
        "A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.",
      higherLevels:
        "When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d8 for each slot level above 1st.",
    },
    {
      id: "spell_4",
      name: "Shield",
      level: 1,
      school: "Abjuration",
      castingTime: "1 reaction",
      range: "Self",
      components: "V, S",
      duration: "1 round",
      description:
        "An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from magic missile.",
    },
    {
      id: "spell_5",
      name: "Lightning Bolt",
      level: 3,
      school: "Evocation",
      castingTime: "1 action",
      range: "100 feet",
      components: "V, S, M",
      duration: "Instantaneous",
      description:
        "A stroke of lightning forming a line 100 feet long and 5 feet wide blasts out from you in a direction you choose. Each creature in the line must make a Dexterity saving throw. A creature takes 8d6 lightning damage on a failed save, or half as much damage on a successful one.",
    },
  ],
  items: [
    {
      id: "item_1",
      name: "Longsword",
      type: "Weapon (martial, melee)",
      rarity: "Common",
      cost: "15 gp",
      weight: "3 lb",
      description:
        "A versatile martial weapon that deals 1d8 slashing damage (1d10 if wielded with two hands). This weapon has the versatile property.",
      properties: "Versatile (1d10)",
    },
    {
      id: "item_2",
      name: "Potion of Healing",
      type: "Potion",
      rarity: "Common",
      cost: "50 gp",
      weight: "0.5 lb",
      description:
        "A character who drinks the magical red fluid in this vial regains 2d4 + 2 hit points. Drinking or administering a potion takes an action.",
    },
    {
      id: "item_3",
      name: "Leather Armor",
      type: "Armor (light)",
      rarity: "Common",
      cost: "10 gp",
      weight: "10 lb",
      description:
        "The breastplate and shoulder protectors of this armor are made of leather that has been stiffened by being boiled in oil. The rest of the armor is made of softer and more flexible materials.",
      armorClass: "11 + Dex modifier",
    },
    {
      id: "item_4",
      name: "Ring of Protection",
      type: "Ring",
      rarity: "Rare",
      cost: "3,500 gp",
      weight: "0 lb",
      description:
        "You gain a +1 bonus to AC and saving throws while wearing this ring. One of the most essential requirement",
      attunement: "Requires attunement",
    },
    {
      id: "item_5",
      name: "Bag of Holding",
      type: "Wondrous Item",
      rarity: "Uncommon",
      cost: "500 gp",
      weight: "15 lb",
      description:
        "This bag has an interior space considerably larger than its outside dimensions, roughly 2 feet in diameter at the mouth and 4 feet deep. The bag can hold up to 500 pounds, not exceeding a volume of 64 cubic feet.",
    },
  ],
  monsters: [
    {
      id: "monster_1",
      name: "Goblin",
      type: "Small humanoid (goblinoid)",
      cr: "1/4",
      ac: "15 (leather armor, shield)",
      hp: "7 (2d6)",
      speed: "30 ft",
      description:
        "A small, black-hearted, selfish humanoid. Goblins are lazy and undisciplined, making them poor servants, laborers, and guards.",
      abilities: "STR 8, DEX 14, CON 10, INT 10, WIS 8, CHA 8",
      actions:
        "Scimitar: Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 5 (1d6 + 2) slashing damage.",
    },
    {
      id: "monster_2",
      name: "Adult Red Dragon",
      type: "Huge dragon",
      cr: "17",
      ac: "19 (natural armor)",
      hp: "256 (19d12 + 133)",
      speed: "40 ft., climb 40 ft., fly 80 ft",
      description:
        "The most covetous of the true dragons, red dragons tirelessly seek to increase their treasure hoards. They are exceptionally vain, even for dragons.",
      abilities: "STR 27, DEX 10, CON 25, INT 16, WIS 13, CHA 21",
      actions: "Multiattack, Bite, Claw, Tail, Fire Breath",
    },
    {
      id: "monster_3",
      name: "Orc",
      type: "Medium humanoid (orc)",
      cr: "1/2",
      ac: "13 (hide armor)",
      hp: "15 (2d8 + 6)",
      speed: "30 ft",
      description:
        "Orcs are savage raiders and pillagers with stooped postures, piggish faces, and prominent teeth that resemble tusks.",
      abilities: "STR 16, DEX 12, CON 16, INT 7, WIS 11, CHA 10",
      actions:
        "Greataxe: Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 9 (1d12 + 3) slashing damage.",
    },
    {
      id: "monster_4",
      name: "Beholder",
      type: "Large aberration",
      cr: "13",
      ac: "18 (natural armor)",
      hp: "180 (19d10 + 76)",
      speed: "0 ft., fly 20 ft. (hover)",
      description:
        "One glance at a beholder is enough to assess its foul and otherworldly nature. Aggressive, hateful, and greedy, these aberrations dismiss all other creatures as lesser beings.",
      abilities: "STR 10, DEX 14, CON 18, INT 17, WIS 15, CHA 17",
      actions: "Bite, Eye Rays (10 different rays)",
    },
  ],
  rules: [
    {
      id: "rule_1",
      name: "Combat",
      category: "Core Rules",
      description:
        "Combat in D&D is structured in rounds. Each round represents about 6 seconds in the game world. During a round, each participant takes a turn. The order of turns is determined by initiative rolls at the start of combat.",
      details:
        "On your turn, you can move a distance up to your speed and take one action. Common actions include: Attack, Cast a Spell, Dash, Disengage, Dodge, Help, Hide, Ready, Search, Use an Object.",
    },
    {
      id: "rule_2",
      name: "Advantage and Disadvantage",
      category: "Core Mechanics",
      description:
        "Advantage and disadvantage reflect the circumstances affecting a d20 roll. When you have advantage, you roll two d20s and use the higher result. When you have disadvantage, you use the lower result.",
      details:
        "Multiple instances of advantage or disadvantage don't stack. If you have both advantage and disadvantage, they cancel out regardless of how many of each you have.",
    },
    {
      id: "rule_3",
      name: "Spellcasting",
      category: "Magic",
      description:
        "Magic permeates the worlds of D&D and most often appears in the form of a spell. To cast a spell, you must have the spell prepared (or in your spell list for some classes) and expend a spell slot of the spell's level or higher.",
      details:
        "Spellcasting requires concentration for some spells, limiting you to one concentration spell at a time. If you take damage while concentrating, you must make a Constitution saving throw to maintain concentration.",
    },
    {
      id: "rule_4",
      name: "Resting",
      category: "Recovery",
      description:
        "Adventurers can take short rests and long rests to recover hit points and abilities. A short rest is a period of downtime, at least 1 hour long. A long rest is a period of extended downtime, at least 8 hours long.",
      details:
        "During a short rest, you can spend Hit Dice to regain hit points. During a long rest, you regain all lost hit points and spent Hit Dice up to half your maximum.",
    },
  ],
};

let currentCategory = "all";
let allItems = [];

// ===== INITIALIZE =====

document.addEventListener("DOMContentLoaded", () => {
  const user = getCurrentUser();
  if (!user) return;

  // Combine all items
  allItems = [
    ...LIBRARY_DATA.spells.map((item) => ({ ...item, category: "spells" })),
    ...LIBRARY_DATA.items.map((item) => ({ ...item, category: "items" })),
    ...LIBRARY_DATA.monsters.map((item) => ({ ...item, category: "monsters" })),
    ...LIBRARY_DATA.rules.map((item) => ({ ...item, category: "rules" })),
  ];

  displayItems(allItems);
});

// ===== FILTER & SEARCH =====

function filterCategory(category) {
  currentCategory = category;

  // Update active tab
  document
    .querySelectorAll(".category-tab")
    .forEach((tab) => tab.classList.remove("active"));
  event.target.closest(".category-tab").classList.add("active");

  // Filter items
  let filtered = allItems;
  if (category !== "all") {
    filtered = allItems.filter((item) => item.category === category);
  }

  displayItems(filtered);
}

function searchLibrary(query) {
  const searchTerm = query.toLowerCase().trim();

  if (!searchTerm) {
    filterCategory(currentCategory);
    return;
  }

  let filtered = allItems;
  if (currentCategory !== "all") {
    filtered = allItems.filter((item) => item.category === currentCategory);
  }

  filtered = filtered.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm),
  );

  displayItems(filtered);
}

// ===== DISPLAY ITEMS =====

function displayItems(items) {
  const grid = document.getElementById("libraryGrid");
  if (!grid) return;

  if (items.length === 0) {
    grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">🔍</div>
                <h3 class="empty-state-title">No Results Found</h3>
                <p class="empty-state-message">Try adjusting your search or filters</p>
            </div>
        `;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const badgeClass = `badge-${item.category.slice(0, -1)}`; // Remove 's' from category
      const badgeText = getBadgeText(item);
      const stats = getItemStats(item);

      return `
            <div class="library-item" onclick="showItemDetails('${item.id}', '${item.category}')">
                <div class="item-header">
                    <h3 class="item-title">${item.name}</h3>
                    <span class="item-badge ${badgeClass}">${badgeText}</span>
                </div>
                <p class="item-description">${truncateText(item.description, 120)}</p>
                ${stats ? `<div class="item-stats">${stats}</div>` : ""}
            </div>
        `;
    })
    .join("");
}

function getBadgeText(item) {
  switch (item.category) {
    case "spells":
      return `Level ${item.level}`;
    case "items":
      return item.rarity;
    case "monsters":
      return `CR ${item.cr}`;
    case "rules":
      return item.category;
    default:
      return "";
  }
}

function getItemStats(item) {
  const stats = [];

  if (item.category === "spells") {
    if (item.school) stats.push(`<span class="stat-tag">${item.school}</span>`);
    if (item.range) stats.push(`<span class="stat-tag">${item.range}</span>`);
  } else if (item.category === "items") {
    if (item.cost) stats.push(`<span class="stat-tag">${item.cost}</span>`);
    if (item.weight) stats.push(`<span class="stat-tag">${item.weight}</span>`);
  } else if (item.category === "monsters") {
    if (item.ac) stats.push(`<span class="stat-tag">AC ${item.ac}</span>`);
    if (item.hp) stats.push(`<span class="stat-tag">HP ${item.hp}</span>`);
  }

  return stats.join("");
}

function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + "...";
}

// ===== ITEM DETAILS =====

function showItemDetails(itemId, category) {
  const item = allItems.find((i) => i.id === itemId);
  if (!item) return;

  document.getElementById("detailModalTitle").textContent = item.name;

  const content = document.getElementById("detailContent");
  content.innerHTML = generateDetailHTML(item);

  showModal("detailModal");
}

function generateDetailHTML(item) {
  let html = `<h2 class="detail-title">${item.name}</h2>`;

  if (item.category === "spells") {
    html += `
            <div class="detail-section">
                <div class="detail-label">Level ${item.level} ${item.school}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Casting Time</div>
                <div class="detail-text">${item.castingTime}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Range</div>
                <div class="detail-text">${item.range}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Components</div>
                <div class="detail-text">${item.components}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Duration</div>
                <div class="detail-text">${item.duration}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Description</div>
                <div class="detail-text">${item.description}</div>
            </div>
            ${
              item.higherLevels
                ? `
                <div class="detail-section">
                    <div class="detail-label">At Higher Levels</div>
                    <div class="detail-text">${item.higherLevels}</div>
                </div>
            `
                : ""
            }
        `;
  } else if (item.category === "items") {
    html += `
            <div class="detail-section">
                <div class="detail-label">${item.type} • ${item.rarity}</div>
            </div>
            ${
              item.cost
                ? `
                <div class="detail-section">
                    <div class="detail-label">Cost</div>
                    <div class="detail-text">${item.cost}</div>
                </div>
            `
                : ""
            }
            ${
              item.weight
                ? `
                <div class="detail-section">
                    <div class="detail-label">Weight</div>
                    <div class="detail-text">${item.weight}</div>
                </div>
            `
                : ""
            }
            <div class="detail-section">
                <div class="detail-label">Description</div>
                <div class="detail-text">${item.description}</div>
            </div>
            ${
              item.properties
                ? `
                <div class="detail-section">
                    <div class="detail-label">Properties</div>
                    <div class="detail-text">${item.properties}</div>
                </div>
            `
                : ""
            }
            ${
              item.armorClass
                ? `
                <div class="detail-section">
                    <div class="detail-label">Armor Class</div>
                    <div class="detail-text">${item.armorClass}</div>
                </div>
            `
                : ""
            }
            ${
              item.attunement
                ? `
                <div class="detail-section">
                    <div class="detail-label">Attunement</div>
                    <div class="detail-text">${item.attunement}</div>
                </div>
            `
                : ""
            }
        `;
  } else if (item.category === "monsters") {
    html += `
            <div class="detail-section">
                <div class="detail-label">${item.type} • CR ${item.cr}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Armor Class</div>
                <div class="detail-text">${item.ac}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Hit Points</div>
                <div class="detail-text">${item.hp}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Speed</div>
                <div class="detail-text">${item.speed}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Abilities</div>
                <div class="detail-text">${item.abilities}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Description</div>
                <div class="detail-text">${item.description}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Actions</div>
                <div class="detail-text">${item.actions}</div>
            </div>
        `;
  } else if (item.category === "rules") {
    html += `
            <div class="detail-section">
                <div class="detail-label">${item.category}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Overview</div>
                <div class="detail-text">${item.description}</div>
            </div>
            <div class="detail-section">
                <div class="detail-label">Details</div>
                <div class="detail-text">${item.details}</div>
            </div>
        `;
  }

  return html;
}
