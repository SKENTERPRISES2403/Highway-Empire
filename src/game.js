const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d", { alpha: false });

const ui = {
  captureStat: document.getElementById("captureStat"),
  tollStat: document.getElementById("tollStat"),
  coinStat: document.getElementById("coinStat"),
  stateStat: document.getElementById("stateStat"),
  vehicleName: document.getElementById("vehicleName"),
  vehicleTier: document.getElementById("vehicleTier"),
  vehicleSwatch: document.getElementById("vehicleSwatch"),
  pauseButton: document.getElementById("pauseButton"),
  garageButton: document.getElementById("garageButton"),
  restartButton: document.getElementById("restartButton"),
  startOverlay: document.getElementById("startOverlay"),
  garageOverlay: document.getElementById("garageOverlay"),
  pauseOverlay: document.getElementById("pauseOverlay"),
  gameOverOverlay: document.getElementById("gameOverOverlay"),
  playButton: document.getElementById("playButton"),
  startGarageButton: document.getElementById("startGarageButton"),
  closeGarageButton: document.getElementById("closeGarageButton"),
  garageGrid: document.getElementById("garageGrid"),
  garageCoins: document.getElementById("garageCoins"),
  resumeButton: document.getElementById("resumeButton"),
  pauseGarageButton: document.getElementById("pauseGarageButton"),
  tryAgainButton: document.getElementById("tryAgainButton"),
  resultGarageButton: document.getElementById("resultGarageButton"),
  resultCapture: document.getElementById("resultCapture"),
  resultHighway: document.getElementById("resultHighway"),
  resultCoins: document.getElementById("resultCoins"),
  stick: document.getElementById("stick"),
  stickKnob: document.getElementById("stickKnob"),
};

const WORLD = { width: 760, height: 900 };
const GRID = { cols: 94, rows: 112 };
const CELL_COUNT = GRID.cols * GRID.rows;
const PLAYER_OWNER = 1;
const SAVE_KEY = "highway-empire-demo-save-v1";

const OWNER_COLORS = {
  1: "#16c784",
  2: "#ff5c7a",
  3: "#f4b942",
  4: "#2f8cff",
};

const STATES_AND_UTS = [
  "Delhi",
  "Haryana",
  "Punjab",
  "Jammu & Kashmir",
  "Ladakh",
  "Himachal Pradesh",
  "Uttarakhand",
  "Rajasthan",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Gujarat",
  "Maharashtra",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Goa",
  "Andhra Pradesh",
  "Odisha",
  "West Bengal",
  "Bihar",
  "Jharkhand",
  "Chhattisgarh",
  "Assam",
  "Meghalaya",
  "Tripura",
  "Mizoram",
  "Manipur",
  "Nagaland",
  "Arunachal Pradesh",
  "Sikkim",
  "Puducherry",
  "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Andaman & Nicobar",
  "Lakshadweep",
];

const VEHICLES = [
  {
    id: "metro-mini",
    name: "Metro Mini",
    tier: "Common",
    color: "#16c784",
    price: 0,
    speed: 112,
    handling: 9.3,
    width: 16,
  },
  {
    id: "city-bolt",
    name: "City Bolt",
    tier: "Common",
    color: "#2f8cff",
    price: 180,
    speed: 122,
    handling: 8.7,
    width: 16,
  },
  {
    id: "range-guard",
    name: "Range Guard",
    tier: "Rare",
    color: "#f4b942",
    price: 520,
    speed: 116,
    handling: 8.1,
    width: 18,
  },
  {
    id: "toll-raptor",
    name: "Toll Raptor",
    tier: "Epic",
    color: "#ff5c7a",
    price: 1100,
    speed: 134,
    handling: 7.8,
    width: 17,
  },
  {
    id: "royal-convoy",
    name: "Royal Convoy",
    tier: "Legendary",
    color: "#a78bfa",
    price: 2200,
    speed: 127,
    handling: 9.8,
    width: 20,
  },
  {
    id: "heritage-phantom",
    name: "Heritage Phantom",
    tier: "Mythic",
    color: "#f8fafc",
    price: 4200,
    speed: 142,
    handling: 9.2,
    width: 19,
  },
];

const HIGHWAY_ROUTES = [
  {
    id: "NH44",
    name: "NH44",
    lane: 8,
    km: 4112,
    points: [
      [34.08, 74.79],
      [32.73, 74.87],
      [31.64, 74.87],
      [30.73, 76.78],
      [28.61, 77.21],
      [27.18, 78.01],
      [25.44, 78.57],
      [23.84, 78.74],
      [21.15, 79.09],
      [19.67, 78.53],
      [17.39, 78.49],
      [15.83, 78.03],
      [14.68, 77.60],
      [12.97, 77.59],
      [11.66, 78.16],
      [9.93, 78.12],
      [8.08, 77.54],
    ],
  },
  {
    id: "NH27",
    name: "NH27",
    lane: 6,
    km: 3507,
    points: [
      [21.64, 69.61],
      [22.30, 70.80],
      [23.02, 72.57],
      [24.58, 73.71],
      [25.21, 75.86],
      [25.45, 78.57],
      [26.45, 80.33],
      [26.85, 80.95],
      [26.76, 83.37],
      [26.12, 85.39],
      [26.73, 88.43],
      [26.14, 91.74],
      [24.83, 92.78],
    ],
  },
  {
    id: "NH48",
    name: "NH48",
    lane: 8,
    km: 2807,
    points: [
      [28.61, 77.21],
      [26.91, 75.79],
      [26.45, 74.64],
      [24.58, 73.71],
      [23.02, 72.57],
      [22.31, 73.18],
      [21.17, 72.83],
      [19.08, 72.88],
      [18.52, 73.86],
      [12.97, 77.59],
      [13.08, 80.27],
    ],
  },
  {
    id: "NH19",
    name: "NH19",
    lane: 6,
    km: 1435,
    points: [
      [28.61, 77.21],
      [27.18, 78.01],
      [26.45, 80.33],
      [25.44, 81.85],
      [25.32, 82.97],
      [23.80, 86.43],
      [22.57, 88.36],
    ],
  },
  {
    id: "NH16",
    name: "NH16",
    lane: 6,
    km: 1711,
    points: [
      [22.57, 88.36],
      [20.30, 85.82],
      [17.69, 83.22],
      [16.51, 80.64],
      [14.44, 79.99],
      [13.08, 80.27],
    ],
  },
  {
    id: "NH66",
    name: "NH66",
    lane: 4,
    km: 1640,
    points: [
      [19.08, 72.88],
      [15.49, 73.82],
      [12.91, 74.86],
      [10.85, 76.27],
      [9.93, 76.27],
      [8.52, 76.94],
      [8.08, 77.54],
    ],
  },
  {
    id: "NH52",
    name: "NH52",
    lane: 4,
    km: 2317,
    points: [
      [30.25, 75.84],
      [26.91, 75.79],
      [25.21, 75.86],
      [22.72, 75.86],
      [19.88, 75.34],
      [17.66, 75.91],
      [15.36, 75.12],
      [14.66, 74.30],
    ],
  },
  {
    id: "NH1",
    name: "NH1",
    lane: 2,
    km: 534,
    points: [
      [34.17, 74.05],
      [34.08, 74.79],
      [34.56, 76.13],
      [34.15, 77.58],
    ],
  },
  {
    id: "NH53",
    name: "NH53",
    lane: 4,
    km: 1795,
    points: [
      [21.17, 72.83],
      [20.90, 74.78],
      [21.15, 79.09],
      [21.25, 81.63],
      [21.47, 83.98],
      [20.30, 86.61],
    ],
  },
  {
    id: "NH65",
    name: "NH65",
    lane: 4,
    km: 841,
    points: [
      [18.52, 73.86],
      [17.66, 75.91],
      [17.39, 78.49],
      [16.51, 80.64],
      [16.18, 81.13],
    ],
  },
  {
    id: "NE2",
    name: "NH2",
    lane: 2,
    km: 1214,
    points: [
      [27.47, 95.00],
      [26.16, 94.56],
      [25.67, 94.11],
      [24.82, 93.94],
      [23.73, 92.72],
      [22.31, 92.83],
    ],
  },
];

let mapData = null;
let mapRings = [];
let highways = [];
let routeSegments = [];
let landMask = new Uint8Array(CELL_COUNT);
let owners = new Uint8Array(CELL_COUNT);
let actors = [];
let player = null;
let bursts = [];
let lastTime = 0;
let screen = { width: 0, height: 0, dpr: 1 };
let view = { x: 0, y: 0, scale: 1 };
let mode = "loading";
let capturePercent = 0;
let playerCells = 0;
let landCells = 0;
let claimedHighwayKm = 0;
let tollPerMinute = 0;
let tollCarry = 0;
let runCoins = 0;
let runHighwayKm = 0;
let garageReturnMode = "start";

const keys = new Set();
const input = {
  active: false,
  x: 1,
  y: 0,
};

const save = loadSave();

function loadSave() {
  const fallback = { coins: 0, selected: "metro-mini", unlocked: ["metro-mini"] };
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!parsed || !Array.isArray(parsed.unlocked)) return fallback;
    return {
      coins: Number.isFinite(parsed.coins) ? parsed.coins : 0,
      selected: parsed.selected || "metro-mini",
      unlocked: parsed.unlocked.includes("metro-mini") ? parsed.unlocked : ["metro-mini", ...parsed.unlocked],
    };
  } catch {
    return fallback;
  }
}

function persistSave() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

function selectedVehicle() {
  return VEHICLES.find((vehicle) => vehicle.id === save.selected) || VEHICLES[0];
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function normalizeAngle(angle) {
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
}

function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function pointSegmentDistance(point, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dx === 0 && dy === 0) return distance(point, a);
  const t = clamp(((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy), 0, 1);
  const x = a.x + dx * t;
  const y = a.y + dy * t;
  return Math.hypot(point.x - x, point.y - y);
}

function pointInPolygon(point, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const pi = polygon[i];
    const pj = polygon[j];
    const crosses = pi.y > point.y !== pj.y > point.y;
    if (crosses) {
      const x = ((pj.x - pi.x) * (point.y - pi.y)) / (pj.y - pi.y + Number.EPSILON) + pi.x;
      if (point.x < x) inside = !inside;
    }
  }
  return inside;
}

function isInLand(point) {
  for (const ring of mapRings) {
    if (pointInPolygon(point, ring)) return true;
  }
  return false;
}

function project(lon, lat) {
  const [minLon, minLat, maxLon, maxLat] = mapData.bbox;
  const x = ((lon - minLon) / (maxLon - minLon)) * WORLD.width;
  const y = ((maxLat - lat) / (maxLat - minLat)) * WORLD.height;
  return { x, y };
}

function projectLatLon(lat, lon) {
  return project(lon, lat);
}

function gridIndex(col, row) {
  if (col < 0 || row < 0 || col >= GRID.cols || row >= GRID.rows) return -1;
  return row * GRID.cols + col;
}

function cellFromWorld(x, y) {
  const col = Math.floor((x / WORLD.width) * GRID.cols);
  const row = Math.floor((y / WORLD.height) * GRID.rows);
  return { col, row, index: gridIndex(col, row) };
}

function cellCenter(index) {
  const col = index % GRID.cols;
  const row = Math.floor(index / GRID.cols);
  return {
    x: ((col + 0.5) / GRID.cols) * WORLD.width,
    y: ((row + 0.5) / GRID.rows) * WORLD.height,
  };
}

function ownerAt(x, y) {
  const cell = cellFromWorld(x, y);
  if (cell.index < 0 || !landMask[cell.index]) return 0;
  return owners[cell.index];
}

function setCircleTerritory(owner, center, radius) {
  const minCol = Math.floor(((center.x - radius) / WORLD.width) * GRID.cols);
  const maxCol = Math.ceil(((center.x + radius) / WORLD.width) * GRID.cols);
  const minRow = Math.floor(((center.y - radius) / WORLD.height) * GRID.rows);
  const maxRow = Math.ceil(((center.y + radius) / WORLD.height) * GRID.rows);
  let changed = 0;

  for (let row = minRow; row <= maxRow; row += 1) {
    for (let col = minCol; col <= maxCol; col += 1) {
      const index = gridIndex(col, row);
      if (index < 0 || !landMask[index]) continue;
      const centerPoint = cellCenter(index);
      if (Math.hypot(centerPoint.x - center.x, centerPoint.y - center.y) <= radius && owners[index] !== owner) {
        owners[index] = owner;
        changed += 1;
      }
    }
  }

  return changed;
}

function initializeLandMask() {
  landCells = 0;
  for (let index = 0; index < CELL_COUNT; index += 1) {
    const center = cellCenter(index);
    if (isInLand(center)) {
      landMask[index] = 1;
      landCells += 1;
    } else {
      landMask[index] = 0;
    }
  }
}

function prepareHighways() {
  highways = HIGHWAY_ROUTES.map((route) => {
    const points = route.points.map(([lat, lon]) => projectLatLon(lat, lon)).filter((point) => isInLand(point));
    return { ...route, points };
  });

  routeSegments = [];
  highways.forEach((route) => {
    let rawLength = 0;
    const lengths = [];

    for (let i = 1; i < route.points.length; i += 1) {
      const len = distance(route.points[i - 1], route.points[i]);
      lengths.push(len);
      rawLength += len;
    }

    for (let i = 1; i < route.points.length; i += 1) {
      const a = route.points[i - 1];
      const b = route.points[i];
      routeSegments.push({
        route: route.id,
        name: route.name,
        lane: route.lane,
        a,
        b,
        mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        km: rawLength > 0 ? (route.km * lengths[i - 1]) / rawLength : 0,
        owner: 0,
      });
    }
  });
}

function makeActor(options) {
  return {
    owner: options.owner,
    name: options.name,
    color: options.color,
    x: options.x,
    y: options.y,
    prevX: options.x,
    prevY: options.y,
    angle: options.angle ?? 0,
    targetAngle: options.angle ?? 0,
    speed: options.speed,
    handling: options.handling,
    width: options.width,
    ai: options.ai ?? false,
    aiTimer: 0,
    aiBias: options.aiBias ?? 0,
    trailActive: false,
    trail: [],
    trailTime: 0,
    alive: true,
  };
}

function resetGame() {
  owners = new Uint8Array(CELL_COUNT);
  bursts = [];
  runCoins = 0;
  runHighwayKm = 0;
  tollCarry = 0;
  claimedHighwayKm = 0;
  tollPerMinute = 0;

  const vehicle = selectedVehicle();
  const start = projectLatLon(28.61, 77.21);
  const enemyStarts = [
    { owner: 2, name: "Redline", color: OWNER_COLORS[2], point: projectLatLon(19.08, 72.88), angle: -0.2 },
    { owner: 3, name: "Goldline", color: OWNER_COLORS[3], point: projectLatLon(22.57, 88.36), angle: 2.4 },
    { owner: 4, name: "Blueline", color: OWNER_COLORS[4], point: projectLatLon(12.97, 77.59), angle: -1.3 },
  ];

  setCircleTerritory(PLAYER_OWNER, start, 42);
  enemyStarts.forEach((enemy) => setCircleTerritory(enemy.owner, enemy.point, 38));

  player = makeActor({
    owner: PLAYER_OWNER,
    name: vehicle.name,
    color: vehicle.color,
    x: start.x,
    y: start.y,
    angle: 0,
    speed: vehicle.speed,
    handling: vehicle.handling,
    width: vehicle.width,
  });

  actors = [
    player,
    ...enemyStarts.map((enemy, index) =>
      makeActor({
        owner: enemy.owner,
        name: enemy.name,
        color: enemy.color,
        x: enemy.point.x,
        y: enemy.point.y,
        angle: enemy.angle,
        speed: 91 + index * 8,
        handling: 6.7 + index * 0.45,
        width: 16,
        ai: true,
        aiBias: index,
      }),
    ),
  ];

  updateHighwayOwnership(true);
  updateScore();
  syncVehicleUi();
  setMode("playing");
}

function updateScore() {
  playerCells = 0;
  for (let index = 0; index < CELL_COUNT; index += 1) {
    if (landMask[index] && owners[index] === PLAYER_OWNER) playerCells += 1;
  }
  capturePercent = landCells ? (playerCells / landCells) * 100 : 0;
}

function updateHighwayOwnership(initial = false) {
  let playerKm = 0;
  let newlyClaimedKm = 0;

  routeSegments.forEach((segment) => {
    const owner = ownerAt(segment.mid.x, segment.mid.y);
    if (owner === PLAYER_OWNER) {
      playerKm += segment.km;
      if (segment.owner !== PLAYER_OWNER && !initial) newlyClaimedKm += segment.km;
    }
    segment.owner = owner;
  });

  claimedHighwayKm = playerKm;
  if (newlyClaimedKm > 0) {
    runHighwayKm += newlyClaimedKm;
    const reward = Math.round(newlyClaimedKm * 0.12);
    addCoins(Math.max(4, reward));
    addBurst(player.x, player.y - 22, `+${Math.round(newlyClaimedKm)} km`, "#f4b942");
  }

  tollPerMinute = Math.max(0, Math.round(claimedHighwayKm * 0.035 + capturePercent * 1.2));
}

function addCoins(amount) {
  const safeAmount = Math.max(0, Math.round(amount));
  save.coins += safeAmount;
  runCoins += safeAmount;
  persistSave();
}

function addBurst(x, y, text, color) {
  bursts.push({ x, y, text, color, ttl: 1.1, life: 1.1 });
}

function setMode(nextMode) {
  mode = nextMode;
  ui.startOverlay.classList.toggle("active", nextMode === "start");
  ui.pauseOverlay.classList.toggle("active", nextMode === "paused");
  ui.gameOverOverlay.classList.toggle("active", nextMode === "gameover");
  if (nextMode !== "garage") ui.garageOverlay.classList.remove("active");
}

function showGarage() {
  garageReturnMode = mode;
  setMode("garage");
  renderGarage();
  ui.garageOverlay.classList.add("active");
}

function hideGarage() {
  setMode(garageReturnMode || "start");
}

function syncVehicleUi() {
  const vehicle = selectedVehicle();
  ui.vehicleName.textContent = vehicle.name;
  ui.vehicleTier.textContent = vehicle.tier;
  ui.vehicleSwatch.style.background = vehicle.color;
}

function renderGarage() {
  ui.garageCoins.textContent = `${save.coins} coins`;
  ui.garageGrid.innerHTML = "";

  VEHICLES.forEach((vehicle) => {
    const unlocked = save.unlocked.includes(vehicle.id);
    const selected = save.selected === vehicle.id;
    const card = document.createElement("article");
    card.className = `garage-card${selected ? " selected" : ""}`;
    card.style.setProperty("--car-color", vehicle.color);
    card.innerHTML = `
      <div class="car-preview" aria-hidden="true"></div>
      <div>
        <h3>${vehicle.name}</h3>
        <p>${vehicle.tier} - ${Math.round(vehicle.speed)} speed - ${vehicle.handling.toFixed(1)} turn</p>
      </div>
    `;

    const button = document.createElement("button");
    button.className = unlocked ? "text-button" : "primary-button";
    button.type = "button";
    button.textContent = selected ? "Selected" : unlocked ? "Select" : `${vehicle.price} coins`;
    button.disabled = selected || (!unlocked && save.coins < vehicle.price);
    button.addEventListener("click", () => {
      if (!unlocked) {
        if (save.coins < vehicle.price) return;
        save.coins -= vehicle.price;
        save.unlocked.push(vehicle.id);
      }
      save.selected = vehicle.id;
      persistSave();
      syncVehicleUi();
      renderGarage();
      if (player) {
        const fresh = selectedVehicle();
        player.color = fresh.color;
        player.speed = fresh.speed;
        player.handling = fresh.handling;
        player.width = fresh.width;
        player.name = fresh.name;
      }
    });
    card.appendChild(button);
    ui.garageGrid.appendChild(card);
  });
}

function updateUi() {
  ui.captureStat.textContent = `${capturePercent.toFixed(1)}%`;
  ui.tollStat.textContent = `${tollPerMinute}/min`;
  ui.coinStat.textContent = String(save.coins);
  const targetIndex = clamp(Math.floor((capturePercent / 100) * STATES_AND_UTS.length), 0, STATES_AND_UTS.length - 1);
  ui.stateStat.textContent = STATES_AND_UTS[targetIndex];
}

function updateKeyboardInput() {
  let x = 0;
  let y = 0;
  if (keys.has("ArrowLeft") || keys.has("a")) x -= 1;
  if (keys.has("ArrowRight") || keys.has("d")) x += 1;
  if (keys.has("ArrowUp") || keys.has("w")) y -= 1;
  if (keys.has("ArrowDown") || keys.has("s")) y += 1;

  if (x !== 0 || y !== 0) {
    const len = Math.hypot(x, y);
    input.x = x / len;
    input.y = y / len;
    input.active = true;
  } else if (!joystickActive && !dpadActive) {
    input.active = false;
  }
}

function steerActor(actor, dt) {
  if (actor.ai) {
    actor.aiTimer -= dt;
    if (actor.aiTimer <= 0) {
      const homePull = ownerAt(actor.x, actor.y) === actor.owner ? 0.42 : 0.72;
      actor.targetAngle += (Math.random() - 0.5) * Math.PI * (1.4 + homePull);
      actor.aiTimer = 0.42 + Math.random() * 1.05;
    }
    if (!isInLand({ x: actor.x + Math.cos(actor.targetAngle) * 22, y: actor.y + Math.sin(actor.targetAngle) * 22 })) {
      actor.targetAngle += Math.PI * (0.75 + Math.random() * 0.5);
      actor.aiTimer = 0.2;
    }
  } else if (input.active) {
    actor.targetAngle = Math.atan2(input.y, input.x);
  }

  const delta = normalizeAngle(actor.targetAngle - actor.angle);
  actor.angle += clamp(delta, -actor.handling * dt, actor.handling * dt);
}

function updateActor(actor, dt) {
  if (!actor.alive) return;
  steerActor(actor, dt);

  actor.prevX = actor.x;
  actor.prevY = actor.y;
  const next = {
    x: actor.x + Math.cos(actor.angle) * actor.speed * dt,
    y: actor.y + Math.sin(actor.angle) * actor.speed * dt,
  };

  if (!isInLand(next)) {
    actor.targetAngle += Math.PI * (0.6 + Math.random() * 0.55);
    actor.angle = actor.targetAngle;
    next.x = actor.x + Math.cos(actor.angle) * actor.speed * dt * 0.45;
    next.y = actor.y + Math.sin(actor.angle) * actor.speed * dt * 0.45;
  }

  if (isInLand(next)) {
    actor.x = next.x;
    actor.y = next.y;
  }

  const home = ownerAt(actor.x, actor.y) === actor.owner;
  if (!actor.trailActive && !home) {
    actor.trailActive = true;
    actor.trailTime = 0;
    actor.trail = [
      { x: actor.prevX, y: actor.prevY },
      { x: actor.x, y: actor.y },
    ];
  } else if (actor.trailActive) {
    actor.trailTime += dt;
    const last = actor.trail[actor.trail.length - 1];
    if (Math.hypot(actor.x - last.x, actor.y - last.y) > 5) {
      actor.trail.push({ x: actor.x, y: actor.y });
      if (actor.trail.length > 220) actor.trail.shift();
    }
    if (home && actor.trail.length > 6 && actor.trailTime > 0.22) {
      captureTrail(actor);
    }
  }
}

function captureTrail(actor) {
  const polygon = actor.trail.slice();
  if (polygon.length < 4) {
    actor.trailActive = false;
    actor.trail = [];
    return;
  }

  let changed = 0;
  for (let index = 0; index < CELL_COUNT; index += 1) {
    if (!landMask[index] || owners[index] === actor.owner) continue;
    const center = cellCenter(index);
    if (pointInPolygon(center, polygon) || isNearPolyline(center, polygon, 7.4)) {
      owners[index] = actor.owner;
      changed += 1;
    }
  }

  changed += setCircleTerritory(actor.owner, { x: actor.x, y: actor.y }, actor.owner === PLAYER_OWNER ? 16 : 13);

  actor.trailActive = false;
  actor.trail = [];
  actor.trailTime = 0;

  if (changed > 0) {
    updateScore();
    updateHighwayOwnership(false);
    if (actor.owner === PLAYER_OWNER) {
      const reward = Math.max(5, Math.round(changed * 0.22));
      addCoins(reward);
      addBurst(actor.x, actor.y - 20, `+${reward}`, actor.color);
    }
  }
}

function isNearPolyline(point, polyline, threshold) {
  for (let i = 1; i < polyline.length; i += 1) {
    if (pointSegmentDistance(point, polyline[i - 1], polyline[i]) <= threshold) return true;
  }
  return false;
}

function checkTrailCollisions() {
  if (!player || mode !== "playing") return;

  if (player.trailActive && player.trail.length > 12) {
    for (let i = 2; i < player.trail.length - 8; i += 1) {
      if (pointSegmentDistance(player, player.trail[i - 1], player.trail[i]) < player.width * 0.48) {
        finishRun();
        return;
      }
    }
  }

  for (const actor of actors) {
    if (actor === player || !actor.alive) continue;

    if (player.trailActive && player.trail.length > 3) {
      for (let i = 1; i < player.trail.length - 2; i += 1) {
        if (pointSegmentDistance(actor, player.trail[i - 1], player.trail[i]) < actor.width * 0.62) {
          finishRun();
          return;
        }
      }
    }

    if (actor.trailActive && actor.trail.length > 3) {
      for (let i = 1; i < actor.trail.length; i += 1) {
        if (pointSegmentDistance(player, actor.trail[i - 1], actor.trail[i]) < player.width * 0.62) {
          eliminateEnemy(actor);
          break;
        }
      }
    }
  }
}

function eliminateEnemy(enemy) {
  enemy.trailActive = false;
  enemy.trail = [];
  enemy.alive = false;
  addCoins(35);
  addBurst(enemy.x, enemy.y - 24, "+35", "#eef4f8");

  setTimeout(() => {
    const owned = randomOwnedPoint(enemy.owner) || { x: enemy.x, y: enemy.y };
    enemy.x = owned.x;
    enemy.y = owned.y;
    enemy.prevX = owned.x;
    enemy.prevY = owned.y;
    enemy.angle = Math.random() * Math.PI * 2;
    enemy.targetAngle = enemy.angle;
    enemy.alive = true;
  }, 950);
}

function randomOwnedPoint(owner) {
  for (let attempt = 0; attempt < 200; attempt += 1) {
    const index = Math.floor(Math.random() * CELL_COUNT);
    if (landMask[index] && owners[index] === owner) return cellCenter(index);
  }
  return null;
}

function finishRun() {
  updateScore();
  updateHighwayOwnership(true);
  ui.resultCapture.textContent = `${capturePercent.toFixed(1)}%`;
  ui.resultHighway.textContent = `${Math.round(claimedHighwayKm)} km`;
  ui.resultCoins.textContent = String(runCoins);
  setMode("gameover");
}

function updateBursts(dt) {
  bursts = bursts.filter((burst) => {
    burst.ttl -= dt;
    burst.y -= dt * 24;
    return burst.ttl > 0;
  });
}

function updatePassiveToll(dt) {
  if (tollPerMinute <= 0) return;
  tollCarry += (tollPerMinute * dt) / 60;
  if (tollCarry >= 1) {
    const coins = Math.floor(tollCarry);
    tollCarry -= coins;
    addCoins(coins);
  }
}

function update(dt) {
  updateKeyboardInput();
  if (mode === "playing") {
    actors.forEach((actor) => updateActor(actor, dt));
    checkTrailCollisions();
    updatePassiveToll(dt);
    updateScore();
    updateHighwayOwnership(true);
  }
  updateBursts(dt);
  updateUi();
}

function worldToScreen(point) {
  return {
    x: view.x + point.x * view.scale,
    y: view.y + point.y * view.scale,
  };
}

function resize() {
  screen.width = window.innerWidth;
  screen.height = window.innerHeight;
  screen.dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(screen.width * screen.dpr);
  canvas.height = Math.round(screen.height * screen.dpr);
  canvas.style.width = `${screen.width}px`;
  canvas.style.height = `${screen.height}px`;
  ctx.setTransform(screen.dpr, 0, 0, screen.dpr, 0, 0);

  const sidePad = screen.width < 720 ? 12 : 26;
  const topPad = screen.width < 720 ? 70 : 78;
  const bottomPad = screen.width < 720 ? 154 : 82;
  const availableWidth = screen.width - sidePad * 2;
  const availableHeight = screen.height - topPad - bottomPad;
  view.scale = Math.min(availableWidth / WORLD.width, availableHeight / WORLD.height);
  view.x = (screen.width - WORLD.width * view.scale) / 2;
  view.y = topPad + Math.max(0, (availableHeight - WORLD.height * view.scale) / 2);
}

function drawMapPath() {
  ctx.beginPath();
  mapRings.forEach((ring) => {
    ring.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
  });
}

function drawTerritory() {
  const cellW = WORLD.width / GRID.cols;
  const cellH = WORLD.height / GRID.rows;
  ctx.save();
  drawMapPath();
  ctx.clip();

  for (let index = 0; index < CELL_COUNT; index += 1) {
    const owner = owners[index];
    if (!owner || !landMask[index]) continue;
    const col = index % GRID.cols;
    const row = Math.floor(index / GRID.cols);
    ctx.fillStyle = hexToRgba(OWNER_COLORS[owner], owner === PLAYER_OWNER ? 0.34 : 0.28);
    ctx.fillRect(col * cellW - 0.4, row * cellH - 0.4, cellW + 0.8, cellH + 0.8);
  }

  ctx.restore();
}

function drawHighways() {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  routeSegments.forEach((segment) => {
    const width = 2.3 + segment.lane * 1.25;
    ctx.strokeStyle = "rgba(3, 7, 10, 0.54)";
    ctx.lineWidth = width + 3.4;
    line(segment.a, segment.b);

    const color = segment.owner ? OWNER_COLORS[segment.owner] : "#343b43";
    ctx.strokeStyle = segment.owner ? hexToRgba(color, segment.owner === PLAYER_OWNER ? 0.96 : 0.78) : "rgba(85, 95, 103, 0.88)";
    ctx.lineWidth = width;
    line(segment.a, segment.b);

    ctx.strokeStyle = segment.owner === PLAYER_OWNER ? "rgba(255,255,255,0.42)" : "rgba(235,240,244,0.18)";
    ctx.lineWidth = 1.1;
    line(segment.a, segment.b);
  });

  ctx.font = "700 10px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  highways.forEach((route, index) => {
    if (index % 2 !== 0 || route.points.length < 2) return;
    const point = route.points[Math.floor(route.points.length / 2)];
    ctx.fillStyle = "rgba(6, 12, 17, 0.72)";
    roundRect(point.x - 15, point.y - 8, 30, 16, 5);
    ctx.fill();
    ctx.fillStyle = "rgba(238,244,248,0.82)";
    ctx.fillText(route.name, point.x, point.y + 0.5);
  });
  ctx.restore();
}

function line(a, b) {
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function drawTrails() {
  actors.forEach((actor) => {
    if (!actor.trailActive || actor.trail.length < 2) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(5, 10, 15, 0.56)";
    ctx.lineWidth = actor.width + 5;
    drawPolyline(actor.trail);
    ctx.strokeStyle = actor.color;
    ctx.lineWidth = actor.width;
    drawPolyline(actor.trail);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1.3;
    drawPolyline(actor.trail);
    ctx.restore();
  });
}

function drawPolyline(points) {
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
}

function drawActors() {
  actors.forEach((actor) => {
    if (!actor.alive) return;
    drawCar(actor);
  });
}

function drawCar(actor) {
  ctx.save();
  ctx.translate(actor.x, actor.y);
  ctx.rotate(actor.angle);
  const length = actor === player ? 24 : 21;
  const width = actor === player ? 15 : 13;
  ctx.fillStyle = "rgba(0,0,0,0.26)";
  roundRect(-length / 2 + 1.5, -width / 2 + 2.5, length, width, 5);
  ctx.fill();

  ctx.fillStyle = actor.color;
  ctx.strokeStyle = "rgba(255,255,255,0.78)";
  ctx.lineWidth = 1.6;
  roundRect(-length / 2, -width / 2, length, width, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  roundRect(1, -width / 2 + 2.5, length * 0.32, width - 5, 3);
  ctx.fill();

  ctx.fillStyle = "#fff3a3";
  ctx.fillRect(length / 2 - 2.5, -width / 2 + 2.4, 2.8, 3.2);
  ctx.fillRect(length / 2 - 2.5, width / 2 - 5.6, 2.8, 3.2);
  ctx.restore();
}

function drawBursts() {
  ctx.save();
  ctx.font = "800 16px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  bursts.forEach((burst) => {
    const alpha = clamp(burst.ttl / burst.life, 0, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(3, 7, 10, 0.7)";
    ctx.fillText(burst.text, burst.x + 1.4, burst.y + 1.6);
    ctx.fillStyle = burst.color;
    ctx.fillText(burst.text, burst.x, burst.y);
  });
  ctx.restore();
}

function draw() {
  ctx.clearRect(0, 0, screen.width, screen.height);
  const gradient = ctx.createLinearGradient(0, 0, screen.width, screen.height);
  gradient.addColorStop(0, "#0e171f");
  gradient.addColorStop(0.48, "#14202a");
  gradient.addColorStop(1, "#101820");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, screen.width, screen.height);

  ctx.save();
  ctx.translate(view.x, view.y);
  ctx.scale(view.scale, view.scale);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.42)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 12;
  drawMapPath();
  ctx.fillStyle = "#213028";
  ctx.fill();
  ctx.restore();

  drawMapPath();
  ctx.fillStyle = "#1c2a25";
  ctx.fill();
  ctx.lineWidth = 2.1;
  ctx.strokeStyle = "rgba(238,244,248,0.36)";
  ctx.stroke();

  drawTerritory();
  drawHighways();
  drawTrails();
  drawActors();
  drawBursts();

  ctx.restore();
  drawMiniProgress();
}

function drawMiniProgress() {
  const x = screen.width - Math.min(260, screen.width * 0.42) - 12;
  const y = screen.height - 14;
  const width = Math.min(260, screen.width * 0.42);
  const height = 5;
  ctx.fillStyle = "rgba(255,255,255,0.16)";
  roundRect(x, y, width, height, 3);
  ctx.fill();
  ctx.fillStyle = "#16c784";
  roundRect(x, y, width * clamp(capturePercent / 100, 0, 1), height, 3);
  ctx.fill();
}

function hexToRgba(hex, alpha) {
  const normalized = hex.replace("#", "");
  const bigint = Number.parseInt(normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function roundRect(x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function frame(time) {
  if (!lastTime) lastTime = time;
  const dt = Math.min(0.033, (time - lastTime) / 1000);
  lastTime = time;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}

async function boot() {
  mapData = window.INDIA_SIMPLIFIED;
  if (!mapData) throw new Error("India map data is missing.");
  mapRings = mapData.rings.map((ring) => ring.map(([lon, lat]) => project(lon, lat)));
  initializeLandMask();
  prepareHighways();
  resize();
  syncVehicleUi();
  resetGame();
  setMode("start");
  updateUi();
  requestAnimationFrame(frame);
}

window.addEventListener("resize", resize);
window.addEventListener("keydown", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  keys.add(key);
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) event.preventDefault();
  if (event.key === "Escape" && mode === "playing") setMode("paused");
});
window.addEventListener("keyup", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  keys.delete(key);
});

ui.playButton.addEventListener("click", () => {
  resetGame();
});
ui.restartButton.addEventListener("click", resetGame);
ui.tryAgainButton.addEventListener("click", resetGame);
ui.pauseButton.addEventListener("click", () => {
  if (mode === "playing") setMode("paused");
});
ui.resumeButton.addEventListener("click", () => setMode("playing"));
ui.garageButton.addEventListener("click", showGarage);
ui.startGarageButton.addEventListener("click", showGarage);
ui.pauseGarageButton.addEventListener("click", showGarage);
ui.resultGarageButton.addEventListener("click", showGarage);
ui.closeGarageButton.addEventListener("click", hideGarage);

let joystickActive = false;
let dpadActive = false;

function setJoystickVector(event) {
  const rect = ui.stick.getBoundingClientRect();
  const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  let dx = event.clientX - center.x;
  let dy = event.clientY - center.y;
  const max = rect.width * 0.34;
  const len = Math.hypot(dx, dy);
  if (len > max) {
    dx = (dx / len) * max;
    dy = (dy / len) * max;
  }
  ui.stickKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
  if (len > 5) {
    const safeLen = Math.max(1, Math.hypot(dx, dy));
    input.x = dx / safeLen;
    input.y = dy / safeLen;
    input.active = true;
  }
}

ui.stick.addEventListener("pointerdown", (event) => {
  joystickActive = true;
  ui.stick.setPointerCapture(event.pointerId);
  setJoystickVector(event);
});
ui.stick.addEventListener("pointermove", (event) => {
  if (joystickActive) setJoystickVector(event);
});
ui.stick.addEventListener("pointerup", () => {
  joystickActive = false;
  ui.stickKnob.style.transform = "translate(-50%, -50%)";
  input.active = false;
});
ui.stick.addEventListener("pointercancel", () => {
  joystickActive = false;
  ui.stickKnob.style.transform = "translate(-50%, -50%)";
  input.active = false;
});

document.querySelectorAll(".dpad button").forEach((button) => {
  const dir = button.dataset.dir;
  const vector = {
    up: [0, -1],
    down: [0, 1],
    left: [-1, 0],
    right: [1, 0],
  }[dir];

  button.addEventListener("pointerdown", (event) => {
    dpadActive = true;
    button.setPointerCapture(event.pointerId);
    input.x = vector[0];
    input.y = vector[1];
    input.active = true;
  });

  const release = () => {
    dpadActive = false;
    input.active = false;
  };
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
});

boot().catch((error) => {
  console.error(error);
  ctx.fillStyle = "#101820";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#eef4f8";
  ctx.font = "700 18px system-ui, sans-serif";
  ctx.fillText("Map failed to load", 24, 42);
});
