/**
 * OFICINA DO NOEL - LÓGICA DO JOGO (24 PERSONAGENS + ESTANTE 6x6)
 */

const BOARD_ROWS = 6;
const BOARD_COLUMNS = 6;
const SHELF_COLUMNS = BOARD_COLUMNS / 3;
const SHELVES_COUNT = BOARD_ROWS * SHELF_COLUMNS;
const MIN_EMPTY_SLOTS = 1;

const LEVELS_CONFIG = [
  {
    level: 1,
    shelvesCount: SHELVES_COUNT,
    triosTarget: 7,
    startingTrios: 7,
    bonusPieces: 0,
    toyTypesCount: 8,
    timeLimit: 120,
    pointsPerTrio: 100,
    slotScale: 100,
    mobileSlotScale: 100
  },
  {
    level: 2,
    shelvesCount: SHELVES_COUNT,
    triosTarget: 9,
    startingTrios: 9,
    bonusPieces: 1,
    toyTypesCount: 12,
    timeLimit: 135,
    pointsPerTrio: 150,
    slotScale: 94,
    mobileSlotScale: 98
  },
  {
    level: 3,
    shelvesCount: SHELVES_COUNT,
    triosTarget: 10,
    startingTrios: 10,
    bonusPieces: 2,
    toyTypesCount: 16,
    timeLimit: 150,
    pointsPerTrio: 220,
    slotScale: 88,
    mobileSlotScale: 96
  },
  {
    level: 4,
    shelvesCount: SHELVES_COUNT,
    triosTarget: 11,
    startingTrios: 10,
    bonusPieces: 3,
    toyTypesCount: 20,
    timeLimit: 175,
    pointsPerTrio: 300,
    slotScale: 82,
    mobileSlotScale: 94
  },
  {
    level: 5,
    shelvesCount: SHELVES_COUNT,
    triosTarget: 11,
    startingTrios: 9,
    bonusPieces: 4,
    toyTypesCount: 22,
    timeLimit: 190,
    pointsPerTrio: 350,
    slotScale: 76,
    mobileSlotScale: 92
  },
  {
    level: 6,
    shelvesCount: SHELVES_COUNT,
    triosTarget: 12,
    startingTrios: 10,
    bonusPieces: 3,
    toyTypesCount: 24,
    timeLimit: 205,
    pointsPerTrio: 400,
    slotScale: 70,
    mobileSlotScale: 90
  }
];

const state = {
  playerName: "",
  playerKey: "",
  currentLevelIndex: 0,
  score: 0,
  triosCompleted: 0,
  timeLeft: 0,
  timerInterval: null,
  shelves: [],
  selectedSlot: null,
  isBusy: false,
  reinforcementKeys: new Set(),
  dragState: {
    active: false,
    moved: false,
    fromShelf: null,
    fromSlot: null,
    startX: 0,
    startY: 0,
    hoveredEl: null,
    svgHtml: ""
  }
};

const dom = {
  scoreValue: document.getElementById("scoreValue"),
  timerValue: document.getElementById("timerValue"),
  triosCount: document.getElementById("triosCount"),
  triosTotal: document.getElementById("triosTotal"),
  levelValue: document.getElementById("levelValue"),
  shelvesContainer: document.getElementById("shelvesContainer"),
  toastMessage: document.getElementById("toastMessage"),
  playerNameDisplay: document.getElementById("playerNameDisplay"),
  rankingList: document.getElementById("rankingList"),
  dbStatusBadge: document.getElementById("dbStatusBadge"),
  dragGhost: document.getElementById("dragGhost"),
  nameModal: document.getElementById("nameModal"),
  nameForm: document.getElementById("nameForm"),
  playerNameInput: document.getElementById("playerNameInput"),
  nameErrorMsg: document.getElementById("nameErrorMsg"),
  btnChangeName: document.getElementById("btnChangeName"),
  btnRestartLevel: document.getElementById("btnRestartLevel"),
  levelModal: document.getElementById("levelModal"),
  levelModalIcon: document.getElementById("levelModalIcon"),
  levelModalTitle: document.getElementById("levelModalTitle"),
  levelModalText: document.getElementById("levelModalText"),
  levelModalStats: document.getElementById("levelModalStats"),
  btnNextAction: document.getElementById("btnNextAction")
};

// =========================================================================
// 1. RANKING GLOBAL (GOOGLE FIREBASE FIRESTORE + FALLBACK LOCALSTORAGE)
// =========================================================================
const LOCAL_RANKING_KEY = "oficina_do_noel_ranking_v2";

function normalizeName(name) {
  return name
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

async function fetchRanking() {
  if (isFirebaseReady && db) {
    dom.dbStatusBadge.textContent = "Firebase";
    dom.dbStatusBadge.className = "db-badge online";
    try {
      const snapshot = await withTimeout(db
        .collection("ranking_natal")
        .orderBy("score", "desc")
        .limit(20)
        .get(), 2500);

      const list = [];
      snapshot.forEach((doc) => list.push(doc.data()));
      return list;
    } catch (error) {
      console.warn("Firebase indisponível; usando armazenamento local:", error.message);
      isFirebaseReady = false;
    }
  }

  dom.dbStatusBadge.textContent = "Local";
  dom.dbStatusBadge.className = "db-badge local";
  const raw = localStorage.getItem(LOCAL_RANKING_KEY);
  const list = raw ? JSON.parse(raw) : [];
  return list.sort((a, b) => b.score - a.score);
}

async function checkNameExists(rawName) {
  const key = normalizeName(rawName);
  if (!key) return true;

  if (isFirebaseReady && db) {
    try {
      const docRef = await withTimeout(db.collection("ranking_natal").doc(key).get(), 2500);
      return docRef.exists;
    } catch (error) {
      console.warn("Verificação do nome pelo Firebase excedeu o tempo; usando ranking local:", error.message);
      isFirebaseReady = false;
    }
  }

  const list = await fetchRanking();
  return list.some((entry) => entry.key === key);
}

async function registerPlayerName(rawName) {
  const cleanName = rawName.trim();
  const key = normalizeName(cleanName);

  const newEntry = {
    key,
    name: cleanName,
    score: 0,
    updatedAt: Date.now()
  };

  if (isFirebaseReady && db) {
    try {
      await withTimeout(db.collection("ranking_natal").doc(key).set(newEntry), 2500);
      await renderRanking();
      return;
    } catch (error) {
      console.warn("Não foi possível registrar no Firebase; usando armazenamento local:", error.message);
      isFirebaseReady = false;
    }
  }

  const list = await fetchRanking();
  if (!list.some((entry) => entry.key === key)) {
    list.push(newEntry);
  }
  localStorage.setItem(LOCAL_RANKING_KEY, JSON.stringify(list));
  await renderRanking();
}

async function savePlayerScore(newScore) {
  if (!state.playerKey) return;

  if (isFirebaseReady && db) {
    try {
      const docRef = db.collection("ranking_natal").doc(state.playerKey);
      const doc = await withTimeout(docRef.get(), 2500);
      const currentBest = doc.exists ? doc.data().score || 0 : 0;

      if (newScore > currentBest) {
        await withTimeout(docRef.set(
          {
            key: state.playerKey,
            name: state.playerName,
            score: newScore,
            updatedAt: Date.now()
          },
          { merge: true }
        ), 2500);
      }
      await renderRanking();
      return;
    } catch (error) {
      console.warn("Não foi possível salvar no Firebase; usando armazenamento local:", error.message);
      isFirebaseReady = false;
    }
  }

  const list = await fetchRanking();
  const idx = list.findIndex((item) => item.key === state.playerKey);
  if (idx >= 0) {
    if (newScore > list[idx].score) {
      list[idx].score = newScore;
      list[idx].updatedAt = Date.now();
    }
  } else {
    list.push({
      key: state.playerKey,
      name: state.playerName,
      score: newScore,
      updatedAt: Date.now()
    });
  }
  localStorage.setItem(LOCAL_RANKING_KEY, JSON.stringify(list));
  await renderRanking();
}

async function renderRanking() {
  const list = await fetchRanking();
  dom.rankingList.innerHTML = "";

  if (list.length === 0) {
    dom.rankingList.innerHTML = `<li class="ranking-empty">Nenhum jogador ainda. Seja o primeiro!</li>`;
    return;
  }

  list.slice(0, 10).forEach((entry, index) => {
    const li = document.createElement("li");
    li.className = "ranking-item" + (entry.key === state.playerKey ? " is-me" : "");

    const formattedScore = entry.score.toLocaleString("pt-BR");
    li.innerHTML = `
      <span class="rank-pos">${index + 1}</span>
      <span class="rank-name">${escapeHtml(entry.name)}</span>
      <span class="rank-score">${formattedScore} pts</span>
    `;
    dom.rankingList.appendChild(li);
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// =========================================================================
// 2. VALIDAÇÃO DO NOME ÚNICO
// =========================================================================
dom.nameForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const rawName = dom.playerNameInput.value.trim();
  dom.nameErrorMsg.textContent = "";

  if (rawName.length < 2) {
    dom.nameErrorMsg.textContent = "Digite um nome com pelo menos 2 letras.";
    return;
  }

  const submitBtn = document.getElementById("btnStartGame");
  submitBtn.disabled = true;
  submitBtn.textContent = "Verificando nome...";

  try {
    const exists = await checkNameExists(rawName);

    if (exists) {
      dom.nameErrorMsg.textContent = `O nome "${rawName}" já está em uso no ranking! Escolha outro nome.`;
      dom.playerNameInput.focus();
      return;
    }

    state.playerName = rawName;
    state.playerKey = normalizeName(rawName);
    dom.playerNameDisplay.textContent = state.playerName;

    submitBtn.textContent = "Entrando na oficina...";
    await registerPlayerName(rawName);

    dom.nameModal.classList.remove("active");
    if (typeof ChristmasMusic !== "undefined") {
      ChristmasMusic.start();
    }
    startNewGame();
  } catch (error) {
    console.error("Erro ao iniciar o jogo:", error);
    dom.nameErrorMsg.textContent = "Não foi possível verificar agora. Tente novamente em alguns segundos.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Começar a Jogar";
  }
});

dom.btnChangeName.addEventListener("click", () => {
  clearInterval(state.timerInterval);
  dom.playerNameInput.value = "";
  dom.nameErrorMsg.textContent = "";
  dom.nameModal.classList.add("active");
  dom.playerNameInput.focus();
});

// =========================================================================
// 3. MECÂNICA DO JOGO (GRADE 6x6 + 24 PERSONAGENS)
// =========================================================================
function startNewGame() {
  state.score = 0;
  state.currentLevelIndex = 0;
  startLevel(0);
}

function startLevel(levelIndex) {
  clearInterval(state.timerInterval);
  state.currentLevelIndex = levelIndex;
  const config = LEVELS_CONFIG[levelIndex];

  state.triosCompleted = 0;
  state.timeLeft = config.timeLimit;
  state.selectedSlot = null;
  state.isBusy = false;

  generateShelves(config);
  dom.shelvesContainer.style.setProperty("--slot-scale", `${config.slotScale}%`);
  dom.shelvesContainer.style.setProperty(
    "--mobile-slot-scale",
    `${config.mobileSlotScale}%`
  );
  updateHUD();
  renderShelves();
  showToast(`Fase ${config.level}: Junte ${config.triosTarget} trios (${config.toyTypesCount} tipos na fase)!`);

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();

    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleTimeUp();
    }
  }, 1000);
}

function generateShelves(config) {
  const totalSlots = config.shelvesCount * 3;
  const shuffledCharacters = [...CHRISTMAS_TOYS];
  shuffleArray(shuffledCharacters);
  const availableToys = shuffledCharacters.slice(0, config.toyTypesCount);

  const itemsPool = [];
  for (let i = 0; i < config.startingTrios; i++) {
    const toy = availableToys[i % availableToys.length];
    itemsPool.push(toy.id, toy.id, toy.id);
  }

  for (let i = 0; i < config.bonusPieces; i++) {
    itemsPool.push(availableToys[i % config.startingTrios].id);
  }

  while (itemsPool.length < totalSlots) {
    itemsPool.push(null);
  }

  let validBoard = false;
  while (!validBoard) {
    shuffleArray(itemsPool);
    state.shelves = [];
    validBoard = true;

    for (let s = 0; s < config.shelvesCount; s++) {
      const slice = itemsPool.slice(s * 3, s * 3 + 3);
      if (slice[0] && slice[0] === slice[1] && slice[1] === slice[2]) {
        validBoard = false;
        break;
      }
      state.shelves.push(slice);
    }

    // Garante que não comece com 3+ iguais alinhados na vertical ou horizontalmente seguidos
    if (validBoard) {
      for (let col = 0; col < BOARD_COLUMNS && validBoard; col++) {
        for (let r = 0; r <= BOARD_ROWS - 3; r++) {
          const c0 = getToyAtGrid(r, col);
          const c1 = getToyAtGrid(r + 1, col);
          const c2 = getToyAtGrid(r + 2, col);
          if (c0 && c0 === c1 && c1 === c2) {
            validBoard = false;
            break;
          }
        }
      }
    }

    if (validBoard) {
      for (let r = 0; r < BOARD_ROWS && validBoard; r++) {
        for (let col = 0; col <= BOARD_COLUMNS - 3; col++) {
          const h0 = getToyAtGrid(r, col);
          const h1 = getToyAtGrid(r, col + 1);
          const h2 = getToyAtGrid(r, col + 2);
          if (h0 && h0 === h1 && h1 === h2) {
            validBoard = false;
            break;
          }
        }
      }
    }
  }
}

function gridToShelfSlot(row, col) {
  const shelfCol = Math.floor(col / 3);
  const slotIndex = col % 3;
  const shelfIndex = row * SHELF_COLUMNS + shelfCol;
  return { shelfIndex, slotIndex };
}

function shelfSlotToGrid(shelfIndex, slotIndex) {
  const row = Math.floor(shelfIndex / SHELF_COLUMNS);
  const col = (shelfIndex % SHELF_COLUMNS) * 3 + slotIndex;
  return { row, col };
}

function getToyAtGrid(row, col) {
  const { shelfIndex, slotIndex } = gridToShelfSlot(row, col);
  return state.shelves[shelfIndex]?.[slotIndex] || null;
}

function wouldCreateMatchAt(shelfIndex, slotIndex, toyId) {
  const { row, col } = shelfSlotToGrid(shelfIndex, slotIndex);
  const countInDirection = (rowStep, colStep) => {
    let count = 0;
    let nextRow = row + rowStep;
    let nextCol = col + colStep;

    while (
      nextRow >= 0 &&
      nextRow < BOARD_ROWS &&
      nextCol >= 0 &&
      nextCol < BOARD_COLUMNS &&
      getToyAtGrid(nextRow, nextCol) === toyId
    ) {
      count++;
      nextRow += rowStep;
      nextCol += colStep;
    }

    return count;
  };

  const horizontalCount =
    1 + countInDirection(0, -1) + countInDirection(0, 1);
  const verticalCount =
    1 + countInDirection(-1, 0) + countInDirection(1, 0);

  return horizontalCount >= 3 || verticalCount >= 3;
}

function placeToyInSafeSlot(toyId, emptySlots) {
  const candidates = [...emptySlots];
  shuffleArray(candidates);
  const target = candidates.find(
    ({ shelfIndex, slotIndex }) =>
      !wouldCreateMatchAt(shelfIndex, slotIndex, toyId)
  );
  if (!target) return null;

  const emptyIndex = emptySlots.findIndex(
    (slot) =>
      slot.shelfIndex === target.shelfIndex &&
      slot.slotIndex === target.slotIndex
  );
  emptySlots.splice(emptyIndex, 1);
  state.shelves[target.shelfIndex][target.slotIndex] = toyId;
  state.reinforcementKeys.add(`${target.shelfIndex}-${target.slotIndex}`);
  return target;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function renderShelves() {
  dom.shelvesContainer.innerHTML = "";

  state.shelves.forEach((shelf, shelfIndex) => {
    const shelfEl = document.createElement("div");
    shelfEl.className = "shelf-box";
    shelfEl.dataset.shelf = shelfIndex;

    shelf.forEach((toyId, slotIndex) => {
      const slotEl = document.createElement("div");
      slotEl.className = "slot" + (toyId ? "" : " empty-slot");
      slotEl.dataset.shelf = shelfIndex;
      slotEl.dataset.slot = slotIndex;

      if (
        state.selectedSlot &&
        state.selectedSlot.shelfIndex === shelfIndex &&
        state.selectedSlot.slotIndex === slotIndex
      ) {
        slotEl.classList.add("selected");
      }

      if (toyId) {
        const toyObj = CHRISTMAS_TOYS.find((t) => t.id === toyId);
        slotEl.title = toyObj.name;
        slotEl.innerHTML = toyObj.svg;
        const cellKey = `${shelfIndex}-${slotIndex}`;
        if (state.reinforcementKeys.has(cellKey)) {
          slotEl.classList.add("spawn-reinforce");
          state.reinforcementKeys.delete(cellKey);
        }
      }

      slotEl.addEventListener("pointerdown", (e) => onSlotPointerDown(e, shelfIndex, slotIndex));
      shelfEl.appendChild(slotEl);
    });

    dom.shelvesContainer.appendChild(shelfEl);
  });
}

// =========================================================================
// 4. ARRASTAR E SOLTAR + CLIQUE UNIFICADO
// =========================================================================
function onSlotPointerDown(e, shelfIndex, slotIndex) {
  if (state.isBusy) return;
  if (e.pointerType === "mouse" && e.button !== 0) return;

  const toyId = state.shelves[shelfIndex][slotIndex];

  if (!toyId) {
    handleSlotClick(shelfIndex, slotIndex);
    return;
  }

  const toyObj = CHRISTMAS_TOYS.find((t) => t.id === toyId);
  state.dragState = {
    active: true,
    moved: false,
    fromShelf: shelfIndex,
    fromSlot: slotIndex,
    startX: e.clientX,
    startY: e.clientY,
    hoveredEl: null,
    svgHtml: toyObj.svg
  };
}

window.addEventListener("pointermove", (e) => {
  const ds = state.dragState;
  if (!ds.active) return;

  const dx = e.clientX - ds.startX;
  const dy = e.clientY - ds.startY;

  if (!ds.moved && Math.hypot(dx, dy) > 6) {
    ds.moved = true;
    state.selectedSlot = null;

    const sourceSlot = dom.shelvesContainer.querySelector(
      `.slot[data-shelf="${ds.fromShelf}"][data-slot="${ds.fromSlot}"]`
    );
    if (sourceSlot) sourceSlot.classList.add("dragging-source");

    dom.dragGhost.innerHTML = ds.svgHtml;
    dom.dragGhost.style.display = "block";
  }

  if (ds.moved) {
    dom.dragGhost.style.left = `${e.clientX}px`;
    dom.dragGhost.style.top = `${e.clientY}px`;

    const targetEl = document.elementFromPoint(e.clientX, e.clientY);
    const slotTarget = targetEl ? targetEl.closest(".slot") : null;

    if (ds.hoveredEl && ds.hoveredEl !== slotTarget) {
      ds.hoveredEl.classList.remove("drag-over");
    }

    if (slotTarget) {
      const hShelf = Number(slotTarget.dataset.shelf);
      const hSlot = Number(slotTarget.dataset.slot);
      const isTargetEmpty = state.shelves[hShelf]?.[hSlot] === null;
      if (isTargetEmpty) {
        slotTarget.classList.add("drag-over");
        ds.hoveredEl = slotTarget;
      } else {
        ds.hoveredEl = null;
      }
    } else {
      ds.hoveredEl = null;
    }
  }
});

window.addEventListener("pointerup", (e) => {
  const ds = state.dragState;
  if (!ds.active) return;

  dom.dragGhost.style.display = "none";
  if (ds.hoveredEl) {
    ds.hoveredEl.classList.remove("drag-over");
  }

  const wasDragged = ds.moved;
  const fromShelf = ds.fromShelf;
  const fromSlot = ds.fromSlot;

  state.dragState.active = false;
  state.dragState.moved = false;
  state.dragState.hoveredEl = null;

  if (!wasDragged) {
    handleSlotClick(fromShelf, fromSlot);
    return;
  }

  const dropEl = document.elementFromPoint(e.clientX, e.clientY);
  const targetSlotEl = dropEl ? dropEl.closest(".slot") : null;

  if (!targetSlotEl) {
    renderShelves();
    return;
  }

  const toShelf = Number(targetSlotEl.dataset.shelf);
  const toSlot = Number(targetSlotEl.dataset.slot);

  if (fromShelf === toShelf && fromSlot === toSlot) {
    renderShelves();
    return;
  }

  if (state.shelves[toShelf][toSlot] !== null) {
    showToast("Só é possível arrastar para um espaço vazio!");
    renderShelves();
    return;
  }

  moveToEmptySlot(fromShelf, fromSlot, toShelf, toSlot);
});

function handleSlotClick(shelfIndex, slotIndex) {
  if (state.isBusy) return;

  const clickedToy = state.shelves[shelfIndex][slotIndex];

  if (!state.selectedSlot) {
    if (!clickedToy) {
      showToast("Clique ou arraste um personagem para movê-lo!");
      return;
    }
    state.selectedSlot = { shelfIndex, slotIndex };
    renderShelves();
    return;
  }

  if (
    state.selectedSlot.shelfIndex === shelfIndex &&
    state.selectedSlot.slotIndex === slotIndex
  ) {
    state.selectedSlot = null;
    renderShelves();
    return;
  }

  // Se clicou em outro espaço já ocupado, troca a seleção para o novo personagem (nunca troca de lugar)
  if (clickedToy !== null) {
    state.selectedSlot = { shelfIndex, slotIndex };
    showToast("Escolha um espaço vazio para colocar este personagem!");
    renderShelves();
    return;
  }

  const from = state.selectedSlot;
  state.selectedSlot = null;
  moveToEmptySlot(from.shelfIndex, from.slotIndex, shelfIndex, slotIndex);
}

function moveToEmptySlot(fromShelf, fromSlot, toShelf, toSlot) {
  const movingToy = state.shelves[fromShelf][fromSlot];
  const targetToy = state.shelves[toShelf][toSlot];

  // Só permite mover para um espaço vazio
  if (!movingToy || targetToy !== null) {
    renderShelves();
    return false;
  }

  state.shelves[fromShelf][fromSlot] = null;
  state.shelves[toShelf][toSlot] = movingToy;

  renderShelves();
  checkMatches([toShelf, fromShelf]);
  return true;
}

function checkMatches(shelfIndicesToCheck) {
  const config = LEVELS_CONFIG[state.currentLevelIndex];
  const cellsToClear = new Map(); // key "shelfIndex-slotIndex" -> { shelfIndex, slotIndex, toyId, direction }
  const touchedShelves = new Set();
  let maxSingleLineLength = 0;

  // 1) Combinações HORIZONTAIS em cada prateleira (3 espaços da prateleira)
  state.shelves.forEach((shelf, sIdx) => {
    if (shelf[0] && shelf[0] === shelf[1] && shelf[1] === shelf[2]) {
      touchedShelves.add(sIdx);
      maxSingleLineLength = Math.max(maxSingleLineLength, 3);
      for (let slot = 0; slot < 3; slot++) {
        cellsToClear.set(`${sIdx}-${slot}`, {
          shelfIndex: sIdx,
          slotIndex: slot,
          toyId: shelf[slot],
          direction: "horizontal"
        });
      }
    }
  });

  // 1b) Sequências HORIZONTAIS contíguas na grade 6x6
  for (let r = 0; r < BOARD_ROWS; r++) {
    let col = 0;
    while (col < BOARD_COLUMNS) {
      const startToy = getToyAtGrid(r, col);
      if (!startToy) {
        col++;
        continue;
      }
      let endCol = col;
      while (endCol + 1 < BOARD_COLUMNS && getToyAtGrid(r, endCol + 1) === startToy) {
        endCol++;
      }
      const runLen = endCol - col + 1;
      if (runLen >= 3) {
        maxSingleLineLength = Math.max(maxSingleLineLength, runLen);
        for (let c = col; c <= endCol; c++) {
          const pos = gridToShelfSlot(r, c);
          touchedShelves.add(pos.shelfIndex);
          cellsToClear.set(`${pos.shelfIndex}-${pos.slotIndex}`, {
            shelfIndex: pos.shelfIndex,
            slotIndex: pos.slotIndex,
            toyId: startToy,
            direction: "horizontal"
          });
        }
      }
      col = endCol + 1;
    }
  }

  // 2) Combinações VERTICAIS na mesma coluna da grade 6x6
  for (let col = 0; col < BOARD_COLUMNS; col++) {
    let r = 0;
    while (r < BOARD_ROWS) {
      const startToy = getToyAtGrid(r, col);
      if (!startToy) {
        r++;
        continue;
      }
      let endRow = r;
      while (endRow + 1 < BOARD_ROWS && getToyAtGrid(endRow + 1, col) === startToy) {
        endRow++;
      }
      const runLen = endRow - r + 1;
      if (runLen >= 3) {
        maxSingleLineLength = Math.max(maxSingleLineLength, runLen);
        for (let row = r; row <= endRow; row++) {
          const pos = gridToShelfSlot(row, col);
          touchedShelves.add(pos.shelfIndex);
          cellsToClear.set(`${pos.shelfIndex}-${pos.slotIndex}`, {
            shelfIndex: pos.shelfIndex,
            slotIndex: pos.slotIndex,
            toyId: startToy,
            direction: "vertical"
          });
        }
      }
      r = endRow + 1;
    }
  }

  if (cellsToClear.size === 0) return;

  const totalClearedPieces = cellsToClear.size;
  // Ativa explosão estilo Candy Crush quando mais de 3 peças ficam juntas na combinação (> 3)
  const isExplosionCombo =
    config.level >= 2 &&
    (totalClearedPieces > 3 || maxSingleLineLength > 3);

  const triosFormed = Math.max(1, Math.floor(totalClearedPieces / 3));

  let firstToyId = null;
  let hasVertical = false;
  let hasHorizontal = false;
  const clearedCoords = [];

  cellsToClear.forEach((item) => {
    if (!firstToyId) firstToyId = item.toyId;
    if (item.direction === "vertical") hasVertical = true;
    if (item.direction === "horizontal") hasHorizontal = true;
    clearedCoords.push({ shelfIndex: item.shelfIndex, slotIndex: item.slotIndex });
    state.shelves[item.shelfIndex][item.slotIndex] = null;
  });

  state.triosCompleted += triosFormed;
  const timeBonus = Math.max(10, Math.floor(state.timeLeft * 1.5));
  const basePoints = (config.pointsPerTrio + timeBonus) * triosFormed;
  // Pontuação em dobro (2x) quando ocorre explosão (> 3 juntos) igual ao Candy Crush
  const multiplier = isExplosionCombo ? 2 : 1;
  const gained = basePoints * multiplier;
  state.score += gained;

  const toyObj = CHRISTMAS_TOYS.find((t) => t.id === firstToyId);
  const toyLabel = toyObj ? toyObj.name : "Natal";
  const orientLabel =
    hasHorizontal && hasVertical
      ? "Horizontal + Vertical"
      : hasVertical
      ? "Vertical"
      : "Horizontal";

  const reinforcedList = replenishBoardAfterMatch();
  const extraInfo = reinforcedList.length > 0 ? ` | Surgiu: ${reinforcedList.join(", ")}` : "";
  if (isExplosionCombo) {
    showToast(`💥 EXPLOSÃO 2X (${totalClearedPieces} juntos)! +${gained} pts${extraInfo}`);
    triggerCandyExplosion(clearedCoords, gained);
  } else {
    showToast(`✨ Trio (${orientLabel}) de ${toyLabel}! +${gained} pts!${extraInfo}`);
  }

  if (typeof ChristmasMusic !== "undefined") {
    ChristmasMusic.playChime();
  }

  touchedShelves.forEach((sIdx) => {
    const shelfDom = dom.shelvesContainer.querySelector(`[data-shelf="${sIdx}"]`);
    if (shelfDom) shelfDom.classList.add("match-flash");
  });

  cellsToClear.forEach((item) => {
    const slotDom = dom.shelvesContainer.querySelector(
      `.slot[data-shelf="${item.shelfIndex}"][data-slot="${item.slotIndex}"]`
    );
    if (slotDom) {
      slotDom.classList.add(isExplosionCombo ? "bomb-pop" : "match-pop");
    }
  });

  state.isBusy = true;
  updateHUD();
  savePlayerScore(state.score);

  setTimeout(() => {
    renderShelves();
    state.isBusy = false;

    if (state.triosCompleted >= config.triosTarget) {
      handleLevelComplete();
    }
  }, isExplosionCombo ? 560 : 440);
}


function replenishBoardAfterMatch() {
  // Conta quantos exemplares de cada personagem restaram após a combinação
  const countsByToy = new Map();
  state.shelves.forEach((shelf) => {
    shelf.forEach((toyId) => {
      if (toyId) {
        countsByToy.set(toyId, (countsByToy.get(toyId) || 0) + 1);
      }
    });
  });

  // Coleta todos os espaços vazios disponíveis na grade 6x6
  const emptySlots = [];
  state.shelves.forEach((shelf, shelfIndex) => {
    shelf.forEach((toyId, slotIndex) => {
      if (toyId === null) {
        emptySlots.push({ shelfIndex, slotIndex });
      }
    });
  });

  shuffleArray(emptySlots);

  const addedSummary = [];
  state.reinforcementKeys.clear();

  // Para qualquer personagem que tenha ficado com 1 ou 2 unidades (ou resto != 0),
  // gera a quantidade mínima necessária (1 ou 2) para fechar um trio completo de 3
  countsByToy.forEach((count, toyId) => {
    const remainder = count % 3;
    if (remainder === 0) return;

    const needed = 3 - remainder; // Se ficou 1, surgem 2; se ficaram 2, surge 1
    let spawned = 0;

    for (let i = 0; i < needed && emptySlots.length > MIN_EMPTY_SLOTS; i++) {
      const target = placeToyInSafeSlot(toyId, emptySlots);
      if (!target) break;
      spawned++;
    }

    if (spawned > 0) {
      const toyObj = CHRISTMAS_TOYS.find((t) => t.id === toyId);
      addedSummary.push(`+${spawned} ${toyObj ? toyObj.name : toyId}`);
    }
  });

  // Se após repor os personagens incompletos ainda restarem menos trios no tabuleiro do que faltam para fechar a fase,
  // adiciona trios extras nos espaços vazios para garantir progressão até o final da fase
  const config = LEVELS_CONFIG[state.currentLevelIndex];
  const remainingTriosNeeded = Math.max(0, config.triosTarget - state.triosCompleted);
  const currentTotalToys = state.shelves.flat().filter(Boolean).length;
  const currentPossibleTrios = Math.floor(currentTotalToys / 3);
  const maxPlayableTrios = Math.floor(
    (state.shelves.length * 3 - MIN_EMPTY_SLOTS) / 3
  );
  const targetBoardTrios = Math.min(remainingTriosNeeded, maxPlayableTrios);

  if (currentPossibleTrios < targetBoardTrios) {
    const extraTrios = targetBoardTrios - currentPossibleTrios;
    const pool = [...CHRISTMAS_TOYS];
    shuffleArray(pool);

    for (let t = 0; t < extraTrios; t++) {
      if (emptySlots.length < MIN_EMPTY_SLOTS + 3) break;
      let placedTrio = false;

      for (const toy of pool) {
        const placedSlots = [];
        for (let k = 0; k < 3; k++) {
          const target = placeToyInSafeSlot(toy.id, emptySlots);
          if (!target) break;
          placedSlots.push(target);
        }

        if (placedSlots.length === 3) {
          const toyObj = CHRISTMAS_TOYS.find((item) => item.id === toy.id);
          addedSummary.push(`+3 ${toyObj ? toyObj.name : toy.id}`);
          placedTrio = true;
          break;
        }

        placedSlots.forEach(({ shelfIndex, slotIndex }) => {
          state.shelves[shelfIndex][slotIndex] = null;
          emptySlots.push({ shelfIndex, slotIndex });
          state.reinforcementKeys.delete(`${shelfIndex}-${slotIndex}`);
        });
      }

      if (!placedTrio) {
        break;
      }
    }
  }

  return addedSummary;
}

function triggerCandyExplosion(coords, pointsGained) {
  const cabinet = document.querySelector(".wooden-cabinet");
  const layer = document.getElementById("explosionLayer");
  if (!cabinet || !layer) return;

  cabinet.classList.remove("cabinet-shake");
  void cabinet.offsetWidth;
  cabinet.classList.add("cabinet-shake");

  const cabinetRect = cabinet.getBoundingClientRect();
  const colors = ["#fde047", "#fb7185", "#4ade80", "#38bdf8", "#fb923c", "#e879f9"];
  let sumX = 0;
  let sumY = 0;
  let count = 0;

  coords.forEach(({ shelfIndex, slotIndex }) => {
    const slotEl = dom.shelvesContainer.querySelector(
      `.slot[data-shelf="${shelfIndex}"][data-slot="${slotIndex}"]`
    );
    if (!slotEl) return;
    const rect = slotEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2 - cabinetRect.left;
    const cy = rect.top + rect.height / 2 - cabinetRect.top;
    sumX += cx;
    sumY += cy;
    count++;

    const ring = document.createElement("div");
    ring.className = "shockwave-ring";
    ring.style.left = `${cx}px`;
    ring.style.top = `${cy}px`;
    layer.appendChild(ring);
    setTimeout(() => ring.remove(), 700);

    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.35 - 0.175);
      const dist = 36 + Math.random() * 44;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;

      const p = document.createElement("div");
      p.className = "explosion-particle";
      const color = colors[(i + shelfIndex + slotIndex) % colors.length];
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = color;
      p.style.color = color;
      p.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      p.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      layer.appendChild(p);
      setTimeout(() => p.remove(), 760);
    }
  });

  if (count > 0) {
    const avgX = sumX / count;
    const avgY = sumY / count;
    const badge = document.createElement("div");
    badge.className = "combo-2x-badge";
    badge.style.left = `${avgX}px`;
    badge.style.top = `${avgY}px`;
    badge.textContent = `💥 2X +${pointsGained.toLocaleString("pt-BR")}`;
    layer.appendChild(badge);
    setTimeout(() => badge.remove(), 980);
  }
}

function handleLevelComplete() {
  clearInterval(state.timerInterval);
  const config = LEVELS_CONFIG[state.currentLevelIndex];
  const isLastLevel = state.currentLevelIndex === LEVELS_CONFIG.length - 1;

  savePlayerScore(state.score);

  if (isLastLevel) {
    dom.levelModalIcon.textContent = "🏆";
    dom.levelModalTitle.textContent = "Oficina Completa!";
    dom.levelModalText.textContent = `Parabéns, ${state.playerName}! Você venceu todas as ${LEVELS_CONFIG.length} fases na estante 6×6 e salvou o Natal!`;
    dom.levelModalStats.textContent = `Pontuação Final: ${state.score.toLocaleString("pt-BR")} pts`;
    dom.btnNextAction.textContent = "Jogar Novamente (Fase 1)";
    dom.btnNextAction.onclick = () => {
      dom.levelModal.classList.remove("active");
      startNewGame();
    };
  } else {
    const nextLevelNum = config.level + 1;
    dom.levelModalIcon.textContent = "🎄";
    dom.levelModalTitle.textContent = `Fase ${config.level} Concluída!`;
    dom.levelModalText.textContent = `Excelente! A Fase ${nextLevelNum} traz ainda mais variedade e desafios na estante 6×6.`;
    dom.levelModalStats.textContent = `Pontuação Acumulada: ${state.score.toLocaleString("pt-BR")} pts`;
    dom.btnNextAction.textContent = `Ir para Fase ${nextLevelNum}`;
    dom.btnNextAction.onclick = () => {
      dom.levelModal.classList.remove("active");
      startLevel(state.currentLevelIndex + 1);
    };
  }

  dom.levelModal.classList.add("active");
}

function handleTimeUp() {
  savePlayerScore(state.score);
  dom.levelModalIcon.textContent = "⏰";
  dom.levelModalTitle.textContent = "Tempo Esgotado!";
  dom.levelModalText.textContent = "Os ajudantes do Noel precisam de mais velocidade!";
  dom.levelModalStats.textContent = `Pontuação: ${state.score.toLocaleString("pt-BR")} pts`;
  dom.btnNextAction.textContent = "Tentar Fase Novamente";
  dom.btnNextAction.onclick = () => {
    dom.levelModal.classList.remove("active");
    startLevel(state.currentLevelIndex);
  };
  dom.levelModal.classList.add("active");
}

dom.btnRestartLevel.addEventListener("click", () => {
  if (!state.playerName) return;
  startLevel(state.currentLevelIndex);
});

function updateHUD() {
  const config = LEVELS_CONFIG[state.currentLevelIndex];
  dom.scoreValue.textContent = state.score.toLocaleString("pt-BR");
  dom.triosCount.textContent = state.triosCompleted;
  dom.triosTotal.textContent = `/ ${config.triosTarget}`;
  dom.levelValue.textContent = config.level;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const mins = String(Math.floor(Math.max(0, state.timeLeft) / 60)).padStart(2, "0");
  const secs = String(Math.max(0, state.timeLeft) % 60).padStart(2, "0");
  dom.timerValue.textContent = `${mins}:${secs}`;
}

let toastTimeout = null;
function showToast(msg) {
  dom.toastMessage.textContent = msg;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    dom.toastMessage.textContent = "";
  }, 3000);
}

function initSnowfall() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 95 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: i % 3 === 0 ? Math.random() * 2.8 + 1.5 : Math.random() * 1.6 + 0.7,
    d: i % 3 === 0 ? Math.random() * 1.1 + 0.6 : Math.random() * 0.6 + 0.25,
    alpha: i % 3 === 0 ? 0.85 : 0.45
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    flakes.forEach((f) => {
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2, true);
      ctx.fill();
      f.y += f.d;
      f.x += Math.sin(f.y * 0.012) * 0.45;
      if (f.y > height) {
        f.y = -6;
        f.x = Math.random() * width;
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

window.addEventListener("DOMContentLoaded", () => {
  const btnMusic = document.getElementById("btnToggleMusic");
  if (btnMusic) {
    btnMusic.addEventListener("click", () => {
      if (typeof ChristmasMusic !== "undefined") {
        const playing = ChristmasMusic.toggle();
        showToast(playing ? "🎵 Música natalina ligada!" : "🔇 Música natalina pausada.");
      }
    });
  }
  if (typeof ChristmasMusic !== "undefined") {
    ChristmasMusic.updateButtonUI();
  }
  initSnowfall();
  renderRanking();
  dom.playerNameInput.focus();
});

function withTimeout(promise, milliseconds = 2500) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error("Tempo limite da conexão excedido")), milliseconds);
  });

  return Promise.race([Promise.resolve(promise), timeout]).finally(() => {
    clearTimeout(timeoutId);
  });
}
