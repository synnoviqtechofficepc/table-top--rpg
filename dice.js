// ===== DICE ROLLING SYSTEM =====

function rollDiceModal(sides) {
  const modifier = parseInt(
    document.getElementById("diceModifier")?.value || 0,
  );
  const result = rollDice(sides, 1, modifier);
  displayDiceResult(result, sides);
}

function rollDice(sides, count = 1, modifier = 0) {
  const rolls = [];
  let total = 0;

  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    rolls.push(roll);
    total += roll;
  }

  total += modifier;

  return {
    sides,
    count,
    modifier,
    rolls,
    total,
    isCritical: sides === 20 && rolls[0] === 20,
    isFumble: sides === 20 && rolls[0] === 1,
  };
}

function displayDiceResult(result, sides) {
  const resultDiv = document.getElementById("diceResult");
  if (!resultDiv) return;

  let criticalClass = "";
  if (result.isCritical) {
    criticalClass = "critical-success";
  } else if (result.isFumble) {
    criticalClass = "critical-fail";
  }

  resultDiv.innerHTML = `
        <div class="dice-result-number ${criticalClass}" style="animation: rollDice 0.5s ease;">
            ${result.total}
        </div>
        <div class="dice-result-label">
            ${result.count}d${sides}${result.modifier !== 0 ? (result.modifier > 0 ? "+" : "") + result.modifier : ""}
        </div>
        ${result.isCritical ? '<div style="color: var(--success-500); font-weight: 700;">CRITICAL SUCCESS!</div>' : ""}
        ${result.isFumble ? '<div style="color: var(--danger-500); font-weight: 700;">CRITICAL FAIL!</div>' : ""}
    `;
}

// Advanced dice roll with notation (e.g., "2d6+3")
function rollDiceNotation(notation) {
  const regex = /(\d+)d(\d+)([+-]\d+)?/i;
  const match = notation.match(regex);

  if (!match) {
    return null;
  }

  const count = parseInt(match[1]);
  const sides = parseInt(match[2]);
  const modifier = match[3] ? parseInt(match[3]) : 0;

  return rollDice(sides, count, modifier);
}
