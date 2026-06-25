const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const app = $("#contentFrame") || $("#app");

const state = {
  query: "",
  unitFilter: "all",
  armyFilter: "all",
  printArmy: "all",
  officialFilter: "all",
  builderCategory: "all",
  builderSearch: "",
  builderExportText: "",
  builderMessage: null,
  builderRoster: null,
  builderRosters: null,
  commandPaletteOpen: false,
  commandPaletteQuery: "",
  commandPaletteIndex: 0,
  commandPaletteResults: [],
  trackerMessage: null,
  trackerStore: null,
  unfinishedOnly: false,
  officialMessage: null,
  scenarioSeed: "",
  scenarioLockScenario: false,
  activeScenarioId: "",
  scenarioMessage: null,
  mapSeed: "",
  mapScenarioId: "claim-no-mans-land",
  mapArchetype: "no-mans-land",
  mapDensity: "standard",
  mapShowGrid: true,
  mapShowLabels: true,
  mapShowDeployment: true,
  mapShowMarkers: true,
  mapPrintSafe: false,
  mapTerrainSalt: "",
  mapMarkerSalt: "",
  selectedMapPieceId: "",
  generatedMap: null,
  mapLockedTiles: {},
  mapMessage: null
};

const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

const printStages = ["Support", "Print", "Wash", "Cure", "Prime", "Paint", "Base"];
const OFFICIAL_DATA_KEY = "trenchOfficialData";
const BUILDER_ROSTER_KEY = "trenchWarbandBuilderRoster";
const BUILDER_ROSTERS_KEY = "trenchWarbandBuilderRosters";
const TRACKER_KEY = "trenchWarbandGameTracker";
const BUILDER_FACTIONS = [
  { id: "heretic-legions", name: "Heretic Legions" },
  { id: "trench-pilgrims", name: "Trench Pilgrims" },
  { id: "new-antioch", name: "New Antioch Proxy" },
  { id: "prussian-stosstruppen", name: "Prussian Stosstruppen" }
];
const BUILDER_CATEGORIES = ["leader", "troop", "elite", "heavy", "support", "monster"];
const BATTLEKIT_TYPES = [
  { id: "weapons", label: "Weapons", itemType: "weapon" },
  { id: "equipment", label: "Equipment", itemType: "equipment" },
  { id: "upgrades", label: "Upgrades", itemType: "upgrade" }
];
const TRACKER_CONDITIONS = ["pinned", "stunned", "bleeding", "burning", "hidden", "custom"];

function badge(text, tone = "") {
  return `<span class="badge ${tone}">${text}</span>`;
}

function armyPrefix(id) {
  return {
    "heretic-legions": "HL",
    "trench-pilgrims": "TP",
    "new-antioch-proxy": "NA"
  }[id] || "TC";
}

function placeholder() {
  return `<div class="placeholder warning-stripe contamination-warning">
    <b>OFFICIAL DATA REQUIRED</b>
    <span>${RULE_PLACEHOLDER}</span>
    <small>Nepoužívaj domyslené staty. Over aktuálny rulebook / warband list.</small>
  </div>`;
}

function modelCount(army) {
  return army.units.reduce((sum, unit) => sum + unit.count, 0);
}

function allRows() {
  return armies.flatMap(army => army.units.flatMap(unit => Array.from({ length: unit.count }, (_, index) => ({
    id: `${unit.id}-${index + 1}`,
    armyId: army.id,
    army: army.name,
    unit: unit.name,
    number: index + 1,
    type: unit.type
  }))));
}

function getHardcodedOfficialData() {
  return window.TRENCH_OFFICIAL_DATA || null;
}

function getStoredOfficialData() {
  return storage.get(OFFICIAL_DATA_KEY, null);
}

function getOfficialData() {
  return getHardcodedOfficialData() || getStoredOfficialData() || null;
}

function getOfficialRules() {
  return window.TRENCH_OFFICIAL_RULES || null;
}

function officialDataSourceLabel(data = getOfficialData()) {
  if (!data) return "Missing";
  if (getHardcodedOfficialData() && data === getHardcodedOfficialData()) return "Bundled private JS";
  if (!getHardcodedOfficialData() && getStoredOfficialData()) return "Browser localStorage";
  return data.sourceStatus || "Imported object";
}

function officialSummary(data = getOfficialData()) {
  const rulesLayer = getOfficialRules();
  return {
    loaded: Boolean(data),
    sourceType: officialDataSourceLabel(data),
    hardcodedLoaded: Boolean(getHardcodedOfficialData()),
    browserImportLoaded: Boolean(getStoredOfficialData()),
    rulesLoaded: Boolean(rulesLayer),
    rulesSections: Array.isArray(rulesLayer?.sections) ? rulesLayer.sections.length : 0,
    sourceVersion: data?.sourceVersion || "-",
    sourceName: data?.sourceName || "-",
    importedAt: data?.importedAt || "-",
    factions: Array.isArray(data?.factions) ? data.factions.length : 0,
    units: Array.isArray(data?.units) ? data.units.length : 0,
    battlekit: Array.isArray(data?.battlekit) ? data.battlekit.length : 0,
    scenarios: Array.isArray(data?.scenarios) ? data.scenarios.length : 0,
    terrainArchetypes: Array.isArray(data?.terrainArchetypes) ? data.terrainArchetypes.length : 0,
    warbandVariants: Array.isArray(data?.warbandVariants) ? data.warbandVariants.length : 0,
    mappedLocalUnits: data ? armies.flatMap(army => army.units.map(unit => findOfficialUnit(unit, army, data))).filter(Boolean).length : 0
  };
}

function normalizeKey(value = "") {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function scenarioCatalog(data = getOfficialData()) {
  return asArray(data?.scenarios);
}

function terrainArchetypeCatalog(data = getOfficialData()) {
  return asArray(data?.terrainArchetypes);
}

function scenarioById(id, data = getOfficialData()) {
  return scenarioCatalog(data).find(scenario => scenario.id === id) || null;
}

function mapArchetypeById(id, data = getOfficialData()) {
  return terrainArchetypeCatalog(data).find(archetype => archetype.id === id) || terrainArchetypeCatalog(data)[0] || null;
}

function hashSeed(value = "") {
  let hash = 2166136261;
  String(value || "trench-crusade").split("").forEach(char => {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  });
  return hash >>> 0;
}

function seededRandom(seed = "") {
  let stateNumber = hashSeed(seed);
  return () => {
    stateNumber += 0x6D2B79F5;
    let t = stateNumber;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededPick(items, seed = "") {
  const list = asArray(items).filter(Boolean);
  if (!list.length) return null;
  const roll = seededRandom(seed)();
  return list[Math.floor(roll * list.length)] || list[0];
}

function reseed(prefix = "seed") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function ensureScenarioState() {
  if (!state.scenarioSeed) state.scenarioSeed = `scenario-${new Date().toISOString().slice(0, 10)}`;
  const scenarios = scenarioCatalog();
  if (!state.activeScenarioId && scenarios.length) {
    state.activeScenarioId = seededPick(scenarios, state.scenarioSeed)?.id || scenarios[0].id;
  }
  return scenarioById(state.activeScenarioId) || scenarios[0] || null;
}

function generateScenarioFromState(forceReroll = false) {
  const scenarios = scenarioCatalog();
  if (!scenarios.length) return null;
  if (!forceReroll && state.scenarioLockScenario && scenarioById(state.activeScenarioId)) {
    return scenarioById(state.activeScenarioId);
  }
  const picked = seededPick(scenarios, state.scenarioSeed || reseed("scenario")) || scenarios[0];
  state.activeScenarioId = picked.id;
  return picked;
}

function textList(items = []) {
  return asArray(items).filter(Boolean).map(item => `- ${item}`).join("\n");
}

function copyTextToClipboard(text, onDone) {
  const finish = () => {
    if (typeof onDone === "function") onDone();
  };
  const fallbackCopy = () => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
    } catch {
      // Clipboard access can be denied by the browser; the UI still confirms the action attempt.
    }
    textarea.remove();
    finish();
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(finish).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}

function scenarioBriefText(scenario = ensureScenarioState()) {
  if (!scenario) return "No scenario data loaded.";
  const lines = [
    `Scenario: ${scenario.name}`,
    `Source: ${scenario.sourcePage || "-"}`,
    `Battlefield: ${asArray(scenario.battlefield).join(" / ") || "-"}`,
    `Forces: ${scenario.forces || "-"}`,
    "",
    "Setup:",
    textList(scenario.setup),
    "",
    "Deployment:",
    textList(scenario.deployment),
    "",
    "Special rules:",
    textList(scenario.specialRules),
    "",
    `Game length: ${scenario.gameLength || "-"}`,
    "",
    "Victory / VP:",
    textList(scenario.victory),
    "",
    "Glorious Deeds:",
    textList(scenario.gloriousDeeds),
    "",
    "Notes:",
    textList(scenario.notes),
    "",
    "Exact wording: verify in the official PDF."
  ];
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function mapDensityLabel(value) {
  return {
    sparse: "Sparse",
    standard: "Standard",
    dense: "Dense"
  }[value] || "Standard";
}

function defaultMapTerrain(archetype) {
  return {
    id: "open-ground",
    name: "Open ground",
    description: "Fire lane, cratered lane or empty approach.",
    placementNote: "Keep enough open movement lanes between terrain pieces.",
    gameplayNote: "No local terrain effect unless you add one at the table.",
    sourcePage: archetype?.sourcePage || "Digital Rulebook p. 65-67",
    visual: {
      visualType: "open",
      label: "Open",
      color: "#c8b989",
      icon: "OP",
      defaultSize: { width: 4, height: 4 },
      sizeRange: { width: [3, 6], height: [3, 6] },
      placementWeight: 1,
      spacing: 2,
      canRotate: false
    }
  };
}

function scenarioMapMetadata(scenario) {
  return scenario?.mapMetadata && typeof scenario.mapMetadata === "object" ? scenario.mapMetadata : {};
}

function boardForScenario(scenario) {
  const size = scenarioMapMetadata(scenario).boardSize || {};
  return {
    width: Number(size.width || 48),
    height: Number(size.height || 48)
  };
}

function allowedArchetypesForScenario(scenario) {
  const allowed = asArray(scenarioMapMetadata(scenario).allowedArchetypes);
  return allowed.length ? allowed : terrainArchetypeCatalog().map(item => item.id);
}

function preferredArchetypeForScenario(scenario) {
  const meta = scenarioMapMetadata(scenario);
  const allowed = allowedArchetypesForScenario(scenario);
  if (meta.preferredArchetype && allowed.includes(meta.preferredArchetype)) return meta.preferredArchetype;
  return allowed[0] || "no-mans-land";
}

function ensureMapState() {
  const scenarios = scenarioCatalog();
  if (!state.mapScenarioId && scenarios.length) state.mapScenarioId = state.activeScenarioId || scenarios[0].id;
  const scenario = scenarioById(state.mapScenarioId) || scenarios[0] || null;
  if (scenario && !allowedArchetypesForScenario(scenario).includes(state.mapArchetype)) {
    state.mapArchetype = preferredArchetypeForScenario(scenario);
  }
  if (!state.mapSeed) state.mapSeed = `battlefield-${new Date().toISOString().slice(0, 10)}`;
  return { scenario, archetype: mapArchetypeById(state.mapArchetype) };
}

function clampNumber(value, min, max) {
  return Math.max(min, Math.min(max, Number(value)));
}

function randRange(random, min, max) {
  return min + (max - min) * random();
}

function visualForTerrain(type, archetype) {
  return type?.visual || defaultMapTerrain(archetype).visual;
}

function terrainBagForArchetype(archetype, density = "standard", scenario = null) {
  const scenarioMeta = scenarioMapMetadata(scenario);
  const terrainTypes = asArray(archetype?.terrainTypes).filter(type => {
    if (type.id !== "trenches") return true;
    return archetype?.id === "trench-lines" || scenarioMeta.allowTrenches === true;
  });
  const bag = [];
  terrainTypes.forEach(type => {
    const visual = visualForTerrain(type, archetype);
    const base = Math.max(1, Number(type.recommendedTiles || 1));
    const weighted = Math.max(base, Number(visual.placementWeight || base));
    const count = archetype?.id === "decimated-ruins" && type.id === "ruined-buildings" ? weighted + 2 : weighted;
    for (let index = 0; index < count; index += 1) bag.push(type);
  });
  const target = { sparse: 9, standard: 13, dense: 17 }[density] || 13;
  while (bag.length < target && terrainTypes.length) {
    bag.push(terrainTypes[bag.length % terrainTypes.length]);
  }
  return bag.slice(0, target);
}

function targetTerrainCount(archetype, density = "standard") {
  const base = archetype?.id === "decimated-ruins" ? 14 : archetype?.id === "trench-lines" ? 13 : 12;
  return {
    sparse: Math.max(8, base - 3),
    standard: base,
    dense: base + 4
  }[density] || base;
}

function terrainSize(type, archetype, random) {
  const visual = visualForTerrain(type, archetype);
  const widthRange = visual.sizeRange?.width || [visual.defaultSize?.width || 5, visual.defaultSize?.width || 7];
  const heightRange = visual.sizeRange?.height || [visual.defaultSize?.height || 4, visual.defaultSize?.height || 6];
  return {
    width: Number(randRange(random, Number(widthRange[0]), Number(widthRange[1])).toFixed(2)),
    height: Number(randRange(random, Number(heightRange[0]), Number(heightRange[1])).toFixed(2))
  };
}

function terrainBounds(piece) {
  if (piece.visualType === "trench" && piece.x1 !== undefined) {
    return {
      x: Math.min(piece.x1, piece.x2) - 1.6,
      y: Math.min(piece.y1, piece.y2) - 1.6,
      width: Math.abs(piece.x2 - piece.x1) + 3.2,
      height: Math.abs(piece.y2 - piece.y1) + 3.2
    };
  }
  return {
    x: piece.x - piece.width / 2,
    y: piece.y - piece.height / 2,
    width: piece.width,
    height: piece.height
  };
}

function boxesOverlap(a, b, spacing = 0) {
  return a.x < b.x + b.width + spacing
    && a.x + a.width + spacing > b.x
    && a.y < b.y + b.height + spacing
    && a.y + a.height + spacing > b.y;
}

function placeTerrainPiece(type, archetype, board, random, placed, index, scenario) {
  const visual = visualForTerrain(type, archetype);
  const spacing = Number(visual.spacing ?? 3);
  const size = terrainSize(type, archetype, random);
  const canRotate = visual.canRotate !== false;
  for (let attempt = 0; attempt < 90; attempt += 1) {
    const margin = Math.max(2, spacing + 0.5);
    const x = randRange(random, margin + size.width / 2, board.width - margin - size.width / 2);
    const y = randRange(random, margin + size.height / 2, board.height - margin - size.height / 2);
    const piece = {
      id: `${type.id}-${index}`,
      type: type.id,
      visualType: visual.visualType,
      name: type.name,
      label: visual.label || type.name,
      icon: visual.icon || "",
      color: visual.color || "#8c7a55",
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      width: size.width,
      height: size.height,
      rotation: canRotate ? Math.round(randRange(random, -28, 28)) : 0,
      locked: false,
      sourcePage: type.sourcePage || archetype?.sourcePage || scenario?.sourcePage || "",
      description: type.description || "",
      placementNote: type.placementNote || "",
      gameplayNote: type.gameplayNote || "",
      scenarioId: scenario?.id || "",
      archetypeId: archetype?.id || ""
    };
    const bounds = terrainBounds(piece);
    const illegal = placed.some(other => boxesOverlap(bounds, terrainBounds(other), Math.max(spacing, Number(visualForTerrain({ id: other.type, visual: { spacing: other.spacing } }, archetype).spacing || 0))));
    if (!illegal) return piece;
  }
  return null;
}

function generateTrenchNetwork(archetype, board, random, scenario) {
  const trenchType = asArray(archetype?.terrainTypes).find(type => type.id === "trenches");
  if (!trenchType) return [];
  const visual = visualForTerrain(trenchType, archetype);
  const segmentCount = 6;
  const points = [];
  let y = randRange(random, board.height * 0.32, board.height * 0.68);
  for (let index = 0; index <= segmentCount; index += 1) {
    const x = (board.width / segmentCount) * index;
    if (index > 0 && index < segmentCount) y = clampNumber(y + randRange(random, -5, 5), board.height * 0.22, board.height * 0.78);
    points.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  }
  return points.slice(0, -1).map((point, index) => {
    const next = points[index + 1];
    const dx = next.x - point.x;
    const dy = next.y - point.y;
    return {
      id: `trenches-network-${index + 1}`,
      type: "trenches",
      visualType: "trench",
      name: "Connected Trench Line",
      label: "Trench",
      icon: visual.icon || "TR",
      color: visual.color || "#6b4a2c",
      x1: point.x,
      y1: point.y,
      x2: next.x,
      y2: next.y,
      x: Number(((point.x + next.x) / 2).toFixed(2)),
      y: Number(((point.y + next.y) / 2).toFixed(2)),
      width: Number(Math.hypot(dx, dy).toFixed(2)),
      height: 2.4,
      rotation: Number((Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1)),
      locked: false,
      sourcePage: trenchType.sourcePage || archetype?.sourcePage || "",
      description: trenchType.description || "Connected trench segment.",
      placementNote: "Generated as a connected edge-to-edge trench network.",
      gameplayNote: trenchType.gameplayNote || "Use trench terrain rules from the PDF.",
      scenarioId: scenario?.id || "",
      archetypeId: archetype?.id || ""
    };
  });
}

function generateTerrainPieces(archetype, scenario, board, random) {
  const locked = Object.values(state.mapLockedTiles || {}).filter(piece => piece?.scenarioId === scenario?.id && piece?.archetypeId === archetype?.id);
  const pieces = locked.map(piece => ({ ...piece, locked: true }));
  const target = targetTerrainCount(archetype, state.mapDensity);
  let counter = pieces.length + 1;

  if (archetype?.id === "trench-lines" && !pieces.some(piece => piece.type === "trenches")) {
    const network = generateTrenchNetwork(archetype, board, random, scenario);
    network.forEach(piece => pieces.push({ ...piece, id: `${piece.id}` }));
    counter += network.length;
  }

  const bag = terrainBagForArchetype(archetype, state.mapDensity, scenario)
    .filter(type => !(archetype?.id === "trench-lines" && type.id === "trenches"));
  if (archetype?.id === "decimated-ruins") {
    bag.sort((a, b) => {
      const av = a.id === "ruined-buildings" || a.id === "ruined-corners" ? 0 : 1;
      const bv = b.id === "ruined-buildings" || b.id === "ruined-corners" ? 0 : 1;
      return av - bv;
    });
  }

  for (let index = 0; pieces.length < target && index < bag.length * 3; index += 1) {
    const type = bag[index % bag.length];
    if (!type) break;
    const piece = placeTerrainPiece(type, archetype, board, random, pieces, counter, scenario);
    if (piece) {
      pieces.push(piece);
      counter += 1;
    }
  }
  return pieces;
}

function fallbackDeploymentZones(board) {
  return [
    { id: "player-a", label: "Deployment A", x: 0, y: 0, width: board.width, height: Math.min(8, board.height / 4), tone: "a" },
    { id: "player-b", label: "Deployment B", x: 0, y: board.height - Math.min(8, board.height / 4), width: board.width, height: Math.min(8, board.height / 4), tone: "b" }
  ];
}

function generateScenarioMarkers(scenario, board, random) {
  const meta = scenarioMapMetadata(scenario);
  const markers = [
    ...asArray(meta.objectiveMarkers).map(item => ({ ...item, type: item.type || "objective" })),
    ...asArray(meta.specialMarkers).map(item => ({ ...item, type: item.type || "special" }))
  ];
  if (meta.generatedMarkers?.type === "supply-caches") {
    const count = Number(meta.generatedMarkers.count || 6);
    const placed = [];
    for (let index = 0; index < count; index += 1) {
      let marker = null;
      for (let attempt = 0; attempt < 60; attempt += 1) {
        const candidate = {
          id: `supply-cache-${index + 1}`,
          label: `${meta.generatedMarkers.label || "Cache"} ${index + 1}`,
          type: "cache",
          x: Number(randRange(random, 8, board.width - 8).toFixed(2)),
          y: Number(randRange(random, 10, board.height - 10).toFixed(2))
        };
        const tooClose = placed.some(other => Math.hypot(other.x - candidate.x, other.y - candidate.y) < 6);
        if (!tooClose) {
          marker = candidate;
          break;
        }
      }
      placed.push(marker || {
        id: `supply-cache-${index + 1}`,
        label: `${meta.generatedMarkers.label || "Cache"} ${index + 1}`,
        type: "cache",
        x: 10 + (index % 3) * 14,
        y: 18 + Math.floor(index / 3) * 12
      });
    }
    markers.push(...placed);
  }
  return markers.map(marker => ({
    ...marker,
    x: Number(marker.x ?? 0),
    y: Number(marker.y ?? 0),
    width: marker.width !== undefined ? Number(marker.width) : undefined,
    height: marker.height !== undefined ? Number(marker.height) : undefined
  }));
}

function generateMapFromState(force = false) {
  const { scenario, archetype } = ensureMapState();
  if (!archetype || !scenario) return null;
  if (state.generatedMap && !force) return state.generatedMap;

  const board = boardForScenario(scenario);
  const terrainRandom = seededRandom(`${state.mapSeed}-${state.mapScenarioId}-${state.mapArchetype}-${state.mapDensity}-${state.mapTerrainSalt}`);
  const markerRandom = seededRandom(`${state.mapSeed}-${state.mapScenarioId}-${state.mapMarkerSalt}`);
  const pieces = generateTerrainPieces(archetype, scenario, board, terrainRandom);
  const deploymentZones = asArray(scenarioMapMetadata(scenario).deploymentZones).length
    ? asArray(scenarioMapMetadata(scenario).deploymentZones)
    : fallbackDeploymentZones(board);
  const markers = generateScenarioMarkers(scenario, board, markerRandom);

  state.generatedMap = {
    seed: state.mapSeed,
    scenarioId: scenario.id,
    scenarioName: scenario.name,
    scenarioSourcePage: scenario.sourcePage,
    archetypeId: archetype.id,
    archetypeName: archetype.name,
    density: state.mapDensity,
    sourcePage: archetype.sourcePage,
    board,
    deploymentZones,
    markers,
    markerPlacementNotes: asArray(scenarioMapMetadata(scenario).markerPlacementNotes),
    deploymentNotes: asArray(scenarioMapMetadata(scenario).deploymentNotes),
    needsOfficialData: scenarioMapMetadata(scenario).needsOfficialData === true,
    setupNotes: asArray(archetype.setupNotes),
    pieces
  };
  if (!state.selectedMapPieceId || !pieces.some(piece => piece.id === state.selectedMapPieceId)) {
    state.selectedMapPieceId = pieces[0]?.id || "";
  }
  return state.generatedMap;
}

function rerollMapPiece(pieceId) {
  const map = generateMapFromState(false);
  const archetype = mapArchetypeById(state.mapArchetype);
  const scenario = scenarioById(state.mapScenarioId);
  if (!map || !archetype || !scenario) return;
  const oldPiece = asArray(map.pieces).find(piece => piece.id === pieceId);
  if (!oldPiece) return;
  const type = asArray(archetype.terrainTypes).find(item => item.id === oldPiece.type) || defaultMapTerrain(archetype);
  const random = seededRandom(`${state.mapSeed}-${pieceId}-${Date.now()}`);
  const placed = map.pieces.filter(piece => piece.id !== pieceId);
  const replacement = oldPiece.visualType === "trench" && oldPiece.x1 !== undefined
    ? { ...oldPiece, locked: false }
    : placeTerrainPiece(type, archetype, map.board, random, placed, Number(oldPiece.id.replace(/\D+/g, "")) || 1, scenario);
  if (replacement) {
    replacement.id = oldPiece.id;
    replacement.locked = false;
    map.pieces = map.pieces.map(piece => piece.id === pieceId ? replacement : piece);
    delete state.mapLockedTiles[pieceId];
    state.selectedMapPieceId = pieceId;
  }
}

function mapBriefText(map = generateMapFromState(false)) {
  if (!map) return "No map data loaded.";
  return [
    `Visual Battlefield: ${map.scenarioName}`,
    `Archetype: ${map.archetypeName}`,
    `Board: ${map.board.width} x ${map.board.height}`,
    `Seed: ${map.seed}`,
    `Density: ${mapDensityLabel(map.density)}`,
    `Scenario source: ${map.scenarioSourcePage || "-"}`,
    `Terrain source: ${map.sourcePage || "-"}`,
    "",
    "Deployment:",
    textList(map.deploymentZones.map(zone => `${zone.label}: ${zone.width} x ${zone.height} at ${zone.x},${zone.y}`)),
    "",
    "Markers:",
    textList(map.markers.map(marker => `${marker.label}: ${marker.type} at ${marker.x},${marker.y}`)),
    "",
    "Official setup notes:",
    textList(map.setupNotes),
    "",
    "Terrain pieces:",
    ...map.pieces.map(piece => `${piece.id}: ${piece.name} at ${piece.x},${piece.y} (${piece.sourcePage || "-"})${piece.locked ? " [locked]" : ""}`),
    "",
    "Exact terrain rules: verify in the official PDF."
  ].join("\n").trim();
}

function selectedMapPiece(map = generateMapFromState(false)) {
  return asArray(map?.pieces).find(piece => piece.id === state.selectedMapPieceId) || asArray(map?.pieces)[0] || null;
}

function namedValue(item) {
  if (item && typeof item === "object") return item.name || "";
  return item ?? "";
}

function officialSearchTerms(official) {
  if (!official) return "";
  const abilityTerms = asArray(official.abilities).map(item => [item.name, item.note, item.sourcePage].join(" "));
  const equipmentTerms = asArray(official.equipment).map(item => typeof item === "object" ? [item.name, item.note, item.sourcePage].join(" ") : item);
  return [
    official.id,
    official.officialUnitId,
    official.localUnitId,
    official.name,
    official.factionId,
    official.sourcePage,
    official.notes,
    ...asArray(official.aliases),
    ...asArray(official.keywords),
    ...equipmentTerms,
    ...abilityTerms
  ].filter(Boolean).join(" ").toLowerCase();
}

function findOfficialUnit(unit, army, data = getOfficialData()) {
  if (!data || !Array.isArray(data.units)) return null;
  const localKeys = new Set([normalizeKey(unit.id), normalizeKey(unit.name), normalizeKey(army.id), normalizeKey(army.name)].filter(Boolean));
  const mappedIds = new Set();

  asArray(data.mappings).forEach(mapping => {
    const mappingKeys = [mapping.localUnitId, mapping.officialUnitId, ...asArray(mapping.aliases)].map(normalizeKey);
    if (mappingKeys.some(key => localKeys.has(key))) {
      mappedIds.add(normalizeKey(mapping.officialUnitId));
      mappedIds.add(normalizeKey(mapping.localUnitId));
      asArray(mapping.aliases).forEach(alias => mappedIds.add(normalizeKey(alias)));
    }
  });

  return data.units.find(official => {
    const unitKeys = [
      official.id,
      official.officialUnitId,
      official.localUnitId,
      official.name,
      ...asArray(official.aliases)
    ].map(normalizeKey);
    return unitKeys.some(key => localKeys.has(key) || mappedIds.has(key));
  }) || null;
}

function builderFactionName(id) {
  return BUILDER_FACTIONS.find(faction => faction.id === id)?.name || id || "Unknown faction";
}

function isoNow() {
  return new Date().toISOString();
}

function builderEntryId(prefix = "entry") {
  if (crypto?.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function defaultCampaignState() {
  return {
    enabled: false,
    glory: 0,
    ducats: 0,
    scars: [],
    stash: []
  };
}

function defaultBuilderRoster(factionId = "heretic-legions", overrides = {}) {
  const now = isoNow();
  return {
    id: overrides.id || builderEntryId("roster"),
    name: overrides.name || `${builderFactionName(factionId)} roster`,
    factionId,
    budget: 700,
    createdAt: now,
    updatedAt: now,
    units: [],
    notes: "",
    campaign: defaultCampaignState(),
    ...overrides
  };
}

function normalizeItemId(item) {
  if (item && typeof item === "object") return String(item.id || normalizeKey(item.name || ""));
  return item ? String(item) : "";
}

function sanitizeItemIds(items) {
  return asArray(items).map(normalizeItemId).filter(Boolean);
}

function sanitizeRosterUnit(entry, fallbackFactionId = "heretic-legions") {
  if (!entry || typeof entry !== "object") return null;
  const profileId = String(entry.profileId || entry.unitId || entry.officialUnitId || "");
  if (!profileId) return null;
  const profile = findBuilderUnit(profileId);
  const selectedCostOptionId = entry.selectedCostOptionId || entry.variantId || builderDefaultVariant(profile);
  const baseCost = profile ? builderUnitCost(profile, selectedCostOptionId) : Number(entry.baseCost || entry.cost || 0);
  return {
    id: String(entry.id || entry.entryId || builderEntryId("unit")),
    profileId,
    name: String(entry.name || profile?.name || profileId),
    factionId: String(entry.factionId || profile?.builder?.factionBuilderId || fallbackFactionId),
    baseCost: Number.isFinite(baseCost) ? baseCost : 0,
    selectedCostOptionId: selectedCostOptionId || null,
    quantity: Math.max(1, Number(entry.quantity || 1)),
    weapons: sanitizeItemIds(entry.weapons),
    equipment: sanitizeItemIds(entry.equipment),
    upgrades: sanitizeItemIds(entry.upgrades),
    notes: String(entry.notes || ""),
    status: {
      active: entry.status?.active !== false,
      wounds: Math.max(0, Number(entry.status?.wounds || 0)),
      conditions: sanitizeItemIds(entry.status?.conditions)
    }
  };
}

function sanitizeBuilderRoster(roster, nameOverride = null) {
  const fallback = defaultBuilderRoster();
  if (!roster || typeof roster !== "object") return fallback;
  const factionId = BUILDER_FACTIONS.some(faction => faction.id === roster.factionId) ? roster.factionId : fallback.factionId;
  const budget = Number(roster.budget);
  const sourceUnits = Array.isArray(roster.units)
    ? roster.units
    : asArray(roster.entries).map(entry => ({
      id: entry.entryId,
      profileId: entry.unitId,
      selectedCostOptionId: entry.variantId,
      baseCost: entry.cost
    }));
  const createdAt = roster.createdAt || roster.savedAt || isoNow();
  return {
    id: String(roster.id || builderEntryId("roster")),
    name: String(nameOverride || roster.name || `${builderFactionName(factionId)} roster`),
    factionId,
    budget: Number.isFinite(budget) && budget > 0 ? budget : 700,
    createdAt,
    updatedAt: roster.updatedAt || roster.savedAt || createdAt,
    units: sourceUnits.map(unit => sanitizeRosterUnit(unit, factionId)).filter(Boolean),
    notes: String(roster.notes || ""),
    campaign: {
      ...defaultCampaignState(),
      ...(roster.campaign && typeof roster.campaign === "object" ? roster.campaign : {})
    }
  };
}

function sanitizeBuilderStore(raw) {
  if (raw && typeof raw === "object" && Array.isArray(raw.rosters)) {
    const rosters = raw.rosters.map(roster => sanitizeBuilderRoster(roster)).filter(Boolean);
    const activeRosterId = rosters.some(roster => roster.id === raw.activeRosterId) ? raw.activeRosterId : rosters[0]?.id || null;
    return { version: 2, activeRosterId, rosters };
  }

  const oldRoster = storage.get(BUILDER_ROSTER_KEY, null);
  if (oldRoster) {
    const migrated = sanitizeBuilderRoster(oldRoster, "Imported roster");
    return { version: 2, activeRosterId: migrated.id, rosters: [migrated] };
  }

  const initial = defaultBuilderRoster();
  return { version: 2, activeRosterId: initial.id, rosters: [initial] };
}

function getBuilderStore() {
  if (!state.builderRosters) {
    const raw = storage.get(BUILDER_ROSTERS_KEY, null);
    state.builderRosters = sanitizeBuilderStore(raw);
    if (!raw) storage.set(BUILDER_ROSTERS_KEY, state.builderRosters);
  }
  return state.builderRosters;
}

function persistBuilderStore() {
  const store = getBuilderStore();
  storage.set(BUILDER_ROSTERS_KEY, store);
  state.builderRoster = getBuilderRoster();
  return store;
}

function getBuilderRoster() {
  const store = getBuilderStore();
  let roster = store.rosters.find(item => item.id === store.activeRosterId) || store.rosters[0] || null;
  if (!roster) {
    roster = defaultBuilderRoster();
    store.rosters.push(roster);
    store.activeRosterId = roster.id;
    storage.set(BUILDER_ROSTERS_KEY, store);
  }
  state.builderRoster = roster;
  return roster;
}

function setBuilderRoster(roster) {
  const clean = sanitizeBuilderRoster(roster);
  const store = getBuilderStore();
  const existingIndex = store.rosters.findIndex(item => item.id === clean.id);
  if (existingIndex >= 0) store.rosters[existingIndex] = clean;
  else store.rosters.push(clean);
  store.activeRosterId = clean.id;
  persistBuilderStore();
  return clean;
}

function touchBuilderRoster(roster = getBuilderRoster()) {
  if (!roster) return null;
  roster.updatedAt = isoNow();
  persistBuilderStore();
  return roster;
}

function createBuilderRoster(factionId = getBuilderRoster()?.factionId || "heretic-legions") {
  const roster = defaultBuilderRoster(factionId);
  const store = getBuilderStore();
  store.rosters.push(roster);
  store.activeRosterId = roster.id;
  persistBuilderStore();
  return roster;
}

function duplicateBuilderRoster(roster = getBuilderRoster()) {
  const copy = sanitizeBuilderRoster({
    ...roster,
    id: builderEntryId("roster"),
    name: `${roster.name || "Roster"} copy`,
    createdAt: isoNow(),
    updatedAt: isoNow(),
    units: asArray(roster.units).map(unit => ({
      ...unit,
      id: builderEntryId("unit"),
      weapons: [...asArray(unit.weapons)],
      equipment: [...asArray(unit.equipment)],
      upgrades: [...asArray(unit.upgrades)],
      status: { ...unit.status, conditions: [...asArray(unit.status?.conditions)] }
    })),
    campaign: {
      ...defaultCampaignState(),
      ...(roster.campaign || {}),
      scars: [...asArray(roster.campaign?.scars)],
      stash: [...asArray(roster.campaign?.stash)]
    }
  });
  const store = getBuilderStore();
  store.rosters.push(copy);
  store.activeRosterId = copy.id;
  persistBuilderStore();
  return copy;
}

function deleteBuilderRoster(rosterId) {
  const store = getBuilderStore();
  store.rosters = store.rosters.filter(roster => roster.id !== rosterId);
  if (!store.rosters.length) {
    const replacement = defaultBuilderRoster();
    store.rosters.push(replacement);
    store.activeRosterId = replacement.id;
  } else if (!store.rosters.some(roster => roster.id === store.activeRosterId)) {
    store.activeRosterId = store.rosters[0].id;
  }
  persistBuilderStore();
}

function builderUnits(data = getOfficialData()) {
  return asArray(data?.units).filter(unit => unit?.builder && typeof unit.builder === "object");
}

function builderUnitsForFaction(factionId, data = getOfficialData()) {
  return builderUnits(data).filter(unit => unit.builder.factionBuilderId === factionId);
}

function builderUnitId(unit) {
  return unit?.officialUnitId || unit?.id || unit?.name || "";
}

function findBuilderUnit(unitId, data = getOfficialData()) {
  return builderUnits(data).find(unit => builderUnitId(unit) === unitId || unit.id === unitId) || null;
}

function builderCostOptions(unit) {
  return asArray(unit?.builder?.costOptions);
}

function builderDefaultVariant(unit) {
  const options = builderCostOptions(unit);
  return options.length ? options[0].id : null;
}

function builderVariant(unit, variantId) {
  const options = builderCostOptions(unit);
  if (!options.length) return null;
  return options.find(option => option.id === variantId) || options[0];
}

function builderUnitCost(unit, variantId = null) {
  const variant = builderVariant(unit, variantId);
  if (variant) return Number(variant.cost || 0);
  return Number(unit?.builder?.cost || 0);
}

function builderCostLabel(unit) {
  const options = builderCostOptions(unit);
  if (options.length) return options.map(option => `${option.label}: ${option.cost}`).join(" / ");
  return `${builderUnitCost(unit)} ducats`;
}

function builderLimitLabel(unit) {
  const meta = unit?.builder || {};
  const min = Number(meta.min || 0);
  const max = meta.max === null || meta.max === undefined ? "unlimited" : meta.max;
  if (meta.required) return `required ${min}-${max}`;
  return `${min}-${max}`;
}

function builderAtMax(unit, roster = getBuilderRoster()) {
  const max = unit?.builder?.max;
  return max !== null && max !== undefined && builderUnitCount(unit, roster) >= Number(max);
}

function inferBattlekitType(name = "") {
  const lower = String(name).toLowerCase();
  if (/(weapon|ranged|melee|pistol|rifle|gun|grenade|sword|blade|axe|knife|musket|shotgun|launcher|flail|halberd)/.test(lower)) return "weapon";
  if (/(upgrade|option|promotion|skill|relic)/.test(lower)) return "upgrade";
  return "equipment";
}

function normalizeBattlekitItem(raw, fallback = {}) {
  const name = String(raw?.name || fallback.name || "Unnamed item");
  const id = String(raw?.id || fallback.id || normalizeKey(`${fallback.prefix || "item"}-${name}-${raw?.sourcePage || fallback.sourcePage || ""}`));
  const hasCost = raw && Object.prototype.hasOwnProperty.call(raw, "cost") && Number.isFinite(Number(raw.cost));
  return {
    id,
    name,
    type: raw?.type || fallback.type || inferBattlekitType(name),
    subtype: raw?.subtype || fallback.subtype || "",
    cost: hasCost ? Number(raw.cost) : Number(fallback.cost || 0),
    currency: raw?.currency || fallback.currency || "ducats",
    factionIds: asArray(raw?.factionIds || fallback.factionIds).map(String),
    allowedProfileIds: asArray(raw?.allowedProfileIds || fallback.allowedProfileIds).map(String),
    restrictedProfileIds: asArray(raw?.restrictedProfileIds || fallback.restrictedProfileIds).map(String),
    allowedCategories: asArray(raw?.allowedCategories || fallback.allowedCategories).map(String),
    restrictedCategories: asArray(raw?.restrictedCategories || fallback.restrictedCategories).map(String),
    requiredKeywords: asArray(raw?.requiredKeywords || fallback.requiredKeywords).map(String),
    requiredAnyKeywords: asArray(raw?.requiredAnyKeywords || fallback.requiredAnyKeywords).map(String),
    restrictedKeywords: asArray(raw?.restrictedKeywords || fallback.restrictedKeywords).map(String),
    requiresAnyItemIds: asArray(raw?.requiresAnyItemIds || fallback.requiresAnyItemIds).map(String),
    requiresAnyCostOptionIds: asArray(raw?.requiresAnyCostOptionIds || fallback.requiresAnyCostOptionIds).map(String),
    rules: asArray(raw?.rules || fallback.rules).map(String),
    restrictions: asArray(raw?.restrictions || fallback.restrictions).map(String),
    limit: raw?.limit || fallback.limit || "",
    unique: raw?.unique === true || fallback.unique === true,
    source: raw?.source || fallback.source || "official-local",
    sourcePage: raw?.sourcePage || fallback.sourcePage || "",
    needsOfficialData: raw?.needsOfficialData === true || fallback.needsOfficialData === true || !hasCost
  };
}

function builderBattlekitCatalog(data = getOfficialData()) {
  const items = new Map();
  const add = item => {
    const clean = normalizeBattlekitItem(item);
    if (clean.id && !items.has(clean.id)) items.set(clean.id, clean);
  };

  asArray(data?.battlekit).forEach(add);
  asArray(data?.items).forEach(add);
  asArray(data?.armoury).forEach(add);

  if (items.size) return [...items.values()];

  builderUnits(data).forEach(unit => {
    const profileId = builderUnitId(unit);
    const factionId = unit.builder?.factionBuilderId;
    asArray(unit.equipment).forEach((item, index) => {
      const name = namedValue(item);
      if (!name) return;
      const sourcePage = item?.sourcePage || unit.sourcePage || "";
      add({
        id: normalizeKey(`${factionId}-${profileId}-${name}-${sourcePage}-${index}`),
        name,
        type: inferBattlekitType(name),
        cost: 0,
        factionIds: factionId ? [factionId] : [],
        allowedProfileIds: profileId ? [profileId] : [],
        rules: [item?.note, sourcePage].filter(Boolean),
        source: "official-local",
        sourcePage,
        needsOfficialData: true
      });
    });
  });

  BATTLEKIT_TYPES.forEach(type => {
    add({
      id: `manual-${type.itemType}-placeholder`,
      name: `Manual ${type.itemType} placeholder`,
      type: type.itemType,
      cost: 0,
      factionIds: BUILDER_FACTIONS.map(faction => faction.id),
      allowedProfileIds: [],
      restrictedProfileIds: [],
      rules: ["Local placeholder. Add exact official item, cost and wording later."],
      source: "manual-placeholder",
      needsOfficialData: true
    });
  });

  return [...items.values()];
}

function battlekitItemById(itemId) {
  return builderBattlekitCatalog().find(item => item.id === itemId) || null;
}

function profileIdsForRosterUnit(rosterUnit) {
  const profile = findBuilderUnit(rosterUnit?.profileId);
  return [
    rosterUnit?.profileId,
    profile?.id,
    profile?.officialUnitId,
    profile?.localUnitId,
    ...(profile?.aliases || [])
  ].filter(Boolean).map(String);
}

function profileKeywordsForRosterUnit(rosterUnit) {
  return asArray(findBuilderUnit(rosterUnit?.profileId)?.keywords).map(keyword => String(keyword).toUpperCase());
}

function profileBattlekitPermission(rosterUnit) {
  const profile = findBuilderUnit(rosterUnit?.profileId);
  const equipmentText = asArray(profile?.equipment).map(namedValue).join(" ").toLowerCase();
  if (!/(armoury|battlekit)/.test(equipmentText)) {
    return { canUse: false, restrictedSubtypes: [], notes: [] };
  }
  const permission = { canUse: true, restrictedSubtypes: [], notes: [] };
  if (/except armour/.test(equipmentText)) permission.restrictedSubtypes.push("armor");
  if (/except ranged weapons and grenades/.test(equipmentText)) permission.restrictedSubtypes.push("ranged", "grenade");
  if (/listed restrictions/.test(equipmentText)) {
    permission.notes.push("Profile has extra listed battlekit restrictions; verify its Warbands page.");
  }
  return permission;
}

function itemMatchesProfileGate(item, rosterUnit) {
  const profileIds = profileIdsForRosterUnit(rosterUnit);
  const keywords = profileKeywordsForRosterUnit(rosterUnit);
  const profile = findBuilderUnit(rosterUnit?.profileId);
  const category = profile?.builder?.category || "";
  const hasAllowedProfile = !item.allowedProfileIds.length || item.allowedProfileIds.some(id => profileIds.includes(id));
  const hasAllKeywords = item.requiredKeywords.every(keyword => keywords.includes(keyword.toUpperCase()));
  const hasAnyKeyword = !item.requiredAnyKeywords.length || item.requiredAnyKeywords.some(keyword => keywords.includes(keyword.toUpperCase()));
  const profileGateIsOpen = item.allowedProfileIds.length && item.requiredAnyKeywords.length
    ? hasAllowedProfile || hasAnyKeyword
    : hasAllowedProfile && hasAnyKeyword;
  if (!profileGateIsOpen || !hasAllKeywords) return false;
  if (item.allowedCategories.length && !item.allowedCategories.includes(category)) return false;
  if (item.restrictedCategories.length && item.restrictedCategories.includes(category)) return false;
  if (item.restrictedProfileIds.length && item.restrictedProfileIds.some(id => profileIds.includes(id))) return false;
  if (item.restrictedKeywords.length && item.restrictedKeywords.some(keyword => keywords.includes(keyword.toUpperCase()))) return false;
  return true;
}

function itemAllowedForUnit(item, rosterUnit, roster = getBuilderRoster()) {
  if (!item || !rosterUnit) return false;
  if (item.factionIds.length && !item.factionIds.includes(roster.factionId)) return false;
  if (!itemMatchesProfileGate(item, rosterUnit)) return false;
  const permission = profileBattlekitPermission(rosterUnit);
  if (!permission.canUse) return false;
  if (permission.restrictedSubtypes.includes(item.subtype)) return false;
  if (item.requiresAnyItemIds.length || item.requiresAnyCostOptionIds.length) {
    const selectedIds = [
      ...sanitizeItemIds(rosterUnit.weapons),
      ...sanitizeItemIds(rosterUnit.equipment),
      ...sanitizeItemIds(rosterUnit.upgrades)
    ];
    const hasRequiredItem = item.requiresAnyItemIds.some(id => selectedIds.includes(id));
    const hasRequiredVariant = item.requiresAnyCostOptionIds.includes(rosterUnit.selectedCostOptionId);
    if (!hasRequiredItem && !hasRequiredVariant) return false;
  }
  return true;
}

function battlekitItemsForUnit(rosterUnit, type, roster = getBuilderRoster()) {
  return builderBattlekitCatalog().filter(item => item.type === type && itemAllowedForUnit(item, rosterUnit, roster));
}

function selectedBattlekitItems(rosterUnit, collection) {
  return sanitizeItemIds(rosterUnit?.[collection]).map(itemId => battlekitItemById(itemId) || {
    id: itemId,
    name: itemId,
    type: collection,
    cost: 0,
    currency: "ducats",
    factionIds: [],
    allowedProfileIds: [],
    restrictedProfileIds: [],
    allowedCategories: [],
    restrictedCategories: [],
    requiredKeywords: [],
    requiredAnyKeywords: [],
    restrictedKeywords: [],
    requiresAnyItemIds: [],
    requiresAnyCostOptionIds: [],
    rules: [],
    restrictions: [],
    subtype: "",
    limit: "",
    source: "missing-reference",
    needsOfficialData: true
  });
}

function rosterUnitProfile(rosterUnit) {
  return findBuilderUnit(rosterUnit?.profileId);
}

function rosterUnitBaseCost(rosterUnit) {
  const profile = rosterUnitProfile(rosterUnit);
  if (profile) return builderUnitCost(profile, rosterUnit.selectedCostOptionId);
  return Number(rosterUnit?.baseCost || 0);
}

function rosterUnitCostBreakdown(rosterUnit) {
  const base = rosterUnitBaseCost(rosterUnit);
  const weapons = selectedBattlekitItems(rosterUnit, "weapons").reduce((sum, item) => sum + battlekitDucatCost(item), 0);
  const equipment = selectedBattlekitItems(rosterUnit, "equipment").reduce((sum, item) => sum + battlekitDucatCost(item), 0);
  const upgrades = selectedBattlekitItems(rosterUnit, "upgrades").reduce((sum, item) => sum + battlekitDucatCost(item), 0);
  const quantity = Math.max(1, Number(rosterUnit?.quantity || 1));
  return {
    base,
    weapons,
    equipment,
    upgrades,
    quantity,
    total: (base + weapons + equipment + upgrades) * quantity
  };
}

function battlekitDucatCost(item) {
  return item?.currency === "glory" ? 0 : Number(item?.cost || 0);
}

function itemLimitNumber(item) {
  const match = String(item?.limit || "").match(/\d+/);
  return match ? Number(match[0]) : null;
}

function builderRosterTotal(roster = getBuilderRoster()) {
  return asArray(roster?.units).reduce((sum, unit) => sum + rosterUnitCostBreakdown(unit).total, 0);
}

function builderRosterCounts(roster = getBuilderRoster()) {
  return asArray(roster?.units).reduce((counts, unit) => {
    counts[unit.profileId] = (counts[unit.profileId] || 0) + Math.max(1, Number(unit.quantity || 1));
    return counts;
  }, {});
}

function builderUnitCount(unit, roster = getBuilderRoster()) {
  return builderRosterCounts(roster)[builderUnitId(unit)] || 0;
}

function builderRosterModelCount(roster = getBuilderRoster()) {
  return asArray(roster?.units).reduce((sum, unit) => sum + Math.max(1, Number(unit.quantity || 1)), 0);
}

function validateBuilderRoster(roster = getBuilderRoster()) {
  const units = builderUnitsForFaction(roster.factionId);
  const counts = builderRosterCounts(roster);
  const total = builderRosterTotal(roster);
  const budget = Number(roster.budget || 0);
  const errors = [];
  const warnings = [];
  const info = [];
  const itemUsage = {};

  if (!units.length) errors.push("Builder needs private official data layer with builder metadata.");
  if (!asArray(roster.units).length) errors.push("No units selected.");
  if (total > budget) errors.push(`Over budget by ${total - budget} ducats.`);

  units.forEach(unit => {
    const meta = unit.builder || {};
    const count = counts[builderUnitId(unit)] || 0;
    const min = Number(meta.min || 0);
    if (meta.required && count < Math.max(min, 1)) {
      errors.push(`Missing required leader: ${unit.name}.`);
    } else if (min > 0 && count < min) {
      errors.push(`Below minimum ${unit.name}: ${count}/${min}.`);
    }
    if (meta.max !== null && meta.max !== undefined && count > Number(meta.max)) {
      errors.push(`Too many ${unit.name}: ${count}/${meta.max}.`);
    }
  });

  asArray(roster.units).forEach(rosterUnit => {
    const profile = rosterUnitProfile(rosterUnit);
    if (!profile) {
      errors.push(`Missing profile data for ${rosterUnit.name || rosterUnit.profileId}.`);
      return;
    }
    if (profile.builder?.factionBuilderId !== roster.factionId) {
      errors.push(`${profile.name} is restricted to ${builderFactionName(profile.builder?.factionBuilderId)}.`);
    }
    BATTLEKIT_TYPES.forEach(type => {
      selectedBattlekitItems(rosterUnit, type.id).forEach(item => {
        itemUsage[item.id] = (itemUsage[item.id] || 0) + Math.max(1, Number(rosterUnit.quantity || 1));
        if (!itemAllowedForUnit(item, rosterUnit, roster)) {
          errors.push(`${item.name} is not allowed for ${profile.name}.`);
        }
        if (item.needsOfficialData) {
          warnings.push(`${item.name} on ${profile.name} needs official item cost/rules.`);
        }
        if (item.currency === "glory") {
          info.push(`${item.name} on ${profile.name} costs ${battlekitCostLabel(item)} and is not counted in ducat total.`);
        }
      });
    });
    profileBattlekitPermission(rosterUnit).notes.forEach(note => {
      if (BATTLEKIT_TYPES.some(type => selectedBattlekitItems(rosterUnit, type.id).length)) {
        warnings.push(`${profile.name}: ${note}`);
      }
    });
  });

  builderBattlekitCatalog().forEach(item => {
    const limit = itemLimitNumber(item);
    if (limit !== null && (itemUsage[item.id] || 0) > limit) {
      errors.push(`Too many ${item.name}: ${itemUsage[item.id]}/${item.limit}.`);
    }
  });

  const confirmedBattlekitCount = builderBattlekitCatalog().filter(item => !item.needsOfficialData).length;
  if (!confirmedBattlekitCount) {
    info.push("Battlekit UI is ready, but current local data has no confirmed item costs.");
  } else {
    info.push(`${confirmedBattlekitCount} confirmed battlekit items loaded from private Warbands PDF extract.`);
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    info,
    total,
    budget,
    remaining: budget - total,
    modelCount: builderRosterModelCount(roster),
    unitCount: asArray(roster.units).length,
    errorCount: errors.length,
    warningCount: warnings.length,
    units
  };
}

function builderExportText(roster = getBuilderRoster()) {
  const validation = validateBuilderRoster(roster);
  const lines = [
    roster.name || "Unnamed roster",
    `Faction: ${builderFactionName(roster.factionId)}`,
    `Budget: ${validation.budget} ducats`,
    `Total: ${validation.total} ducats`,
    `Remaining: ${validation.remaining >= 0 ? validation.remaining : 0} ducats${validation.remaining < 0 ? ` (over by ${Math.abs(validation.remaining)})` : ""}`,
    "",
    "Units:"
  ];

  if (!asArray(roster.units).length) lines.push("- No units selected");
  asArray(roster.units).forEach((rosterUnit, index) => {
    const profile = rosterUnitProfile(rosterUnit);
    const variant = profile ? builderVariant(profile, rosterUnit.selectedCostOptionId) : null;
    const costs = rosterUnitCostBreakdown(rosterUnit);
    const kit = [
      ...selectedBattlekitItems(rosterUnit, "weapons"),
      ...selectedBattlekitItems(rosterUnit, "equipment"),
      ...selectedBattlekitItems(rosterUnit, "upgrades")
    ];
    const kitText = kit.length ? ` | kit: ${kit.map(item => `${item.name} (${battlekitCostLabel(item)}${item.needsOfficialData ? ", needs official data" : ""})`).join(", ")}` : "";
    const noteText = rosterUnit.notes ? ` | notes: ${rosterUnit.notes}` : "";
    lines.push(`- ${index + 1}. ${profile?.name || rosterUnit.name || rosterUnit.profileId}${variant ? ` (${variant.label})` : ""} - ${costs.total} ducats${kitText}${noteText}`);
  });

  lines.push("", "Validation:");
  if (validation.valid) lines.push("- No blocking errors");
  validation.errors.forEach(error => lines.push(`- ERROR: ${error}`));
  validation.warnings.forEach(warning => lines.push(`- WARNING: ${warning}`));
  validation.info.forEach(item => lines.push(`- INFO: ${item}`));
  lines.push("", "Official wording: verify exact rules in the official PDFs.");
  return lines.join("\n");
}

function findOfficialRule(rule, data = getOfficialRules()) {
  if (!data || !Array.isArray(data.sections)) return null;
  const localKeys = new Set([rule.id, rule.title, ...(rule.aliases || [])].map(normalizeKey).filter(Boolean));
  return data.sections.find(section => {
    const sectionKeys = [section.id, section.ruleId, section.title, ...asArray(section.aliases)].map(normalizeKey);
    return sectionKeys.some(key => localKeys.has(key));
  }) || null;
}

function officialRuleSearchTerms(section) {
  if (!section) return "";
  return [
    section.id,
    section.ruleId,
    section.title,
    section.sourcePage,
    section.summary,
    ...asArray(section.steps),
    ...asArray(section.reminders)
  ].filter(Boolean).join(" ").toLowerCase();
}

function officialRuleBlock(rule) {
  const data = getOfficialRules();
  const section = findOfficialRule(rule, data);
  if (!section) return "";
  const steps = asArray(section.steps).map(item => `<li>${escapeHtml(item)}</li>`).join("");
  const reminders = asArray(section.reminders).map(item => `<li>${escapeHtml(item)}</li>`).join("");

  return `<section class="official-rule-block">
    <div class="official-unit-head">
      <span class="brass-plaque">PRIVATE OFFICIAL RULES LOADED</span>
      <span class="official-source">${escapeHtml(data.sourceName)} / ${escapeHtml(data.sourceVersion)}</span>
    </div>
    <div class="official-facts">
      <div><b>Page</b><span>${safeField(section.sourcePage)}</span></div>
      <div><b>Layer</b><span>${escapeHtml(data.sourceStatus || "Private summary")}</span></div>
    </div>
    <p>${escapeHtml(section.summary || "")}</p>
    ${steps ? `<div class="official-reference-list"><b>Steps</b><ol>${steps}</ol></div>` : ""}
    ${reminders ? `<div class="official-reference-list"><b>Reminders</b><ul>${reminders}</ul></div>` : ""}
    <p class="field-note">Short Slovak table summary only. See official PDF for exact wording.</p>
  </section>`;
}

function officialBlock(unit, army) {
  const data = getOfficialData();
  const official = findOfficialUnit(unit, army, data);
  if (!official) return "";
  const stats = official.stats && typeof official.stats === "object" ? official.stats : {};
  const statRows = ["movement", "ranged", "melee", "armour"].map(key => {
    const label = key.charAt(0).toUpperCase() + key.slice(1);
    return `<div><b>${label}</b><span>${safeField(stats[key])}</span></div>`;
  }).join("");
  const keywords = asArray(official.keywords).map(item => `<span>${escapeHtml(item)}</span>`).join("");
  const equipment = asArray(official.equipment).map(item => officialReferenceItem(item)).join("");
  const abilities = asArray(official.abilities).map(item => officialReferenceItem(item)).join("");

  return `<section class="official-unit-block">
    <div class="official-unit-head">
      <span class="brass-plaque">LOCAL OFFICIAL DATA LOADED</span>
      <span class="official-source">${escapeHtml(data.sourceName)} / ${escapeHtml(data.sourceVersion)}</span>
    </div>
    <div class="official-facts">
      <div><b>Page</b><span>${safeField(official.sourcePage)}</span></div>
      <div><b>Cost</b><span>${safeField(official.cost)}</span></div>
      <div><b>Base</b><span>${safeField(official.baseSize)}</span></div>
    </div>
    <div class="official-stats">${statRows}</div>
    ${keywords ? `<div class="official-chip-list"><b>Keywords</b><p>${keywords}</p></div>` : ""}
    ${equipment ? `<div class="official-reference-list"><b>Equipment</b><ul>${equipment}</ul></div>` : ""}
    ${abilities ? `<div class="official-reference-list"><b>Ability names</b><ul>${abilities}</ul></div>` : ""}
    ${official.notes ? `<p class="official-note">${escapeHtml(official.notes)}</p>` : ""}
    <p class="field-note">See official source for exact wording. This site stores only local structured references.</p>
  </section>`;
}

function officialReferenceItem(item) {
  if (item && typeof item === "object") {
    return `<li><span>${escapeHtml(item.name || "-")}</span>${item.sourcePage ? ` <em>${escapeHtml(item.sourcePage)}</em>` : ""}${item.note ? `<small>${escapeHtml(item.note)}</small>` : ""}</li>`;
  }
  return `<li><span>${escapeHtml(item)}</span></li>`;
}

function safeField(value) {
  if (value === null || value === undefined || value === "") return "Not imported";
  return escapeHtml(value);
}

function validateOfficialData(data) {
  const errors = [];
  if (!data || typeof data !== "object" || Array.isArray(data)) errors.push("Root must be a JSON object.");
  if (!errors.length) {
    ["game", "sourceVersion", "sourceName", "importedAt"].forEach(field => {
      if (typeof data[field] !== "string" || !data[field].trim()) errors.push(`${field} must be a non-empty string.`);
    });
    if (data.game !== "Trench Crusade") errors.push("game must be exactly \"Trench Crusade\".");
    if (!Array.isArray(data.factions)) errors.push("factions must be an array.");
    if (!Array.isArray(data.units)) errors.push("units must be an array.");
    asArray(data.factions).forEach((faction, index) => {
      if (!faction || typeof faction !== "object") errors.push(`factions[${index}] must be an object.`);
      if (!faction?.id || !faction?.name) errors.push(`factions[${index}] requires id and name.`);
    });
    asArray(data.units).forEach((unit, index) => {
      if (!unit || typeof unit !== "object") errors.push(`units[${index}] must be an object.`);
      if (!unit?.id || !unit?.factionId || !unit?.name) errors.push(`units[${index}] requires id, factionId and name.`);
      if (unit?.stats && typeof unit.stats !== "object") errors.push(`units[${index}].stats must be an object when present.`);
      ["keywords", "equipment", "abilities", "aliases"].forEach(field => {
        if (unit?.[field] && !Array.isArray(unit[field])) errors.push(`units[${index}].${field} must be an array when present.`);
      });
    });
    asArray(data.mappings).forEach((mapping, index) => {
      if (!mapping?.officialUnitId || !mapping?.localUnitId) errors.push(`mappings[${index}] requires officialUnitId and localUnitId.`);
      if (mapping?.aliases && !Array.isArray(mapping.aliases)) errors.push(`mappings[${index}].aliases must be an array when present.`);
    });
  }
  return { valid: errors.length === 0, errors };
}

function saveOfficialData(data) {
  storage.set(OFFICIAL_DATA_KEY, data);
}

function render() {
  const route = location.hash.replace("#", "") || "home";
  const routes = {
    home: renderHome,
    rules: renderRules,
    armies: renderArmies,
    "heretic-legions": () => renderArmy("heretic-legions"),
    "trench-pilgrims": () => renderArmy("trench-pilgrims"),
    "new-antioch-proxy": () => renderArmy("new-antioch-proxy"),
    builder: renderBuilder,
    "scenario-generator": renderScenarioGenerator,
    "map-generator": renderMapGenerator,
    "roster-sheet": renderRosterSheet,
    tracker: renderTracker,
    "print-plan": renderPrintPlan,
    painting: renderPainting,
    campaign: renderCampaign,
    cheatsheet: renderCheatsheet,
    "official-layer": renderOfficialData,
    "official-data": renderOfficialData,
    glossary: renderGlossary
  };

  app.innerHTML = "";
  (routes[route] || renderHome)();
  normalizeSectionMarkup();
  highlightActiveNav(route);
  bindCommonEvents();
  renderCommandPalette();
  if (state.query) filterSearch(state.query);
  filterUnits();
  closeMobileSidebar();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function normalizeSectionMarkup() {
  $$(".section", app).forEach(section => section.classList.add("manual-section"));
  $$(".section-head", app).forEach(header => header.classList.add("section-heading"));
}

function highlightActiveNav(route) {
  const activeRoute = route === "official-data" ? "official-layer" : route;
  $$(".field-sidebar nav a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeRoute}`);
  });
}

function closeMobileSidebar() {
  if (window.innerWidth < 900) $("#sidebar")?.classList.remove("open");
}

function hero(title, subtitle, extra = "", options = {}) {
  const stamp = options.stamp || "CLASSIFIED FIELD DOSSIER";
  const secondary = options.secondary || "CARCASS FRONT INSPIRED";
  const plaque = options.plaque || "FRONT ARCHIVE / PERSONAL COPY";
  return `<section class="manual-section hero-section map-panel shell-hole diesel-panel rivet-frame ${options.gore ? "body-horror-panel blood-smear" : ""}">
    <div class="hero-inner paper-panel ${options.gore ? "body-horror-panel" : ""}">
      <div class="hero-stamps">
        <span class="blood-stamp">${stamp}</span>
        <span class="brass-plaque">${secondary}</span>
      </div>
      <div class="broken-cross" aria-hidden="true">✠</div>
      <p class="kicker">TRANSMISSION / ${plaque}</p>
      <h1>${title}</h1>
      <p>${subtitle}</p>
      ${extra}
      <div class="pipe-divider" aria-hidden="true"></div>
    </div>
  </section>`;
}

function warning(text, stamp = "INQUISITORIAL NOTE") {
  return `<div class="warning black-dossier body-horror-panel"><strong>${stamp}</strong><p>${text}</p></div>`;
}

function renderHome() {
  const rows = allRows();
  const checklist = storage.get("printChecklist", {});
  const summary = getPrintSummary(rows, checklist);
  const campaign = storage.get("campaign", defaultCampaign());
  const lastBattle = campaign.log && campaign.log.length ? campaign.log[0] : null;

  app.innerHTML = `
    <section id="dashboard" class="manual-section dashboard-section searchable" data-search="dashboard command board trench crusade rules armies print campaign playsheet front status warband">
      <div class="dashboard-grid">
      <article class="hero-dossier compact-hero paper-panel rivet-frame blood-smear">
        <div class="hero-stamps">
          <span class="blood-stamp">CLASSIFIED FIELD DOSSIER</span>
          <span class="brass-plaque">CARCASS FRONT INSPIRED / PERSONAL FIELD COPY</span>
        </div>
        <p class="kicker">TRANSMISSION / FRONT ARCHIVE / PERSONAL FIELD COPY</p>
        <h1>TRENCH<br>CRUSADE</h1>
        <h2>FIELD MANUAL SK</h2>
        <p class="home-lead">Slovenský osobný frontový manuál pre pravidlá, armády, tlač, maľovanie a kampaň. Prvý pohľad je pracovný mission board, nie prázdna divadelná scéna.</p>
        <div class="hero-actions compact-actions">
          <a class="btn" href="#rules">Otvoriť pravidlá</a>
          <a class="btn ghost" href="#armies">Warband dossiers</a>
          <a class="btn ghost" href="#scenario-generator">Scenarios</a>
          <a class="btn ghost" href="#map-generator">Battlefield Map</a>
          <a class="btn ghost" href="#print-plan">Field workshop</a>
          <a class="btn ghost" href="#official-layer">Official layer</a>
          <a class="btn ghost" href="#cheatsheet">Playsheet</a>
        </div>
        <div class="broken-cross" aria-hidden="true">✠</div>
      </article>

        <aside class="front-status-panel command-card black-dossier rivet-frame">
          <span class="ammo-label">FRONT STATUS</span>
          <h3>Command board</h3>
          <div class="command-row"><b>${summary.percent}%</b><span>completion</span></div>
          <p>${rows.length} modelov · ${summary.stageCounts.Support} supported · ${summary.stageCounts.Print} printed · ${summary.stageCounts.Paint} painted · ${summary.stageCounts.Base} based</p>
          <div class="mini-progress"><span style="width:${summary.percent}%"></span></div>
        </aside>

        <aside class="quick-actions-panel command-card body-horror-panel black-dossier">
          <span class="gore-stamp">CAMPAIGN LEDGER</span>
          <h3>${campaign.name || "Unnamed campaign"}</h3>
          <p><b>Games:</b> ${campaign.games || 0} · <b>Wins:</b> ${campaign.wins || 0} · <b>Losses:</b> ${campaign.losses || 0}</p>
          <p class="typewriter-note">${lastBattle ? `Last report: ${escapeHtml(lastBattle.result)} vs ${escapeHtml(lastBattle.opponent || "Unknown")}` : "No battle report recorded yet."}</p>
          <div class="quick-command-grid">
            <a href="#rules">Rules</a>
            <a href="#armies">Armies</a>
            <a href="#builder">Builder</a>
            <a href="#scenario-generator">Scenarios</a>
            <a href="#map-generator">Maps</a>
            <a href="#tracker">Tracker</a>
            <a href="#roster-sheet">Print roster</a>
            <a href="#rules" data-open-palette="true">Palette</a>
            <a href="#print-plan">Workshop</a>
            <a href="#campaign">Ledger</a>
            <a href="#official-layer">Official</a>
          </div>
        </aside>

        <div class="warband-summary-grid" aria-label="Front Command Board">
        ${armies.map(missionArmyCard).join("")}
        ${dashboardCommandCard("Print Progress", "#print-plan", `${summary.percent}% manufactorum completion`, "Support, print, wash, cure, prime, paint and base.")}
        ${dashboardCommandCard("Campaign Ledger", "#campaign", `${campaign.games || 0} games recorded`, lastBattle ? `Last report: ${escapeHtml(lastBattle.result)} vs ${escapeHtml(lastBattle.opponent || "Unknown")}` : "No battle report recorded yet.")}
        ${dashboardCommandCard("Warband Builder", "#builder", `${validateBuilderRoster(getBuilderRoster()).total} / ${getBuilderRoster().budget} ducats`, "Build roster units, variants and local battlekit selections.")}
        ${dashboardCommandCard("Scenario Generator", "#scenario-generator", `${scenarioCatalog().length} official scenarios`, "Generate deployment, scoring, deeds and page refs.")}
        ${dashboardCommandCard("Visual Battlefield", "#map-generator", `${terrainArchetypeCatalog().length} battlefield archetypes`, "Generate a seeded SVG terrain map with markers and deployment overlays.")}
        ${dashboardCommandCard("In-Game Tracker", "#tracker", `Round ${getTrackerBattle(trackerActiveRoster()).round}`, "Track activations, wounds, conditions and battle notes.")}
        ${dashboardCommandCard("Roster Print Sheet", "#roster-sheet", "A4 / Letter ready", "Print the active roster without navigation or builder controls.")}
        ${dashboardCommandCard("Quick Reference", "#cheatsheet", "A4 playsheet", "Readable table aid for setup, activation, combat, injury and morale.")}
        ${dashboardCommandCard("Official Layer", "#official-layer", `${officialSummary().mappedLocalUnits} local matches`, "Private hardcoded official references with PDF page refs.")}
        </div>
      </div>
    </section>

    ${warning("Toto nie je náhrada oficiálneho rulebooku. Presné staty, point costs a wording schopností doplň z aktuálnych oficiálnych pravidiel. Web je rýchla slovenská pomôcka pri stole.", "DO NOT OPEN WITHOUT RULEBOOK")}

    <section id="quick-reference" class="manual-section quick-reference-board paper-panel">
      <div class="section-heading section-head split-head">
        <div>
          <span class="field-label">QUICK DEPLOYMENT LINKS</span>
          <h2>Rýchle vstupy pri stole</h2>
          <p>Klikateľné časti, ktoré budeš reálne používať počas hry alebo pri printovaní.</p>
        </div>
        <span class="flesh-tag">FIELD COPY</span>
      </div>
      <div class="quick-grid">
        ${quickLink("Základy hry", "#rules", "Warband, objektívy, aktivácie.")}
        ${quickLink("Combat", "#rules", "Streľba, melee, cover.")}
        ${quickLink("Injury & morale", "#rules", "Statusy, panic, rout.")}
        ${quickLink("Field workshop", "#print-plan", "Support, print, wash, cure, paint.")}
        ${quickLink("Warband builder", "#builder", "Units, battlekit, saves and roster export.")}
        ${quickLink("Scenario generator", "#scenario-generator", "Deployment, scoring, deeds and page refs.")}
        ${quickLink("Visual battlefield", "#map-generator", "SVG terrain map, markers, deployment and export.")}
        ${quickLink("In-game tracker", "#tracker", "Round, activations, wounds and notes.")}
        ${quickLink("Print active roster", "#roster-sheet", "Low-ink roster sheet for the table.")}
        ${quickLink("Campaign ledger", "#campaign", "Ducats, casualties, battle log.")}
        ${quickLink("Official layer", "#official-layer", "Private official references, rule summaries and coverage.")}
        <a class="quick-card classified-card rivet-frame" href="#rules" data-open-palette="true"><span class="ammo-label">FIELD COPY</span><strong>Command palette</strong><span>Ctrl/Cmd+K search for rules and actions.</span></a>
        ${quickLink("Playsheet", "#cheatsheet", "Jedna stránka pri stole.")}
      </div>
    </section>`;
}

function dashboardCommandCard(title, href, stat, desc) {
  return `<article class="mission-card classified-card diesel-card">
    <span class="ammo-label">FRONT COMMAND BOARD</span>
    <h3>${title}</h3>
    <div class="mission-stat"><b>${stat}</b></div>
    <p>${desc}</p>
    <a class="btn small ghost" href="${href}">Open file</a>
  </article>`;
}

function missionArmyCard(army) {
  const meta = armyMeta(army.id);
  return `<article class="mission-card classified-card ${army.id === "heretic-legions" ? "body-horror-panel" : ""} ${army.id === "new-antioch-proxy" ? "diesel-card" : ""}">
    <span class="${army.id === "heretic-legions" ? "gore-stamp" : "blood-stamp"}">${meta.label}</span>
    <h3>${army.name}</h3>
    <p>${army.subtitle}</p>
    <div class="mission-stat"><b>${modelCount(army)}</b><span>models ready for dossier</span></div>
    <p>${army.playstyle}</p>
    <a class="btn small ghost" href="#${army.id}">Open dossier</a>
  </article>`;
}

function quickLink(title, href, desc) {
  return `<a class="quick-card classified-card rivet-frame" href="${href}">
    <span class="ammo-label">FIELD COPY</span>
    <strong>${title}</strong>
    <span>${desc}</span>
  </a>`;
}

function armyCard(army) {
  const meta = armyMeta(army.id);
  return `<article class="army-card dossier-card paper-panel ${army.accent} ${meta.cardClass}">
    <div class="army-top">
      <span class="${army.id === "heretic-legions" ? "gore-stamp" : "blood-stamp"}">${meta.label}</span>
      ${badge(`${modelCount(army)} models`)}
    </div>
    <div class="dirty-portrait" aria-hidden="true"><span>${meta.symbol}</span></div>
    <h3>${army.name}</h3>
    <h4>${army.subtitle}</h4>
    <p>${army.theme}</p>
    <p><b>Battlefield doctrine:</b> ${army.playstyle}</p>
    <div class="manifest"><b>Unit manifest:</b> ${army.units.map(unit => `${unit.count}x ${unit.name}`).join(" · ")}</div>
    <div class="stitch-divider" aria-hidden="true"></div>
    <p class="typewriter-note"><b>Commander note:</b> ${meta.note}</p>
    <a class="btn small" href="#${army.id}">Otvoriť dossier</a>
  </article>`;
}

function armyMeta(id) {
  return {
    "heretic-legions": {
      label: "FALLEN DOSSIER",
      symbol: "☠",
      cardClass: "body-horror-panel blood-smear",
      note: "Kontaminované aktíva. Použi tlak, body-horror threaty a support iba vtedy, keď otvoríš lane."
    },
    "trench-pilgrims": {
      label: "FAITHFUL PROCESSION",
      symbol: "✟",
      cardClass: "",
      note: "Púť vyhráva priestorom, telami a vierou. Nepremieňaj ju na hlúpy duel."
    },
    "new-antioch-proxy": {
      label: "PROXY FIELD REGIMENT",
      symbol: "⚙",
      cardClass: "diesel-card rivet-frame",
      note: "Disciplinovaný regiment. Heavy gun drží lane, Field-Knights trestajú chyby."
    }
  }[id];
}

function renderRules() {
  app.innerHTML = hero("RULES FIELD REFERENCE", "Zhrnutie a vysvetlenie pravidiel po slovensky. Vlastnými slovami, prakticky, bez kopírovania rulebooku.", "", { secondary: "FIELD PROCEDURES" })
    + `<section class="section filters black-dossier rivet-frame">
        <span class="archive-label">SEARCH FIELD ARCHIVE</span>
        <input id="ruleSearch" class="search wide" type="search" placeholder="Filtrovať kapitoly, príklady, statusy…" value="${state.query}">
        <button class="btn small" id="expandAll">Rozbaliť všetko</button>
        <button class="btn small ghost" id="collapseAll">Zbaliť všetko</button>
      </section>`
    + `<section class="section rules-list">${rules.map((rule, index) => rulePanel(rule, index)).join("")}</section>`;
}

function roman(index) {
  return ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][index] || index + 1;
}

function rulePanel(rule, index) {
  const officialRule = findOfficialRule(rule);
  return `<article class="rule-panel searchable classified-card rivet-frame ${rule.title.toLowerCase().includes("zran") ? "body-horror-panel" : ""}" data-search="${[rule.title, rule.intro, JSON.stringify(rule), officialRuleSearchTerms(officialRule)].join(" ").toLowerCase()}">
    <button class="rule-toggle chapter-header" aria-expanded="false">
      <span>CHAPTER ${roman(index)}</span>
      <strong>${rule.title}</strong>
      <em>OPEN FILE</em>
    </button>
    <div class="rule-content paper-panel ${rule.title.toLowerCase().includes("zran") ? "blood-smear" : ""}">
      <p class="lead typewriter-note">${rule.intro}</p>
      ${rule.timeline ? `<ol class="timeline map-panel">${rule.timeline.map(item => `<li>${item}</li>`).join("")}</ol>` : ""}
      ${rule.steps ? `<div class="steps procedure">${rule.steps.map((step, number) => `<div><b>${number + 1}</b><span>${step}</span></div>`).join("")}</div>` : ""}
      ${rule.actions ? `<div class="card-grid">${rule.actions.map(action => `<div class="info-card"><span class="field-label">FIELD NOTE</span><h3>${action.name}</h3><p><b>Kedy:</b> ${action.when}</p><p><b>Príklad:</b> ${action.example}</p></div>`).join("")}</div>` : ""}
      ${rule.statuses ? `<div class="card-grid">${rule.statuses.map(status => `<div class="info-card status body-horror-panel"><span class="gore-stamp">STATUS FILE</span><h3>${status.name}</h3><p><b>Čo znamená:</b> ${status.meaning}</p><p><b>Ako vznikne:</b> ${status.source}</p><p><b>Ako sa odstráni:</b> ${status.remove}</p><p><b>Pamätaj:</b> ${status.remember}</p></div>`).join("")}</div>` : ""}
      ${rule.equipment ? `<div class="card-grid">${rule.equipment.map(eq => `<div class="info-card diesel-card rivet-frame"><span class="brass-plaque">ARMORY</span><h3>${eq.type}</h3><p><b>Na čo:</b> ${eq.use}</p><p><b>Plus:</b> ${eq.pros}</p><p><b>Mínus:</b> ${eq.cons}</p></div>`).join("")}</div>` : ""}
      ${rule.blocks ? `<div class="card-grid">${rule.blocks.map(block => `<div class="info-card"><span class="field-label">DISPATCH</span><h3>${block.title}</h3><p>${block.text}</p></div>`).join("")}</div>` : ""}
      ${rule.diagram ? `<pre class="diagram map-panel">${rule.diagram}</pre>` : ""}
      ${rule.examples ? `<div class="example-box typewriter-note"><b>EXAMPLE / COMMON MISTAKES</b><ul>${rule.examples.map(item => `<li>${item}</li>`).join("")}</ul></div>` : ""}
      ${officialRuleBlock(rule) || placeholder()}
    </div>
  </article>`;
}

function renderArmies() {
  app.innerHTML = hero("WARBAND DOSSIERS", "Databáza troch force profilov s jednotkami, rolami, taktikou a maľovaním.", "", { secondary: "UNIT MANIFEST" })
    + `<section class="section filters black-dossier rivet-frame">
        <select id="armyFilter"><option value="all">Všetky armády</option>${armies.map(army => `<option value="${army.id}" ${state.armyFilter === army.id ? "selected" : ""}>${army.name}</option>`).join("")}</select>
        <select id="unitFilter"><option value="all">Všetky role</option><option value="leader" ${state.unitFilter === "leader" ? "selected" : ""}>Leader</option><option value="troop" ${state.unitFilter === "troop" ? "selected" : ""}>Troop</option><option value="elite" ${state.unitFilter === "elite" ? "selected" : ""}>Elite</option><option value="heavy" ${state.unitFilter === "heavy" ? "selected" : ""}>Heavy</option><option value="support" ${state.unitFilter === "support" ? "selected" : ""}>Support</option><option value="monster" ${state.unitFilter === "monster" ? "selected" : ""}>Monster</option></select>
        <select id="officialFilter"><option value="all" ${state.officialFilter === "all" ? "selected" : ""}>Show all official data states</option><option value="loaded" ${state.officialFilter === "loaded" ? "selected" : ""}>Official data loaded only</option><option value="missing" ${state.officialFilter === "missing" ? "selected" : ""}>Missing official data only</option></select>
      </section>`
    + `<section class="section"><div class="army-grid">${armies.map(armyCard).join("")}</div></section>`
    + `<section class="section"><div class="unit-grid" id="allUnits">${armies.flatMap(army => army.units.map(unit => unitCard(unit, army))).join("")}</div></section>`;
}

function renderArmy(id) {
  const army = armies.find(item => item.id === id) || armies[0];
  const meta = armyMeta(army.id);
  app.innerHTML = hero(
    army.name,
    `${army.subtitle} · ${army.theme}`,
    `<div class="hero-actions">${badge(army.factionType, army.accent)} ${badge(`Modelov: ${modelCount(army)}`)}</div>`,
    { gore: army.id === "heretic-legions", secondary: meta.label }
  )
  + `<section class="section two-col">
      <div class="panel ledger-page ${army.id === "new-antioch-proxy" ? "diesel-card rivet-frame" : ""} ${army.id === "heretic-legions" ? "body-horror-panel blood-smear" : ""}">
        <span class="${army.id === "heretic-legions" ? "gore-stamp" : "blood-stamp"}">${meta.label}</span>
        <h2>Ako hrať</h2>
        <p>${army.playstyle}</p>
        <div class="battle-tip"><b>Prvý plán hry</b><p>${armyTips(army.id)}</p></div>
        ${armyDoctrine(army.id)}
      </div>
      <div class="panel paper-panel ${army.id === "new-antioch-proxy" ? "oil-stain" : ""}">
        <span class="field-label">FIRST GAME LIST</span>
        <h2>Deployment manifest</h2>
        <ul>${army.firstGame.map(item => `<li>${item}</li>`).join("")}</ul>
        <h3>Čo dotlačiť neskôr</h3>
        <p>${armyExtraPrint(army.id)}</p>
        <div class="surgical-note">Field note: pred hrou jasne oznám proxy mapping a používaj aktuálne oficiálne profily.</div>
      </div>
    </section>`
  + `<section class="section">
      <div class="section-head">
        <span class="blood-stamp">UNIT FILES</span>
        <h2>Battlefield asset cards</h2>
        <p>Staty a presné pravidlá doplň z oficiálneho profilu. Karty sú pre rýchle pochopenie role.</p>
      </div>
      <div class="unit-grid">${army.units.map(unit => unitCard(unit, army)).join("")}</div>
    </section>`;
}

function armyTips(id) {
  return {
    "heretic-legions": "War Wolf je pressure piece, nie samovražedný pes. Najprv cez Trooperov zober priestor a kryt, Witch/Chorister nech narušia súperov plán, Death Commando nech loví priority target. Potom až tlač veľký threat.",
    "trench-pilgrims": "Vyhrávaj cez objective a telá. Pútnici držia body, prisoners sú obetovateľné brzdy, Shrine Anchorite je stredový anchor. Castigator používaj ako kontrolu a pressure, nie ako osamelého hrdinu.",
    "new-antioch-proxy": "Hraj disciplinovanú WW1 formáciu. Freemen v kryte, Heavy gun na lane control, Field-Knights ako protiútok alebo armored push, Barber Surgeon za drahými kusmi a Clergy pri modeli, ktorý nesmie zlyhať."
  }[id];
}

function armyExtraPrint(id) {
  return {
    "heretic-legions": "Extra Anointed varianty a pár ďalších Trooperov, až keď budeš vedieť, či chceš viac heavy alebo board control.",
    "trench-pilgrims": "Stigmatic Nuns ako ďalší creepy religious threat a pár extra pútnikov/prisoners na scenáre s viac telami.",
    "new-antioch-proxy": "Melee Field-Knights alebo ďalší command/standard bearer, aby proxy New Antioch pôsobila ešte viac ako samostatný regiment."
  }[id];
}

function armyDoctrine(id) {
  const notes = {
    "heretic-legions": [
      "Čo držať vzadu: Artillery Witch a Chorister.",
      "Čo tlačiť dopredu: Trooperi do krytu, War Wolf až po otvorení línie.",
      "Čo chrániť: Priest/leader a support kusy.",
      "Ako používať cover: War Wolf nech vidí cieľ až vtedy, keď vie zaútočiť.",
      "Častá chyba: veľké monštrum vystaviť v prvom kole bez dôvodu."
    ],
    "trench-pilgrims": [
      "Čo držať vzadu: War Prophet/Communicant podľa role.",
      "Čo tlačiť dopredu: lacnejšie telá na objective a blokovanie lane.",
      "Čo chrániť: Shrine Anchorite pred focused fire.",
      "Ako používať cover: pútnici musia prežiť dosť dlho na scoring.",
      "Častá chyba: hrať Pilgrims ako čistú kill-army."
    ],
    "new-antioch-proxy": [
      "Čo držať vzadu: Barber Surgeon a Clergy support.",
      "Čo tlačiť dopredu: Freemen v kryte, Field-Knights ako tvrdá druhá línia.",
      "Čo chrániť: Heavy gun a Officer.",
      "Ako používať cover: lane control, nie otvorený pochod cez stred.",
      "Častá chyba: Ace/Officer hrá ako samovrah namiesto velenia."
    ]
  }[id];
  return `<div class="doctrine-grid">${notes.map(note => `<div class="typewriter-note">${note}</div>`).join("")}</div>`;
}

function unitCard(unit, army) {
  const favs = storage.get("favoriteUnits", {});
  const isFav = !!favs[unit.id];
  const serial = `${armyPrefix(army.id)}-${String(army.units.findIndex(item => item.id === unit.id) + 1).padStart(3, "0")}`;
  const icon = armyMeta(army.id).symbol;
  const official = findOfficialUnit(unit, army);
  const searchTerms = [unit.name, unit.role, unit.description, unit.tactics, army.name, officialSearchTerms(official)].join(" ").toLowerCase();
  return `<article class="unit-card unit-file searchable ${army.accent} ${army.id === "heretic-legions" ? "body-horror-panel blood-smear" : ""} ${army.id === "new-antioch-proxy" ? "diesel-card rivet-frame" : ""}" data-army="${army.id}" data-type="${unit.type}" data-official="${official ? "loaded" : "missing"}" data-search="${searchTerms}">
    <div class="unit-image dirty-portrait" aria-hidden="true"><span>${icon}</span></div>
    <div class="unit-head">
      <div>
        <span class="${army.id === "heretic-legions" ? "gore-stamp" : "blood-stamp"}">${serial} / UNIT FILE</span>
        <span class="unit-army">${army.name}</span>
        <h3>${unit.name}</h3>
      </div>
      <button class="fav ${isFav ? "on" : ""}" data-fav="${unit.id}" title="Obľúbená jednotka">★</button>
    </div>
    <div class="unit-meta">${badge(`${unit.count}x`)} ${badge(unit.type)} ${badge(unit.role)}</div>
    <p>${unit.description}</p>
    <h4>Battlefield function</h4><p>${unit.role}</p>
    <details open><summary>How to use</summary><p>${unit.tactics}</p></details>
    <details><summary>Strengths</summary><ul>${unit.strengths.map(item => `<li>${item}</li>`).join("")}</ul></details>
    <details><summary>Weaknesses</summary><ul>${unit.weaknesses.map(item => `<li>${item}</li>`).join("")}</ul></details>
    <details><summary>Painting notes</summary><p>${unit.paintingNotes}</p></details>
    ${unit.proxyFor ? `<div class="proxy-box typewriter-note"><b>Proxy mapping:</b> ${unit.proxyFor}</div>` : ""}
    ${official ? officialBlock(unit, army) : placeholder()}
    <p class="field-note">Field note: verify exact profile before game.</p>
  </article>`;
}

function renderBuilder() {
  const store = getBuilderStore();
  const roster = getBuilderRoster();
  const validation = validateBuilderRoster(roster);
  const units = validation.units;
  const filteredUnits = units.filter(unit => {
    const categoryOk = state.builderCategory === "all" || unit.builder.category === state.builderCategory;
    return categoryOk;
  });

  app.innerHTML = `<section class="manual-section builder-route searchable" data-search="warband builder roster faction budget ducats official layer">
    <div class="builder-command black-dossier rivet-frame">
      <div>
        <span class="blood-stamp">ROSTER TOOL / CAMPAIGN DESK V2</span>
        <h1>Warband Builder</h1>
        <p>Build units, variants and local battlekit selections. Unknown official item costs stay marked as needs official data.</p>
      </div>
      <div class="builder-command-status ${validation.valid ? "valid" : "invalid"}">
        <b>${validation.valid ? "LEGAL CORE" : "CHECK ROSTER"}</b>
        <span>${validation.total} / ${validation.budget} ducats</span>
        <small>${validation.errorCount} errors / ${validation.warningCount} warnings</small>
      </div>
    </div>

    <section class="builder-controls black-dossier rivet-frame">
      <label>Active roster<select id="builderRosterSelect">${store.rosters.map(saved => `<option value="${escapeHtml(saved.id)}" ${saved.id === roster.id ? "selected" : ""}>${escapeHtml(saved.name)} - ${escapeHtml(builderFactionName(saved.factionId))} - ${saved.budget}d</option>`).join("")}</select></label>
      <label>Roster name<input id="builderRosterName" value="${escapeHtml(roster.name)}"></label>
      <label>Faction<select id="builderFaction">${BUILDER_FACTIONS.map(faction => `<option value="${faction.id}" ${roster.factionId === faction.id ? "selected" : ""}>${faction.name}</option>`).join("")}</select></label>
      <label>Budget<input id="builderBudget" type="number" min="1" step="10" value="${escapeHtml(roster.budget)}"></label>
      <div class="builder-actions">
        <button class="btn ghost" type="button" id="builderNewRoster">New roster</button>
        <button class="btn ghost" type="button" id="builderDuplicateRoster">Duplicate</button>
        <button class="btn ghost danger" type="button" id="builderDeleteRoster">Delete</button>
        <button class="btn" type="button" id="builderSaveRoster">Save roster</button>
        <button class="btn ghost" type="button" id="builderExportJson">Export JSON</button>
        <label class="btn ghost file-action" for="builderImportJson">Import JSON</label>
        <input id="builderImportJson" type="file" accept="application/json,.json" hidden>
        <button class="btn ghost" type="button" id="builderExportRoster">Copy text</button>
        <button class="btn ghost" type="button" id="builderPrintRoster">Print sheet</button>
      </div>
    </section>

    ${builderMessage()}

    ${units.length ? "" : `<section class="section warning-stripe builder-warning"><b>Builder needs private official data layer with builder metadata.</b><span>Open the private build with bundled official data in data.js or add builder metadata to imported official data.</span></section>`}

    <section class="builder-layout">
      <div class="builder-pool black-dossier rivet-frame">
        <div class="section-head split-head">
          <div>
            <span class="field-label">AVAILABLE UNITS</span>
            <h2>${escapeHtml(builderFactionName(roster.factionId))}</h2>
            <p><span id="builderPoolCount">${filteredUnits.length}</span> shown / ${units.length} available. Battlekit cost is included when official cost data exists.</p>
          </div>
        </div>
        <div class="builder-filters">
          <input id="builderSearch" class="search wide" type="search" placeholder="Search units, keywords, category..." value="${escapeHtml(state.builderSearch)}">
          <select id="builderCategory">
            <option value="all" ${state.builderCategory === "all" ? "selected" : ""}>All categories</option>
            ${BUILDER_CATEGORIES.map(category => `<option value="${category}" ${state.builderCategory === category ? "selected" : ""}>${category}</option>`).join("")}
          </select>
          <button class="btn small ghost" id="builderClearSearch" type="button">Clear</button>
        </div>
        <div class="builder-unit-grid">
          ${filteredUnits.map(unit => builderUnitCard(unit, roster)).join("")}
          <div class="builder-empty paper-panel" id="builderSearchEmpty" ${filteredUnits.length ? "hidden" : ""}>No units match this filter.</div>
        </div>
      </div>

      <aside class="builder-roster-panel paper-panel rivet-frame" id="builderRosterPrint">
        ${builderRosterPanel(roster, validation)}
        ${builderValidationPanel(validation)}
        ${builderExportPanel()}
      </aside>
    </section>
  </section>`;
}

function builderMessage() {
  if (!state.builderMessage) return "";
  return `<div class="import-message ${state.builderMessage.type}">${escapeHtml(state.builderMessage.text)}</div>`;
}

function builderUnitCard(unit, roster) {
  const count = builderUnitCount(unit, roster);
  const atMax = builderAtMax(unit, roster);
  const options = builderCostOptions(unit);
  const keywords = asArray(unit.keywords).slice(0, 6).map(keyword => `<span>${escapeHtml(keyword)}</span>`).join("");
  const variantControl = options.length ? `<label class="builder-variant">Variant<select data-builder-variant="${escapeHtml(builderUnitId(unit))}">${options.map(option => `<option value="${escapeHtml(option.id)}">${escapeHtml(option.label)} - ${option.cost}</option>`).join("")}</select></label>` : "";
  const searchTerms = [unit.name, unit.sourcePage, unit.builder.category, ...asArray(unit.aliases), ...asArray(unit.keywords)].join(" ").toLowerCase();

  return `<article class="builder-unit-card" data-builder-card="${escapeHtml(builderUnitId(unit))}" data-search="${escapeHtml(searchTerms)}">
    <div class="builder-unit-top">
      <div>
        <span class="field-label">${escapeHtml(unit.builder.category)}</span>
        <h3>${escapeHtml(unit.name)}</h3>
      </div>
      <b>${escapeHtml(builderCostLabel(unit))}</b>
    </div>
    <div class="builder-unit-meta">
      ${badge(`limit ${builderLimitLabel(unit)}`)}
      ${badge(unit.baseSize || "base ?")}
      ${badge(unit.sourcePage || "page ?")}
      ${badge(`in roster ${count}`)}
    </div>
    ${keywords ? `<div class="official-chip-list builder-keywords"><p>${keywords}</p></div>` : ""}
    ${variantControl}
    <button class="btn small" type="button" data-builder-add="${escapeHtml(builderUnitId(unit))}" ${atMax ? "disabled" : ""}>+ Add</button>
  </article>`;
}

function builderRosterPanel(roster, validation) {
  return `<div class="builder-roster-head">
    <span class="blood-stamp">CURRENT ROSTER</span>
    <h2>${escapeHtml(roster.name || "Unnamed roster")}</h2>
    <p>${escapeHtml(builderFactionName(roster.factionId))} / updated ${escapeHtml(new Date(roster.updatedAt).toLocaleString())}</p>
  </div>
  <div class="builder-totals">
    <div><b>Total</b><span>${validation.total}</span></div>
    <div><b>Budget</b><span>${validation.budget}</span></div>
    <div class="${validation.remaining < 0 ? "over" : ""}"><b>${validation.remaining < 0 ? "Over" : "Remaining"}</b><span>${Math.abs(validation.remaining)}</span></div>
    <div><b>Models</b><span>${validation.modelCount}</span></div>
    <div><b>Units</b><span>${validation.unitCount}</span></div>
    <div class="${validation.warningCount ? "over" : ""}"><b>Warnings</b><span>${validation.warningCount}</span></div>
  </div>
  <label class="builder-roster-notes">Roster notes<textarea id="builderRosterNotes" rows="3" placeholder="Campaign notes, stash reminders, opponent notes...">${escapeHtml(roster.notes || "")}</textarea></label>
  <div class="builder-roster-list">
    ${asArray(roster.units).map((unit, index) => builderRosterRow(unit, index, roster)).join("") || `<div class="builder-empty">No units selected yet.</div>`}
  </div>`;
}

function builderRosterRow(rosterUnit, index, roster) {
  const profile = rosterUnitProfile(rosterUnit);
  const variant = profile ? builderVariant(profile, rosterUnit.selectedCostOptionId) : null;
  const options = profile ? builderCostOptions(profile) : [];
  const costs = rosterUnitCostBreakdown(rosterUnit);
  const sourcePage = profile?.sourcePage ? ` / ${profile.sourcePage}` : "";
  const variantControl = options.length ? `<label>Cost variant<select data-builder-unit-variant="${escapeHtml(rosterUnit.id)}">${options.map(option => `<option value="${escapeHtml(option.id)}" ${option.id === rosterUnit.selectedCostOptionId ? "selected" : ""}>${escapeHtml(option.label)} - ${option.cost} ducats</option>`).join("")}</select></label>` : "";
  return `<details class="builder-roster-row builder-unit-editor" data-roster-unit="${escapeHtml(rosterUnit.id)}" open>
    <summary>
      <span>
        <b>${index + 1}. ${escapeHtml(profile?.name || rosterUnit.name || rosterUnit.profileId)}</b>
        <small>${escapeHtml(variant?.label || profile?.builder?.category || "base")}${escapeHtml(sourcePage)}</small>
      </span>
      <strong>${costs.total}</strong>
    </summary>
    <div class="builder-unit-edit-grid">
      ${variantControl}
      <label>Qty<input type="number" min="1" step="1" value="${escapeHtml(rosterUnit.quantity)}" data-builder-unit-quantity="${escapeHtml(rosterUnit.id)}"></label>
      <div class="builder-cost-breakdown">
        <b>Cost breakdown</b>
        <span>Base ${costs.base} + weapons ${costs.weapons} + equipment ${costs.equipment} + upgrades ${costs.upgrades}</span>
      </div>
      ${BATTLEKIT_TYPES.map(type => builderBattlekitSection(rosterUnit, type, roster)).join("")}
      <label class="builder-unit-notes">Notes<textarea rows="2" data-builder-unit-notes="${escapeHtml(rosterUnit.id)}" placeholder="Unit notes...">${escapeHtml(rosterUnit.notes || "")}</textarea></label>
      <button class="btn small danger" type="button" data-builder-remove-unit="${escapeHtml(rosterUnit.id)}">Remove unit</button>
    </div>
  </details>`;
}

function battlekitCostLabel(item) {
  if (item.needsOfficialData) return "cost TBD";
  if (item.currency === "glory") return `${item.cost} glory`;
  return `${item.cost} ducats`;
}

function battlekitOptionLabel(item) {
  const page = item.sourcePage ? ` / ${item.sourcePage}` : "";
  const restriction = asArray(item.restrictions)[0] ? ` / ${asArray(item.restrictions)[0]}` : "";
  return `${item.name} - ${battlekitCostLabel(item)}${restriction}${page}`;
}

function builderBattlekitSection(rosterUnit, type, roster) {
  const selected = selectedBattlekitItems(rosterUnit, type.id);
  const available = battlekitItemsForUnit(rosterUnit, type.itemType, roster).filter(item => !selected.some(chosen => chosen.id === item.id));
  const permission = profileBattlekitPermission(rosterUnit);
  const emptyOption = permission.canUse ? `No confirmed ${type.label.toLowerCase()} available` : "No armoury access for this profile";
  return `<div class="builder-kit-section">
    <div class="builder-kit-head">
      <b>${escapeHtml(type.label)}</b>
      <span>${selected.length} selected</span>
    </div>
    <div class="builder-kit-selected">
      ${selected.map(item => `<span class="builder-kit-chip ${item.needsOfficialData ? "needs-data" : ""}">${escapeHtml(item.name)} <small>${escapeHtml(battlekitCostLabel(item))}</small><button type="button" aria-label="Remove ${escapeHtml(item.name)}" data-builder-remove-kit="${escapeHtml(rosterUnit.id)}" data-kit-collection="${escapeHtml(type.id)}" data-kit-id="${escapeHtml(item.id)}" onclick="return window.handleBuilderRemoveKitClick ? window.handleBuilderRemoveKitClick(this, event) : false;">x</button></span>`).join("") || `<em>No ${escapeHtml(type.label.toLowerCase())} selected.</em>`}
    </div>
    <div class="builder-kit-add">
      <select data-builder-kit-select="${escapeHtml(rosterUnit.id)}" data-kit-collection="${escapeHtml(type.id)}" ${available.length ? "" : "disabled"}>
        ${available.map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(battlekitOptionLabel(item))}</option>`).join("") || `<option>${escapeHtml(emptyOption)}</option>`}
      </select>
      <button class="btn small ghost" type="button" data-builder-add-kit="${escapeHtml(rosterUnit.id)}" data-kit-collection="${escapeHtml(type.id)}" onclick="return window.handleBuilderAddKitClick ? window.handleBuilderAddKitClick(this, event) : false;" ${available.length ? "" : "disabled"}>Add</button>
    </div>
  </div>`;
}

function builderValidationPanel(validation) {
  const rows = [
    ...validation.errors.map(text => ({ type: "error", text })),
    ...validation.warnings.map(text => ({ type: "warning", text })),
    ...validation.info.map(text => ({ type: "info", text }))
  ];
  return `<section class="builder-validation ${validation.valid ? "valid" : "invalid"}">
    <div>
      <span class="${validation.valid ? "brass-plaque" : "blood-stamp"}">${validation.valid ? "VALID" : "INVALID"}</span>
      <h3>Validation</h3>
    </div>
    <ul>${(rows.length ? rows : [{ type: "info", text: "Valid roster" }]).map(item => `<li class="${escapeHtml(item.type)}"><b>${escapeHtml(item.type)}</b> ${escapeHtml(item.text)}</li>`).join("")}</ul>
  </section>`;
}

function builderExportPanel() {
  if (!state.builderExportText) return "";
  return `<section class="builder-export">
    <div class="section-head split-head">
      <div>
        <span class="field-label">TEXT EXPORT</span>
        <h3>Copy roster</h3>
      </div>
      <button class="btn small ghost" id="builderCopyExport" type="button">Copy</button>
    </div>
    <textarea id="builderExportText" rows="12" readonly>${escapeHtml(state.builderExportText)}</textarea>
  </section>`;
}

function scenarioMessage() {
  if (!state.scenarioMessage) return "";
  return `<div class="import-message ${state.scenarioMessage.type}">${escapeHtml(state.scenarioMessage.text)}</div>`;
}

function scenarioListBlock(title, items = []) {
  const list = asArray(items).filter(Boolean);
  return `<article class="scenario-detail-block">
    <b>${escapeHtml(title)}</b>
    ${list.length ? `<ul>${list.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : `<p>-</p>`}
  </article>`;
}

function scenarioHeroFacts(scenario) {
  return `<div class="scenario-facts">
    <div><b>Source</b><span>${escapeHtml(scenario.sourcePage || "-")}</span></div>
    <div><b>Battlefield</b><span>${escapeHtml(asArray(scenario.battlefield).join(" / ") || "-")}</span></div>
    <div><b>Length</b><span>${escapeHtml(scenario.gameLength || "-")}</span></div>
    <div><b>Deeds</b><span>${asArray(scenario.gloriousDeeds).length}</span></div>
  </div>`;
}

function renderScenarioGenerator() {
  const scenarios = scenarioCatalog();
  const scenario = ensureScenarioState();
  if (!scenarios.length || !scenario) {
    app.innerHTML = hero("Scenario Generator", "Private scenario data is not loaded in the active official layer.", "", { secondary: "OFFICIAL DATA REQUIRED" })
      + `<section class="section warning-stripe builder-warning"><b>No scenario catalog found.</b><span>Open the private build with bundled data.js scenario layer.</span></section>`;
    return;
  }

  app.innerHTML = `<section class="manual-section generator-route searchable" data-search="scenario generator scenarios objectives victory glorious deeds deployment official rulebook">
    <div class="builder-command black-dossier rivet-frame">
      <div>
        <span class="blood-stamp">MISSION BRIEF / DIGITAL RULEBOOK</span>
        <h1>Scenario Generator</h1>
        <p>Generate a short table brief from official scenario facts: battlefield, setup, deployment, scoring and page refs. Exact wording stays in the PDF.</p>
      </div>
      <div class="builder-command-status valid">
        <b>${scenarios.length} SCENARIOS</b>
        <span>${escapeHtml(scenario.name)}</span>
        <small>${escapeHtml(scenario.sourcePage || "Digital Rulebook")}</small>
      </div>
    </div>

    <section class="generator-controls black-dossier rivet-frame">
      <label>Seed<input id="scenarioSeed" value="${escapeHtml(state.scenarioSeed)}" placeholder="scenario seed"></label>
      <label>Scenario<select id="scenarioSelect">
        ${scenarios.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === scenario.id ? "selected" : ""}>${escapeHtml(item.name)} / ${escapeHtml(item.sourcePage || "")}</option>`).join("")}
      </select></label>
      <label class="generator-check"><input id="scenarioLockScenario" type="checkbox" ${state.scenarioLockScenario ? "checked" : ""}> Lock current scenario</label>
      <div class="builder-actions">
        <button class="btn" type="button" id="generateScenario">Generate</button>
        <button class="btn ghost" type="button" id="rerollScenario">Reroll seed</button>
        <button class="btn ghost" type="button" id="copyScenarioBrief">Copy brief</button>
        <button class="btn ghost" type="button" id="printScenarioBrief">Print</button>
      </div>
    </section>

    ${scenarioMessage()}

    <section class="scenario-layout" id="scenarioPrintArea">
      <article class="scenario-card paper-panel rivet-frame">
        <div class="section-head split-head">
          <div>
            <span class="field-label">ACTIVE SCENARIO</span>
            <h2>${escapeHtml(scenario.name)}</h2>
            <p>${escapeHtml(scenario.summary || "Short official scenario summary.")}</p>
          </div>
          <span class="flesh-tag">${escapeHtml(scenario.sourcePage || "PDF")}</span>
        </div>
        ${scenarioHeroFacts(scenario)}
        <div class="scenario-sections">
          ${scenarioListBlock("Setup / markers", scenario.setup)}
          ${scenarioListBlock("Deployment", scenario.deployment)}
          ${scenarioListBlock("Special rules", scenario.specialRules)}
          ${scenarioListBlock("Victory points", scenario.victory)}
          ${scenarioListBlock("Glorious Deeds", scenario.gloriousDeeds)}
          ${scenarioListBlock("Table notes", scenario.notes)}
        </div>
      </article>

      <aside class="scenario-sidebar paper-panel rivet-frame">
        <span class="field-label">SCENARIO INDEX</span>
        <div class="scenario-index-list">
          ${scenarios.map(item => `<button class="${item.id === scenario.id ? "active" : ""}" type="button" data-scenario-open="${escapeHtml(item.id)}"><b>${escapeHtml(item.name)}</b><span>${escapeHtml(item.sourcePage || "")}</span></button>`).join("")}
        </div>
      </aside>
    </section>
  </section>`;
}

function mapMessage(text, type = "success") {
  state.mapMessage = { type, text };
}

function svgNumber(value) {
  return Number(value || 0).toFixed(2).replace(/\.00$/, "");
}

function svgGrid(board) {
  if (!state.mapShowGrid) return "";
  const lines = [];
  for (let x = 1; x < board.width; x += 1) {
    const major = x % 6 === 0;
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${board.height}" class="${major ? "grid-major" : "grid-minor"}" />`);
  }
  for (let y = 1; y < board.height; y += 1) {
    const major = y % 6 === 0;
    lines.push(`<line x1="0" y1="${y}" x2="${board.width}" y2="${y}" class="${major ? "grid-major" : "grid-minor"}" />`);
  }
  return `<g class="battlefield-grid">${lines.join("")}</g>`;
}

function svgDeploymentZones(map) {
  if (!state.mapShowDeployment) return "";
  return `<g class="deployment-layer">${asArray(map.deploymentZones).map(zone => {
    const tone = zone.tone === "b" ? "deployment-b" : "deployment-a";
    return `<g class="${tone}">
      <rect x="${svgNumber(zone.x)}" y="${svgNumber(zone.y)}" width="${svgNumber(zone.width)}" height="${svgNumber(zone.height)}" />
      ${state.mapShowLabels ? `<text x="${svgNumber(Number(zone.x) + Number(zone.width) / 2)}" y="${svgNumber(Number(zone.y) + Number(zone.height) / 2)}">${escapeHtml(zone.label || "Deployment")}</text>` : ""}
    </g>`;
  }).join("")}</g>`;
}

function terrainTransform(piece) {
  if (piece.visualType === "trench" && piece.x1 !== undefined) return "";
  return `transform="translate(${svgNumber(piece.x)} ${svgNumber(piece.y)}) rotate(${svgNumber(piece.rotation)})"`;
}

function terrainLabel(piece) {
  if (!state.mapShowLabels) return "";
  const x = piece.visualType === "trench" && piece.x1 !== undefined ? piece.x : 0;
  const y = piece.visualType === "trench" && piece.x1 !== undefined ? piece.y - 1.7 : 0;
  return `<text class="terrain-label" x="${svgNumber(x)}" y="${svgNumber(y)}">${escapeHtml(piece.label || piece.name)}</text>`;
}

function irregularPolygon(width, height, seed = "") {
  const random = seededRandom(seed);
  const points = [
    [-width / 2 + randRange(random, -0.5, 0.8), -height / 2 + randRange(random, -0.5, 0.8)],
    [width * 0.1 + randRange(random, -0.7, 0.7), -height / 2 + randRange(random, -0.5, 0.5)],
    [width / 2 + randRange(random, -0.8, 0.5), -height * 0.15 + randRange(random, -0.6, 0.6)],
    [width / 2 + randRange(random, -0.8, 0.5), height / 2 + randRange(random, -0.8, 0.5)],
    [-width * 0.2 + randRange(random, -0.7, 0.7), height / 2 + randRange(random, -0.5, 0.8)],
    [-width / 2 + randRange(random, -0.5, 0.8), height * 0.1 + randRange(random, -0.6, 0.6)]
  ];
  return points.map(point => `${svgNumber(point[0])},${svgNumber(point[1])}`).join(" ");
}

function svgTerrainPiece(piece) {
  const selected = piece.id === state.selectedMapPieceId ? " selected" : "";
  const locked = piece.locked ? " locked" : "";
  const label = terrainLabel(piece);
  const common = `class="terrain-piece terrain-${escapeHtml(piece.visualType)}${selected}${locked}" data-map-piece="${escapeHtml(piece.id)}"`;
  if (piece.visualType === "trench" && piece.x1 !== undefined) {
    const dx = piece.x2 - piece.x1;
    const dy = piece.y2 - piece.y1;
    const length = Math.hypot(dx, dy);
    const ticks = Array.from({ length: Math.max(3, Math.floor(length / 2.2)) }, (_, index) => {
      const t = (index + 0.5) / Math.max(1, Math.floor(length / 2.2));
      const x = piece.x1 + dx * t;
      const y = piece.y1 + dy * t;
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      const tx = Math.cos(angle) * 0.75;
      const ty = Math.sin(angle) * 0.75;
      return `<line x1="${svgNumber(x - tx)}" y1="${svgNumber(y - ty)}" x2="${svgNumber(x + tx)}" y2="${svgNumber(y + ty)}" />`;
    }).join("");
    return `<g ${common}>
      <line class="trench-shadow" x1="${svgNumber(piece.x1)}" y1="${svgNumber(piece.y1)}" x2="${svgNumber(piece.x2)}" y2="${svgNumber(piece.y2)}" />
      <line class="trench-core" x1="${svgNumber(piece.x1)}" y1="${svgNumber(piece.y1)}" x2="${svgNumber(piece.x2)}" y2="${svgNumber(piece.y2)}" />
      <g class="trench-ticks">${ticks}</g>
      ${label}
    </g>`;
  }
  const w = Number(piece.width || 4);
  const h = Number(piece.height || 4);
  const transform = terrainTransform(piece);
  let body = "";
  if (piece.visualType === "ruin-building") {
    body = `<polygon points="${irregularPolygon(w, h, piece.id)}" />
      <line x1="${svgNumber(-w / 2 + 0.8)}" y1="${svgNumber(-h / 2 + 1)}" x2="${svgNumber(w / 2 - 1)}" y2="${svgNumber(-h / 2 + 1.4)}" />
      <line x1="${svgNumber(-w / 2 + 1.2)}" y1="${svgNumber(h / 2 - 1)}" x2="${svgNumber(w / 2 - 1.4)}" y2="${svgNumber(h / 2 - 1.2)}" />
      <rect x="${svgNumber(-w * 0.12)}" y="${svgNumber(-h * 0.16)}" width="${svgNumber(w * 0.24)}" height="${svgNumber(h * 0.32)}" />`;
  } else if (piece.visualType === "ruin-corner") {
    body = `<path d="M ${svgNumber(-w / 2)} ${svgNumber(-h / 2)} L ${svgNumber(w / 2)} ${svgNumber(-h / 2)} M ${svgNumber(-w / 2)} ${svgNumber(-h / 2)} L ${svgNumber(-w / 2)} ${svgNumber(h / 2)}" />
      <line x1="${svgNumber(-w / 2 + 1.2)}" y1="${svgNumber(-h / 2 + 1.1)}" x2="${svgNumber(w / 2 - 1.1)}" y2="${svgNumber(-h / 2 + 1.1)}" />
      <circle cx="${svgNumber(-w / 2 + 0.7)}" cy="${svgNumber(-h / 2 + 0.8)}" r=".45" />`;
  } else if (piece.visualType === "hill") {
    body = `<ellipse cx="0" cy="0" rx="${svgNumber(w / 2)}" ry="${svgNumber(h / 2)}" />
      <ellipse cx="0" cy="0" rx="${svgNumber(w * 0.34)}" ry="${svgNumber(h * 0.32)}" />
      <ellipse cx="0" cy="0" rx="${svgNumber(w * 0.18)}" ry="${svgNumber(h * 0.16)}" />`;
  } else if (piece.visualType === "danger") {
    body = `<polygon points="${irregularPolygon(w, h, `${piece.id}-danger`)}" />
      <path d="M ${svgNumber(-w / 2 + 0.8)} ${svgNumber(-h / 4)} C ${svgNumber(-w / 4)} ${svgNumber(-h / 2)} ${svgNumber(w / 4)} ${svgNumber(h / 2)} ${svgNumber(w / 2 - 0.8)} ${svgNumber(h / 4)}" />
      <path d="M ${svgNumber(-w / 2 + 0.8)} ${svgNumber(h / 4)} C ${svgNumber(-w / 4)} ${svgNumber(h / 2)} ${svgNumber(w / 4)} ${svgNumber(-h / 2)} ${svgNumber(w / 2 - 0.8)} ${svgNumber(-h / 4)}" />
      <text x="0" y=".45">!</text>`;
  } else if (piece.visualType === "difficult") {
    body = `<polygon points="${irregularPolygon(w, h, `${piece.id}-mud`)}" />
      <circle cx="${svgNumber(-w * 0.18)}" cy="${svgNumber(-h * 0.08)}" r="${svgNumber(Math.min(w, h) * 0.16)}" />
      <circle cx="${svgNumber(w * 0.2)}" cy="${svgNumber(h * 0.12)}" r="${svgNumber(Math.min(w, h) * 0.12)}" />
      <circle cx="${svgNumber(w * 0.08)}" cy="${svgNumber(-h * 0.22)}" r="${svgNumber(Math.min(w, h) * 0.09)}" />`;
  } else if (piece.visualType === "landmark") {
    body = `<circle cx="0" cy="0" r="${svgNumber(Math.min(w, h) / 2)}" />
      <path d="M 0 ${svgNumber(-h * 0.34)} L ${svgNumber(w * 0.18)} ${svgNumber(h * 0.14)} L ${svgNumber(-w * 0.25)} ${svgNumber(-h * 0.12)} L ${svgNumber(w * 0.25)} ${svgNumber(-h * 0.12)} L ${svgNumber(-w * 0.18)} ${svgNumber(h * 0.14)} Z" />
      <line x1="0" y1="${svgNumber(-h * 0.35)}" x2="0" y2="${svgNumber(h * 0.36)}" />`;
  } else {
    body = `<rect x="${svgNumber(-w / 2)}" y="${svgNumber(-h / 2)}" width="${svgNumber(w)}" height="${svgNumber(h)}" />`;
  }
  return `<g ${common} ${transform}>
    ${body}
    ${label}
  </g>`;
}

function svgMarker(marker) {
  const label = state.mapShowLabels ? `<text x="${svgNumber(marker.x)}" y="${svgNumber(marker.y + 2.6)}">${escapeHtml(marker.label || marker.type || "Marker")}</text>` : "";
  if (marker.type === "area" || marker.type === "train") {
    return `<g class="battlefield-marker marker-${escapeHtml(marker.type)}">
      <rect x="${svgNumber(marker.x)}" y="${svgNumber(marker.y)}" width="${svgNumber(marker.width || 6)}" height="${svgNumber(marker.height || 6)}" />
      ${state.mapShowLabels ? `<text x="${svgNumber(marker.x + (marker.width || 6) / 2)}" y="${svgNumber(marker.y + (marker.height || 6) / 2)}">${escapeHtml(marker.label || marker.type)}</text>` : ""}
    </g>`;
  }
  return `<g class="battlefield-marker marker-${escapeHtml(marker.type || "objective")}">
    <circle cx="${svgNumber(marker.x)}" cy="${svgNumber(marker.y)}" r="1.45" />
    <path d="M ${svgNumber(marker.x - 2.1)} ${svgNumber(marker.y)} L ${svgNumber(marker.x + 2.1)} ${svgNumber(marker.y)} M ${svgNumber(marker.x)} ${svgNumber(marker.y - 2.1)} L ${svgNumber(marker.x)} ${svgNumber(marker.y + 2.1)}" />
    ${label}
  </g>`;
}

function battlefieldSvg(map) {
  const board = map.board;
  return `<svg id="battlefieldSvg" class="battlefield-svg ${state.mapPrintSafe ? "print-safe" : ""}" viewBox="0 0 ${svgNumber(board.width)} ${svgNumber(board.height)}" role="img" aria-label="${escapeHtml(map.scenarioName)} battlefield map" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="paperGrid" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M 4 0 L 0 0 0 4" fill="none" stroke="rgba(54,39,25,.14)" stroke-width=".12" />
      </pattern>
    </defs>
    <rect class="battlefield-paper" x="0" y="0" width="${svgNumber(board.width)}" height="${svgNumber(board.height)}" />
    <rect class="battlefield-pattern" x="0" y="0" width="${svgNumber(board.width)}" height="${svgNumber(board.height)}" />
    ${svgGrid(board)}
    ${svgDeploymentZones(map)}
    <g class="terrain-layer">${asArray(map.pieces).map(svgTerrainPiece).join("")}</g>
    ${state.mapShowMarkers ? `<g class="marker-layer">${asArray(map.markers).map(svgMarker).join("")}</g>` : ""}
    <rect class="battlefield-border" x="0" y="0" width="${svgNumber(board.width)}" height="${svgNumber(board.height)}" />
  </svg>`;
}

function renderBattlefieldLegend(map) {
  const types = new Map();
  asArray(map.pieces).forEach(piece => {
    if (!types.has(piece.visualType)) types.set(piece.visualType, piece);
  });
  return `<div class="battlefield-legend">
    ${[...types.values()].map(piece => `<span><i class="legend-swatch terrain-${escapeHtml(piece.visualType)}"></i>${escapeHtml(piece.label || piece.name)}</span>`).join("")}
    ${state.mapShowMarkers && map.markers.length ? `<span><i class="legend-swatch marker-objective"></i>Markers</span>` : ""}
  </div>`;
}

function renderMapPieceDetail(piece) {
  if (!piece) return `<article class="map-piece-detail"><b>No terrain selected</b></article>`;
  return `<article class="map-piece-detail">
    <div class="map-piece-detail-head">
      <span class="field-label">${escapeHtml(piece.locked ? "LOCKED TERRAIN" : "TERRAIN DETAIL")}</span>
      <b>${escapeHtml(piece.name)}</b>
    </div>
    <p>${escapeHtml(piece.description || piece.placementNote || "")}</p>
    <div class="scenario-facts compact">
      <div><b>Type</b><span>${escapeHtml(piece.label || piece.type)}</span></div>
      <div><b>Size</b><span>${escapeHtml(`${piece.width || "-"} x ${piece.height || "-"}`)}</span></div>
      <div><b>Source</b><span>${escapeHtml(piece.sourcePage || "-")}</span></div>
      <div><b>Position</b><span>${escapeHtml(`${piece.x}, ${piece.y}`)}</span></div>
    </div>
    <small>${escapeHtml(piece.gameplayNote || "Use exact terrain rules from the official PDF.")}</small>
    <div class="tile-actions">
      <button class="btn small ghost" type="button" data-map-lock="${escapeHtml(piece.id)}">${piece.locked ? "Unlock" : "Lock"}</button>
      <button class="btn small ghost" type="button" data-map-reroll="${escapeHtml(piece.id)}">Reroll</button>
    </div>
  </article>`;
}

function renderMapTerrainList(map) {
  return `<div class="map-terrain-list">
    ${asArray(map.pieces).map(piece => `<button class="${piece.id === state.selectedMapPieceId ? "active" : ""}" type="button" data-map-select="${escapeHtml(piece.id)}">
      <b>${escapeHtml(piece.name)}</b>
      <span>${escapeHtml(piece.label || piece.type)} / ${escapeHtml(piece.sourcePage || "-")}</span>
    </button>`).join("")}
  </div>`;
}

function renderMapGenerator() {
  const archetypes = terrainArchetypeCatalog();
  const scenarios = scenarioCatalog();
  if (!archetypes.length) {
    app.innerHTML = hero("Visual Battlefield Generator", "Private terrain archetype data is not loaded in the active official layer.", "", { secondary: "OFFICIAL DATA REQUIRED" })
      + `<section class="section warning-stripe builder-warning"><b>No terrain archetypes found.</b><span>Open the private build with bundled data.js terrain layer.</span></section>`;
    return;
  }
  const ensured = ensureMapState();
  const scenario = ensured.scenario;
  const allowed = allowedArchetypesForScenario(scenario);
  const availableArchetypes = archetypes.filter(item => allowed.includes(item.id));
  const map = generateMapFromState(false);
  const archetype = mapArchetypeById(state.mapArchetype);
  const selectedPiece = selectedMapPiece(map);

  app.innerHTML = `<section class="manual-section generator-route searchable" data-search="map generator terrain battlefield archetype no man's land decimated ruins trench lines">
    <div class="builder-command black-dossier rivet-frame">
      <div>
        <span class="blood-stamp">BATTLEFIELD SKETCH / SVG MAP</span>
        <h1>Visual Battlefield Generator</h1>
        <p>Seeded top-down SVG battlefield with terrain pieces, deployment overlays, scenario markers and page references. Use the PDF for exact wording and final table calls.</p>
      </div>
      <div class="builder-command-status valid">
        <b>${escapeHtml(archetype?.name || "Terrain")}</b>
        <span>${escapeHtml(map?.scenarioName || "Scenario")}</span>
        <small>${escapeHtml(mapDensityLabel(state.mapDensity))} / ${escapeHtml(map?.board?.width || 48)}x${escapeHtml(map?.board?.height || 48)}</small>
      </div>
    </div>

    <section class="generator-controls black-dossier rivet-frame">
      <label>Scenario<select id="mapScenario">
        ${scenarios.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === state.mapScenarioId ? "selected" : ""}>${escapeHtml(item.name)} / ${escapeHtml(item.sourcePage || "")}</option>`).join("")}
      </select></label>
      <label>Seed<input id="mapSeed" value="${escapeHtml(state.mapSeed)}" placeholder="map seed"></label>
      <label>Archetype<select id="mapArchetype">
        ${availableArchetypes.map(item => `<option value="${escapeHtml(item.id)}" ${item.id === state.mapArchetype ? "selected" : ""}>${escapeHtml(item.name)} / ${escapeHtml(item.sourcePage || "")}</option>`).join("")}
      </select></label>
      <label>Density<select id="mapDensity">
        ${["sparse", "standard", "dense"].map(value => `<option value="${value}" ${state.mapDensity === value ? "selected" : ""}>${mapDensityLabel(value)}</option>`).join("")}
      </select></label>
      <label class="generator-check"><input id="mapShowGrid" type="checkbox" ${state.mapShowGrid ? "checked" : ""}> Show inch grid</label>
      <label class="generator-check"><input id="mapShowLabels" type="checkbox" ${state.mapShowLabels ? "checked" : ""}> Show labels</label>
      <label class="generator-check"><input id="mapShowDeployment" type="checkbox" ${state.mapShowDeployment ? "checked" : ""}> Deployment zones</label>
      <label class="generator-check"><input id="mapShowMarkers" type="checkbox" ${state.mapShowMarkers ? "checked" : ""}> Objectives / markers</label>
      <label class="generator-check"><input id="mapPrintSafe" type="checkbox" ${state.mapPrintSafe ? "checked" : ""}> Print-safe mode</label>
      <div class="builder-actions">
        <button class="btn" type="button" id="generateMap">Generate battlefield</button>
        <button class="btn ghost" type="button" id="rerollMap">Reroll terrain</button>
        <button class="btn ghost" type="button" id="rerollMapMarkers">Reroll objectives/markers</button>
        <button class="btn ghost" type="button" id="lockAllMapTerrain">Lock all terrain</button>
        <button class="btn ghost" type="button" id="unlockAllMapTerrain">Unlock all</button>
        <button class="btn ghost" type="button" id="copyMapBrief">Copy map</button>
        <button class="btn ghost" type="button" id="exportMapSvg">Export SVG</button>
        <button class="btn ghost" type="button" id="printMapBrief">Print</button>
      </div>
    </section>

    ${state.mapMessage ? `<div class="import-message ${state.mapMessage.type}">${escapeHtml(state.mapMessage.text)}</div>` : ""}

    <section class="visual-map-layout" id="mapPrintArea">
      <div class="battlefield-map-panel paper-panel rivet-frame">
        <div class="battlefield-map-head">
          <div>
            <span class="field-label">SVG BATTLEFIELD</span>
            <h2>${escapeHtml(map.scenarioName)}</h2>
          </div>
          <span class="flesh-tag">${map.needsOfficialData ? "VERIFY PDF MAP" : "STRUCTURED OVERLAY"}</span>
        </div>
        <div class="battlefield-svg-wrap">${battlefieldSvg(map)}</div>
        ${renderBattlefieldLegend(map)}
      </div>
      <aside class="map-notes visual-map-sidebar paper-panel rivet-frame">
        <span class="field-label">OFFICIAL SETUP NOTES</span>
        <h2>${escapeHtml(archetype?.name || "Battlefield")}</h2>
        <p>${escapeHtml(archetype?.summary || "")}</p>
        <ul>${asArray(archetype?.setupNotes).map(note => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
        ${asArray(map.markerPlacementNotes).length ? `<h3>Markers</h3><ul>${map.markerPlacementNotes.map(note => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
        ${asArray(map.deploymentNotes).length ? `<h3>Deployment</h3><ul>${map.deploymentNotes.map(note => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
        <div class="official-chip-list"><p>${asArray(archetype?.terrainTypes).map(type => `<span>${escapeHtml(type.name)}</span>`).join("")}</p></div>
        ${renderMapPieceDetail(selectedPiece)}
        ${renderMapTerrainList(map)}
      </aside>
    </section>
  </section>`;
}

function exportCurrentMapSvg() {
  const svg = $("#battlefieldSvg");
  if (!svg) {
    mapMessage("No SVG map is available to export.", "error");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
    return;
  }
  const serialized = new XMLSerializer().serializeToString(svg);
  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const map = generateMapFromState(false);
  link.href = url;
  link.download = `${normalizeKey(map?.scenarioName || "trench-battlefield")}-${normalizeKey(map?.seed || "seed")}.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  mapMessage("SVG export started.");
  renderMapGenerator();
  normalizeSectionMarkup();
  bindCommonEvents();
}

function exportBuilderRosterJson(roster = getBuilderRoster()) {
  const blob = new Blob([JSON.stringify(roster, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${normalizeKey(roster.name || "trench-roster") || "trench-roster"}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importBuilderRosterJsonFile(file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      const imported = parsed?.version === 2 && Array.isArray(parsed.rosters)
        ? sanitizeBuilderStore(parsed).rosters
        : [sanitizeBuilderRoster(parsed)];
      const store = getBuilderStore();
      imported.forEach(roster => {
        if (store.rosters.some(existing => existing.id === roster.id)) roster.id = builderEntryId("roster");
        roster.updatedAt = isoNow();
        store.rosters.push(roster);
        store.activeRosterId = roster.id;
      });
      persistBuilderStore();
      state.builderExportText = "";
      state.builderMessage = { type: "success", text: `Imported ${imported.length} roster file${imported.length === 1 ? "" : "s"}.` };
      refreshBuilder();
    } catch (error) {
      state.builderMessage = { type: "error", text: `Roster import failed: ${error.message}` };
      refreshBuilder();
    }
  });
  reader.addEventListener("error", () => {
    state.builderMessage = { type: "error", text: "Roster import failed: browser could not read the file." };
    refreshBuilder();
  });
  reader.readAsText(file);
}

function handleBuilderAddKit(button) {
  const roster = getBuilderRoster();
  const rosterUnit = roster.units.find(unit => unit.id === button.dataset.builderAddKit);
  const collection = button.dataset.kitCollection;
  const select = $$("[data-builder-kit-select]").find(input => input.dataset.builderKitSelect === button.dataset.builderAddKit && input.dataset.kitCollection === collection);
  if (!rosterUnit || !collection || !select?.value) return false;
  const current = sanitizeItemIds(rosterUnit[collection]);
  rosterUnit[collection] = current.includes(select.value) ? current : [...current, select.value];
  state.builderExportText = "";
  touchBuilderRoster(roster);
  refreshBuilder();
  return true;
}

function handleBuilderRemoveKit(button) {
  const roster = getBuilderRoster();
  const rosterUnit = roster.units.find(unit => unit.id === button.dataset.builderRemoveKit);
  const collection = button.dataset.kitCollection;
  if (!rosterUnit || !collection) return false;
  rosterUnit[collection] = sanitizeItemIds(rosterUnit[collection]).filter(itemId => itemId !== button.dataset.kitId);
  state.builderExportText = "";
  touchBuilderRoster(roster);
  refreshBuilder();
  return true;
}

function refreshBuilder() {
  renderBuilder();
  normalizeSectionMarkup();
  bindCommonEvents();
  applyBuilderPoolFilter();
  if (state.query) filterSearch(state.query);
}

function applyBuilderPoolFilter() {
  const query = state.builderSearch.toLowerCase().trim();
  const cards = $$(".builder-unit-card");
  let visible = 0;
  cards.forEach(card => {
    const match = !query || card.dataset.search.includes(query);
    card.hidden = !match;
    if (match) visible += 1;
  });
  const count = $("#builderPoolCount");
  if (count) count.textContent = String(visible);
  const empty = $("#builderSearchEmpty");
  if (empty && cards.length) empty.hidden = visible !== 0;
}

function renderRosterSheet() {
  const roster = getBuilderRoster();
  const validation = validateBuilderRoster(roster);
  const exportedAt = new Date().toLocaleString();
  app.innerHTML = `<section class="manual-section roster-sheet-route searchable" data-search="roster sheet print battle notes campaign notes">
    <div class="section-head split-head print-toolbar">
      <div>
        <span class="blood-stamp">PRINT SHEET</span>
        <h1>${escapeHtml(roster.name || "Unnamed roster")}</h1>
        <p>${escapeHtml(builderFactionName(roster.factionId))} / exported ${escapeHtml(exportedAt)}</p>
      </div>
      <div class="builder-actions">
        <a class="btn ghost" href="#builder">Back to builder</a>
        <button class="btn ghost" id="copyRosterSheetText" type="button">Copy roster text</button>
        <button class="btn" id="printRosterSheet" type="button">Print</button>
      </div>
    </div>
    <article class="roster-print-sheet ledger-page" id="rosterSheetPrint">
      <header class="roster-sheet-header">
        <div>
          <span class="field-label">TRENCH CRUSADE / FIELD MANUAL SK</span>
          <h2>${escapeHtml(roster.name || "Unnamed roster")}</h2>
          <p>${escapeHtml(builderFactionName(roster.factionId))}</p>
        </div>
        <div class="roster-sheet-stats">
          <span><b>Budget</b>${validation.budget}</span>
          <span><b>Total</b>${validation.total}</span>
          <span><b>Remaining</b>${validation.remaining}</span>
          <span><b>Models</b>${validation.modelCount}</span>
        </div>
      </header>
      <section class="roster-sheet-units">
        ${asArray(roster.units).map((unit, index) => rosterSheetUnit(unit, index)).join("") || `<p>No units selected.</p>`}
      </section>
      <section class="roster-sheet-notes">
        <div><b>Campaign notes</b><p>${escapeHtml(roster.notes || " ")}</p></div>
        <div><b>Battle notes</b><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></div>
      </section>
      <footer class="roster-sheet-footer">
        <span>Exported ${escapeHtml(exportedAt)}</span>
        <span>Verify exact official wording in the official PDFs.</span>
      </footer>
    </article>
  </section>`;
}

function rosterSheetUnit(rosterUnit, index) {
  const profile = rosterUnitProfile(rosterUnit);
  const variant = profile ? builderVariant(profile, rosterUnit.selectedCostOptionId) : null;
  const costs = rosterUnitCostBreakdown(rosterUnit);
  const tags = [
    profile?.builder?.category,
    profile?.baseSize,
    profile?.sourcePage,
    ...asArray(profile?.keywords).slice(0, 6)
  ].filter(Boolean);
  return `<article class="roster-sheet-unit">
    <div class="roster-sheet-unit-head">
      <h3>${index + 1}. ${escapeHtml(profile?.name || rosterUnit.name || rosterUnit.profileId)}</h3>
      <strong>${costs.total} ducats</strong>
    </div>
    <p class="typewriter-note">${escapeHtml(variant?.label || "Base profile")} / base ${costs.base} + weapons ${costs.weapons} + equipment ${costs.equipment} + upgrades ${costs.upgrades}</p>
    <div class="roster-sheet-kit">
      ${rosterSheetKitLine("Weapons", selectedBattlekitItems(rosterUnit, "weapons"))}
      ${rosterSheetKitLine("Equipment", selectedBattlekitItems(rosterUnit, "equipment"))}
      ${rosterSheetKitLine("Upgrades", selectedBattlekitItems(rosterUnit, "upgrades"))}
    </div>
    <p class="roster-sheet-tags">${tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("") || "<span>No tags</span>"}</p>
    <p><b>Notes:</b> ${escapeHtml(rosterUnit.notes || " ")}</p>
    <div class="roster-sheet-track">
      <span>Wounds: ____</span>
      <span>Conditions: ____________________</span>
      <span>Activated: [ ]</span>
      <span>Casualty: [ ]</span>
    </div>
  </article>`;
}

function rosterSheetKitLine(label, items) {
  return `<p><b>${escapeHtml(label)}:</b> ${items.length ? items.map(item => `${escapeHtml(item.name)}${item.needsOfficialData ? " (needs official data)" : ` (${item.cost})`}`).join(", ") : "none"}</p>`;
}

function defaultTrackerStore() {
  return {
    version: 1,
    activeRosterId: getBuilderStore().activeRosterId,
    battles: []
  };
}

function sanitizeTrackerStore(raw) {
  if (!raw || typeof raw !== "object") return defaultTrackerStore();
  return {
    version: 1,
    activeRosterId: raw.activeRosterId || getBuilderStore().activeRosterId,
    battles: asArray(raw.battles).map(battle => ({
      id: String(battle.id || builderEntryId("battle")),
      rosterId: String(battle.rosterId || raw.activeRosterId || getBuilderStore().activeRosterId),
      name: String(battle.name || "Battle 1"),
      createdAt: battle.createdAt || isoNow(),
      updatedAt: battle.updatedAt || isoNow(),
      round: Math.max(1, Number(battle.round || 1)),
      units: asArray(battle.units).map(unit => ({
        rosterUnitId: String(unit.rosterUnitId || ""),
        activated: unit.activated === true,
        wounds: Math.max(0, Number(unit.wounds || 0)),
        casualty: unit.casualty === true,
        conditions: sanitizeItemIds(unit.conditions),
        notes: String(unit.notes || ""),
        missing: unit.missing === true
      })).filter(unit => unit.rosterUnitId),
      notes: String(battle.notes || "")
    }))
  };
}

function getTrackerStore() {
  if (!state.trackerStore) state.trackerStore = sanitizeTrackerStore(storage.get(TRACKER_KEY, null));
  return state.trackerStore;
}

function persistTrackerStore() {
  const store = getTrackerStore();
  storage.set(TRACKER_KEY, store);
  return store;
}

function trackerActiveRoster() {
  const builderStore = getBuilderStore();
  const trackerStore = getTrackerStore();
  return builderStore.rosters.find(roster => roster.id === trackerStore.activeRosterId)
    || builderStore.rosters.find(roster => roster.id === builderStore.activeRosterId)
    || getBuilderRoster();
}

function defaultBattle(rosterId) {
  const now = isoNow();
  return {
    id: builderEntryId("battle"),
    rosterId,
    name: "Battle 1",
    createdAt: now,
    updatedAt: now,
    round: 1,
    units: [],
    notes: ""
  };
}

function getTrackerBattle(roster = trackerActiveRoster()) {
  const store = getTrackerStore();
  store.activeRosterId = roster.id;
  let battle = store.battles.find(item => item.rosterId === roster.id);
  if (!battle) {
    battle = defaultBattle(roster.id);
    store.battles.push(battle);
  }
  syncTrackerBattleUnits(battle, roster);
  persistTrackerStore();
  return battle;
}

function syncTrackerBattleUnits(battle, roster) {
  const currentIds = new Set(asArray(roster.units).map(unit => unit.id));
  asArray(roster.units).forEach(rosterUnit => {
    if (!battle.units.some(unit => unit.rosterUnitId === rosterUnit.id)) {
      battle.units.push({
        rosterUnitId: rosterUnit.id,
        activated: false,
        wounds: 0,
        casualty: false,
        conditions: [],
        notes: "",
        missing: false
      });
    }
  });
  battle.units.forEach(unit => {
    unit.missing = !currentIds.has(unit.rosterUnitId);
  });
  battle.updatedAt = isoNow();
}

function trackerUnitState(battle, rosterUnitId) {
  return battle.units.find(unit => unit.rosterUnitId === rosterUnitId) || null;
}

function renderTracker() {
  const builderStore = getBuilderStore();
  const roster = trackerActiveRoster();
  const store = getTrackerStore();
  store.activeRosterId = roster.id;
  const battle = getTrackerBattle(roster);
  const activeUnits = asArray(roster.units).map(rosterUnit => ({ rosterUnit, state: trackerUnitState(battle, rosterUnit.id) }));
  const missingUnits = battle.units.filter(unit => unit.missing);
  app.innerHTML = `<section class="manual-section tracker-route searchable" data-search="tracker round activation wounds conditions casualty battle notes">
    <div class="builder-command black-dossier rivet-frame">
      <div>
        <span class="blood-stamp">IN-GAME TRACKER</span>
        <h1>Tracker</h1>
        <p>Session state for activations, wounds, conditions and battle notes. It does not mutate roster build data.</p>
      </div>
      <div class="builder-command-status">
        <b>ROUND ${battle.round}</b>
        <span>${activeUnits.filter(item => item.state?.activated).length} / ${activeUnits.length} activated</span>
      </div>
    </div>
    ${trackerMessage()}
    <section class="tracker-controls black-dossier rivet-frame">
      <label>Roster<select id="trackerRosterSelect">${builderStore.rosters.map(saved => `<option value="${escapeHtml(saved.id)}" ${saved.id === roster.id ? "selected" : ""}>${escapeHtml(saved.name)} - ${escapeHtml(builderFactionName(saved.factionId))}</option>`).join("")}</select></label>
      <label>Battle name<input id="trackerBattleName" value="${escapeHtml(battle.name)}"></label>
      <div class="tracker-round">
        <button class="btn small ghost" type="button" id="trackerRoundDown">-</button>
        <strong>Round ${battle.round}</strong>
        <button class="btn small ghost" type="button" id="trackerRoundUp">+</button>
      </div>
      <div class="builder-actions">
        <button class="btn ghost" type="button" id="trackerResetActivations">Reset activations</button>
        <button class="btn ghost danger" type="button" id="trackerResetBattle">Reset battle</button>
      </div>
    </section>
    <section class="tracker-layout">
      <div class="tracker-unit-list">
        ${activeUnits.map(item => trackerUnitCard(item.rosterUnit, item.state)).join("") || `<div class="builder-empty paper-panel">No units in active roster. Open Builder and add units first.</div>`}
        ${missingUnits.length ? `<details class="tracker-missing paper-panel"><summary>Missing roster units (${missingUnits.length})</summary>${missingUnits.map(unit => `<p>${escapeHtml(unit.rosterUnitId)} was removed from the roster. Reset battle to clear it.</p>`).join("")}</details>` : ""}
      </div>
      <aside class="tracker-notes paper-panel rivet-frame">
        <span class="field-label">BATTLE NOTES</span>
        <textarea id="trackerBattleNotes" rows="12" placeholder="Scenario, VP, memorable mistakes...">${escapeHtml(battle.notes || "")}</textarea>
      </aside>
    </section>
  </section>`;
}

function trackerMessage() {
  if (!state.trackerMessage) return "";
  return `<div class="import-message ${state.trackerMessage.type}">${escapeHtml(state.trackerMessage.text)}</div>`;
}

function trackerUnitCard(rosterUnit, unitState) {
  const profile = rosterUnitProfile(rosterUnit);
  const costs = rosterUnitCostBreakdown(rosterUnit);
  const conditions = sanitizeItemIds(unitState?.conditions);
  return `<article class="tracker-unit-card paper-panel ${unitState?.casualty ? "casualty" : ""}" data-tracker-unit="${escapeHtml(rosterUnit.id)}">
    <div class="tracker-unit-head">
      <div>
        <span class="field-label">${escapeHtml(profile?.builder?.category || "unit")}</span>
        <h3>${escapeHtml(profile?.name || rosterUnit.name || rosterUnit.profileId)}</h3>
      </div>
      <strong>${costs.total}d</strong>
    </div>
    <div class="tracker-state-grid">
      <label class="toggle"><input type="checkbox" data-tracker-activated="${escapeHtml(rosterUnit.id)}" ${unitState?.activated ? "checked" : ""}> Activated</label>
      <label class="toggle"><input type="checkbox" data-tracker-casualty="${escapeHtml(rosterUnit.id)}" ${unitState?.casualty ? "checked" : ""}> Casualty</label>
      <div class="tracker-wounds">
        <button class="btn small ghost" type="button" data-tracker-wound-down="${escapeHtml(rosterUnit.id)}">-</button>
        <span>Wounds ${unitState?.wounds || 0}</span>
        <button class="btn small ghost" type="button" data-tracker-wound-up="${escapeHtml(rosterUnit.id)}">+</button>
      </div>
    </div>
    <div class="tracker-conditions">
      ${TRACKER_CONDITIONS.map(condition => `<button class="condition-chip ${conditions.includes(condition) ? "on" : ""}" type="button" data-tracker-condition="${escapeHtml(rosterUnit.id)}" data-condition="${escapeHtml(condition)}">${escapeHtml(condition)}</button>`).join("")}
    </div>
    <div class="tracker-custom-condition">
      <input data-tracker-custom-input="${escapeHtml(rosterUnit.id)}" placeholder="custom condition">
      <button class="btn small ghost" type="button" data-tracker-custom-add="${escapeHtml(rosterUnit.id)}">Add</button>
    </div>
    <textarea rows="2" data-tracker-unit-notes="${escapeHtml(rosterUnit.id)}" placeholder="Unit notes...">${escapeHtml(unitState?.notes || "")}</textarea>
  </article>`;
}

function commandPaletteBaseEntries() {
  const routeEntries = [
    ["Dashboard", "home", "route", "Open dashboard"],
    ["Rules", "rules", "route", "Open rules reference"],
    ["Armies", "armies", "route", "Open warband dossiers"],
    ["Warband Builder", "builder", "route", "Open builder"],
    ["Scenario Generator", "scenario-generator", "route", "Open scenario generator"],
    ["Visual Battlefield Generator", "map-generator", "route", "Open visual battlefield generator"],
    ["In-Game Tracker", "tracker", "route", "Open tracker"],
    ["Roster Print Sheet", "roster-sheet", "route", "Open active roster sheet"],
    ["Official Layer", "official-layer", "route", "Open official data coverage"],
    ["Playsheet", "cheatsheet", "route", "Open quick playsheet"]
  ].map(([title, value, type, subtitle]) => ({
    title,
    subtitle,
    type,
    source: "site",
    snippet: subtitle,
    action: { kind: "route", value }
  }));

  const actionEntries = [
    ["New roster", "Create a new roster draft", "new-roster"],
    ["Save roster", "Save active roster to localStorage", "save-roster"],
    ["Print roster", "Open printable roster sheet", "print-roster"],
    ["Export roster", "Generate copyable plain text roster", "export-roster"],
    ["Open tracker", "Open in-game tracker", "open-tracker"]
  ].map(([title, subtitle, value]) => ({
    title,
    subtitle,
    type: "action",
    source: "builder",
    snippet: subtitle,
    action: { kind: "action", value }
  }));

  return [...routeEntries, ...actionEntries];
}

function buildCommandPaletteIndex() {
  const entries = commandPaletteBaseEntries();
  rules.forEach(rule => entries.push({
    title: rule.title,
    subtitle: "Local SK rules reference",
    type: "rule",
    source: "data.js",
    snippet: rule.intro || "",
    action: { kind: "search-route", route: "rules", query: rule.title }
  }));
  asArray(getOfficialRules()?.sections).forEach(section => entries.push({
    title: section.title || section.id,
    subtitle: section.sourcePage || "Official rules summary",
    type: "rule",
    source: getOfficialRules()?.sourceName || "data.js bundled reference",
    snippet: section.summary || asArray(section.reminders).join(" "),
    action: { kind: "search-route", route: "rules", query: section.title || section.id }
  }));
  builderUnits().forEach(unit => entries.push({
    title: unit.name,
    subtitle: `${builderFactionName(unit.builder?.factionBuilderId)} / ${unit.builder?.category || "unit"}`,
    type: "unit",
    source: unit.sourcePage || "data.js bundled catalog",
    snippet: asArray(unit.keywords).join(", "),
    action: { kind: "builder-search", query: unit.name, factionId: unit.builder?.factionBuilderId }
  }));
  builderBattlekitCatalog().forEach(item => entries.push({
    title: item.name,
    subtitle: `${item.type}${item.subtype ? ` / ${item.subtype}` : ""} / ${battlekitCostLabel(item)}`,
    type: "item",
    source: item.source || "battlekit",
    snippet: [...asArray(item.rules), ...asArray(item.restrictions), item.sourcePage].filter(Boolean).join(" "),
    action: { kind: "builder-search", query: item.name }
  }));
  scenarioCatalog().forEach(scenario => entries.push({
    title: scenario.name,
    subtitle: scenario.sourcePage || "Scenario",
    type: "scenario",
    source: "data.js bundled scenario layer",
    snippet: [scenario.summary, ...asArray(scenario.battlefield), ...asArray(scenario.gloriousDeeds)].filter(Boolean).join(" "),
    action: { kind: "scenario-open", value: scenario.id }
  }));
  terrainArchetypeCatalog().forEach(archetype => entries.push({
    title: archetype.name,
    subtitle: archetype.sourcePage || "Terrain archetype",
    type: "map",
    source: "data.js bundled terrain layer",
    snippet: [archetype.summary, ...asArray(archetype.setupNotes)].filter(Boolean).join(" "),
    action: { kind: "map-open", value: archetype.id }
  }));
  return entries;
}

function commandPaletteSearch(query = "") {
  const q = normalizeKey(query);
  const terms = String(query || "").toLowerCase().trim();
  const entries = buildCommandPaletteIndex();
  if (!q && !terms) return entries.slice(0, 12);
  return entries
    .map(entry => {
      const haystack = [entry.title, entry.subtitle, entry.type, entry.source, entry.snippet].join(" ").toLowerCase();
      const keyHaystack = normalizeKey(haystack);
      const score = keyHaystack.includes(q) ? (keyHaystack.startsWith(q) ? 3 : 2) : haystack.includes(terms) ? 1 : 0;
      return { entry, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, 20)
    .map(item => item.entry);
}

function openCommandPalette(query = "") {
  state.commandPaletteOpen = true;
  state.commandPaletteQuery = query;
  state.commandPaletteIndex = 0;
  state.commandPaletteResults = commandPaletteSearch(query);
  renderCommandPalette();
}

function closeCommandPalette() {
  state.commandPaletteOpen = false;
  renderCommandPalette();
}

function renderCommandPalette() {
  let root = $("#commandPaletteRoot");
  if (!root) {
    root = document.createElement("div");
    root.id = "commandPaletteRoot";
    document.body.appendChild(root);
  }
  if (!state.commandPaletteOpen) {
    root.innerHTML = "";
    return;
  }
  const results = state.commandPaletteResults;
  root.innerHTML = `<div class="command-palette-backdrop" role="presentation" data-close-palette="true">
    <section class="command-palette black-dossier rivet-frame" role="dialog" aria-modal="true" aria-label="Rules command palette">
      <div class="command-palette-head">
        <span class="blood-stamp">COMMAND PALETTE</span>
        <button class="btn small ghost" type="button" data-close-palette="true">Close</button>
      </div>
      <input id="commandPaletteInput" class="search wide" value="${escapeHtml(state.commandPaletteQuery)}" placeholder="Search rules, units, items, actions..." autocomplete="off">
      <div class="command-palette-results">
        ${results.length ? results.map((entry, index) => commandPaletteResult(entry, index)).join("") : `<div class="command-empty">No indexed rules available.</div>`}
      </div>
    </section>
  </div>`;
  $("#commandPaletteInput")?.focus();
  $("#commandPaletteInput")?.setSelectionRange(state.commandPaletteQuery.length, state.commandPaletteQuery.length);
  $("#commandPaletteInput")?.addEventListener("input", event => {
    state.commandPaletteQuery = event.target.value;
    state.commandPaletteIndex = 0;
    state.commandPaletteResults = commandPaletteSearch(event.target.value);
    renderCommandPalette();
  });
  $$("[data-command-index]").forEach(button => button.addEventListener("click", () => {
    runCommandPaletteEntry(state.commandPaletteResults[Number(button.dataset.commandIndex)]);
  }));
  $$("[data-close-palette]").forEach(node => node.addEventListener("click", event => {
    if (event.target === node || node.tagName === "BUTTON") closeCommandPalette();
  }));
}

function commandPaletteResult(entry, index) {
  return `<button class="command-result ${index === state.commandPaletteIndex ? "active" : ""}" type="button" data-command-index="${index}">
    <span class="badge">${escapeHtml(entry.type)}</span>
    <span>
      <b>${escapeHtml(entry.title)}</b>
      <small>${escapeHtml(entry.subtitle || entry.source || "")}</small>
      ${entry.snippet ? `<em>${escapeHtml(String(entry.snippet).slice(0, 160))}</em>` : ""}
    </span>
    <i>${escapeHtml(entry.source || "")}</i>
  </button>`;
}

function runCommandPaletteEntry(entry) {
  if (!entry) return;
  closeCommandPalette();
  if (entry.action.kind === "route") {
    location.hash = entry.action.value;
    return;
  }
  if (entry.action.kind === "search-route") {
    state.query = entry.action.query || "";
    const input = $("#globalSearch");
    if (input) input.value = state.query;
    location.hash = entry.action.route;
    return;
  }
  if (entry.action.kind === "builder-search") {
    const roster = getBuilderRoster();
    if (entry.action.factionId && roster.factionId !== entry.action.factionId && !roster.units.length) {
      roster.factionId = entry.action.factionId;
      touchBuilderRoster(roster);
    }
    state.builderSearch = entry.action.query || "";
    location.hash = "builder";
    return;
  }
  if (entry.action.kind === "scenario-open") {
    state.activeScenarioId = entry.action.value;
    location.hash = "scenario-generator";
    return;
  }
  if (entry.action.kind === "map-open") {
    state.mapArchetype = entry.action.value;
    state.generatedMap = null;
    state.mapLockedTiles = {};
    location.hash = "map-generator";
    return;
  }
  if (entry.action.kind === "action") {
    if (entry.action.value === "new-roster") {
      createBuilderRoster();
      state.builderMessage = { type: "success", text: "New roster created from command palette." };
      location.hash = "builder";
    }
    if (entry.action.value === "save-roster") {
      touchBuilderRoster(getBuilderRoster());
      state.builderMessage = { type: "success", text: "Roster saved from command palette." };
      location.hash = "builder";
    }
    if (entry.action.value === "print-roster") location.hash = "roster-sheet";
    if (entry.action.value === "export-roster") {
      state.builderExportText = builderExportText(getBuilderRoster());
      state.builderMessage = { type: "success", text: "Text export generated from command palette." };
      location.hash = "builder";
    }
    if (entry.action.value === "open-tracker") location.hash = "tracker";
  }
}

function renderPrintPlan() {
  const rows = allRows();
  const checklist = storage.get("printChecklist", {});
  const summary = getPrintSummary(rows, checklist);
  app.innerHTML = hero(
    "MANUFACTORUM / FIELD WORKSHOP LOG",
    "Support, print, wash, cure, prime, paint a base. Lokálne uložené v prehliadači.",
    `<div class="hero-actions"><button class="btn danger" id="resetChecklist">BURN THE RECORDS</button></div>`,
    { secondary: "MANUFACTORUM LEDGER" }
  )
  + `<section class="section black-dossier summary-grid rivet-frame oil-stain">
      ${summaryCard("Total models", rows.length)}
      ${summaryCard("Supported", summary.stageCounts.Support)}
      ${summaryCard("Printed", summary.stageCounts.Print)}
      ${summaryCard("Painted", summary.stageCounts.Paint)}
      ${summaryCard("Based", summary.stageCounts.Base)}
      ${summaryCard("Completion", `${summary.percent}%`)}
      <div class="overall-progress"><span style="width:${summary.percent}%"></span></div>
    </section>`
  + `<section class="section filters black-dossier rivet-frame">
      <span class="archive-label">FILTER MANUFACTORUM LOG</span>
      <select id="printArmy"><option value="all">Všetky armády</option>${armies.map(army => `<option value="${army.id}" ${state.printArmy === army.id ? "selected" : ""}>${army.name}</option>`).join("")}</select>
      <label class="toggle"><input id="unfinishedOnly" type="checkbox" ${state.unfinishedOnly ? "checked" : ""}> Show unfinished only</label>
    </section>`
  + `<section class="section print-wrap ledger-page oil-stain">
      <table class="print-table"><thead><tr><th>Serial</th><th>Army</th><th>Unit</th><th>#</th>${printStages.map(stage => `<th>${stage.toUpperCase()}</th>`).join("")}<th>Progress</th></tr></thead><tbody>${rows.map((row, index) => printRow(row, index, checklist)).join("")}</tbody></table>
    </section>`;
  setTimeout(loadChecklist, 0);
}

function summaryCard(label, value) {
  return `<div class="summary-card"><b>${value}</b><span>${label}</span></div>`;
}

function getPrintSummary(rows, checklist) {
  const stageCounts = Object.fromEntries(printStages.map(stage => [stage, rows.filter(row => checklist[`${row.id}-${stage}`]).length]));
  const done = rows.reduce((sum, row) => sum + printStages.filter(stage => checklist[`${row.id}-${stage}`]).length, 0);
  const total = rows.length * printStages.length;
  return { stageCounts, done, total, percent: total ? Math.round((done / total) * 100) : 0 };
}

function rowProgress(row, checklist) {
  const done = printStages.filter(stage => checklist[`${row.id}-${stage}`]).length;
  return Math.round((done / printStages.length) * 100);
}

function printRow(row, index, checklist) {
  const progress = rowProgress(row, checklist);
  return `<tr class="manufactorum-row" data-army="${row.armyId}" data-row="${row.id}" data-progress="${progress}">
    <td>FW-${String(index + 1).padStart(3, "0")}</td>
    <td>${row.army}</td>
    <td>${row.unit}</td>
    <td>${row.number}</td>
    ${printStages.map(stage => `<td><input type="checkbox" class="print-check" data-key="${row.id}-${stage}" ${checklist[`${row.id}-${stage}`] ? "checked" : ""}></td>`).join("")}
    <td><div class="row-progress"><span style="width:${progress}%"></span></div></td>
  </tr>`;
}

function loadChecklist() {
  const checklist = storage.get("printChecklist", {});
  $$(".print-check").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      checklist[checkbox.dataset.key] = checkbox.checked;
      storage.set("printChecklist", checklist);
      renderPrintPlan();
    });
  });

  const applyPrintFilter = () => {
    $$(".print-table tbody tr").forEach(row => {
      const armyOk = state.printArmy === "all" || row.dataset.army === state.printArmy;
      const unfinishedOk = !state.unfinishedOnly || Number(row.dataset.progress) < 100;
      row.hidden = !(armyOk && unfinishedOk);
    });
  };

  $("#printArmy")?.addEventListener("change", event => {
    state.printArmy = event.target.value;
    applyPrintFilter();
  });
  $("#unfinishedOnly")?.addEventListener("change", event => {
    state.unfinishedOnly = event.target.checked;
    applyPrintFilter();
  });
  $("#resetChecklist")?.addEventListener("click", () => {
    if (confirm("Naozaj spáliť celý manufactorum log?")) {
      storage.set("printChecklist", {});
      renderPrintPlan();
    }
  });
  applyPrintFilter();
}

function renderPainting() {
  app.innerHTML = hero("PAINTING FIELD GUIDE", "Rýchle a detailné schémy pre tvoje tri armády. Cieľ: dirty WW1 grimdark, čitateľné na stole.", "", { secondary: "PAINT ORDERS" })
    + `<section class="section painting-grid">${paintingGuides.map(guide => `<article class="panel mud-card blood-smear">
      <span class="blood-stamp">PAINT ORDER</span>
      <h2>${guide.army}</h2>
      <div class="paint-swatch"></div>
      <h3>Quick scheme</h3><p>${guide.quick}</p>
      <h3>Detailed scheme</h3><ul>${guide.detailed.map(item => `<li>${item}</li>`).join("")}</ul>
      <h3>Basing</h3><p>${guide.basing}</p>
      <h3>Mistakes to avoid</h3><ul>${guide.mistakes.map(item => `<li>${item}</li>`).join("")}</ul>
    </article>`).join("")}</section>`;
}

function renderCampaign() {
  const campaign = storage.get("campaign", defaultCampaign());
  if (!campaign.log) campaign.log = [];
  app.innerHTML = hero("CAMPAIGN LEDGER", "Ducats, glory, wounds, casualties, notable deeds a battle reports. Nič sa neposiela von.", "", { secondary: "BATTLE REPORT BOOK" })
    + `<section class="section two-col">
      <form id="campaignForm" class="panel ledger-page form blood-smear">
        <span class="blood-stamp">LEDGER PAGE</span>
        <label>Názov kampane / warbandy<input name="name" value="${escapeHtml(campaign.name)}"></label>
        <label>Počet hier<input name="games" type="number" value="${campaign.games}"></label>
        <label>Výhry<input name="wins" type="number" value="${campaign.wins}"></label>
        <label>Prehry<input name="losses" type="number" value="${campaign.losses}"></label>
        <label>Ducats<input name="ducats" type="number" value="${campaign.ducats}"></label>
        <label>Glory<input name="glory" type="number" value="${campaign.glory || 0}"></label>
        <label>Wounds<input name="wounds" type="number" value="${campaign.wounds || 0}"></label>
        <label>Casualties<input name="casualties" type="number" value="${campaign.casualties || 0}"></label>
        <label>Notable deeds / poznámky<textarea name="notes" rows="8">${escapeHtml(campaign.notes)}</textarea></label>
        <button class="btn" type="submit">Uložiť ledger</button>
      </form>
      <div class="panel paper-panel">
        <span class="field-label">BATTLE REPORT</span>
        <h2>Nový záznam bitky</h2>
        <form id="battleLogForm" class="form">
          <label>Warband<select name="warband">${armies.map(army => `<option value="${army.name}">${army.name}</option>`).join("")}</select></label>
          <label>Opponent<input name="opponent" placeholder="Súper / frakcia"></label>
          <label>Result<select name="result"><option>Victory</option><option>Defeat</option><option>Draw</option></select></label>
          <label>Ducats<input name="ducats" type="number" value="0"></label>
          <label>Casualties<input name="casualties" type="number" value="0"></label>
          <label>Notable deed<input name="deed" placeholder="Čo sa stalo"></label>
          <label>Notes<textarea name="notes" rows="4"></textarea></label>
          <button class="btn" type="submit">Pridať battle report</button>
          <button class="btn ghost" type="button" id="clearBattleLog">Vymazať battle log</button>
        </form>
      </div>
    </section>
    <section class="section ledger-page">
      <span class="blood-stamp">BATTLE LOG</span>
      <h2>Záznamy kampane</h2>
      <div class="campaign-log">${campaign.log.length ? campaign.log.map(battleEntry).join("") : `<p class="typewriter-note">Zatiaľ žiadne battle reporty. Prvý krvavý záznam čaká.</p>`}</div>
    </section>`;
}

function defaultCampaign() {
  return { name: "", games: 0, wins: 0, losses: 0, ducats: 0, glory: 0, wounds: 0, casualties: 0, notes: "", log: [] };
}

function battleEntry(entry, index) {
  const resultClass = entry.result.toLowerCase();
  return `<article class="battle-entry">
    <strong>${index + 1}. ${escapeHtml(entry.warband)} vs ${escapeHtml(entry.opponent || "Unknown")}</strong>
    <span class="result ${resultClass}">${entry.result}</span>
    <p><b>Ducats:</b> ${entry.ducats || 0} · <b>Casualties:</b> ${entry.casualties || 0} · <b>Date:</b> ${entry.date}</p>
    <p><b>Notable deed:</b> ${escapeHtml(entry.deed || "-")}</p>
    <p>${escapeHtml(entry.notes || "")}</p>
  </article>`;
}

function renderCheatsheet() {
  app.innerHTML = hero("PLAYSHEET / FIELD REFERENCE", "Kompaktná pomôcka na mobil alebo print. Bez omáčky, použiteľné priamo pri stole.", `<div class="hero-actions"><button class="btn" onclick="window.print()">PRINT PLAYSHEET</button></div>`, { secondary: "A4 FIELD COPY" })
    + `<section class="section cheat-grid playsheet">
      ${cheat("Setup", ["Vyber scenár", "Rozlož terrain", "Urči deployment", "Polož objective", "Skontroluj warband listy"])}
      ${cheat("Round order", ["Začiatok kola", "Aktivácie", "Ongoing efekty", "Morale/rout podľa pravidiel", "Scoring objective", "Ďalšie kolo"])}
      ${cheat("Activation", ["Vyber model", "Skontroluj statusy", "Vykonaj akcie", "Označ použité efekty", "Premysli ďalšiu aktiváciu"])}
      ${cheat("Movement", ["Zmeraj trasu", "Skontroluj terrain", "Kryt po pohybe", "Nenechaj leadera exposed"])}
      ${cheat("Shooting", ["Strelec", "Cieľ", "LOS/range", "Cover/modifikátory", "Hit roll", "Damage/injury", "Tokeny"])}
      ${cheat("Melee", ["Charge/engage", "Vyber zbraň", "Modifikátory", "Hody", "Damage", "Consolidate/locked podľa pravidiel"])}
      ${cheat("Injury", ["Downed?", "Dead/removed?", "Status token?", "Campaign injury neskôr?", RULE_PLACEHOLDER])}
      ${cheat("Morale", ["Kedy testovať?", "Leader bonus?", "Straty?", "Fear?", "Rout threshold?", RULE_PLACEHOLDER])}
      ${cheat("Objectives", ["Nehraj len na kills", "Drž scoring body", "Screenuj drahé modely", "Používaj lacné telá na interakciu"])}
      ${cheat("Common mistakes", ["Leader príliš vpredu", "Ignoruješ cover", "Heavy gun bez lane", "Monster bez supportu", "Zabudnuté statusy"])}
    </section>`;
}

function cheat(title, items) {
  return `<article class="cheat paper-panel"><span class="field-label">FIELD PROCEDURE</span><h2>${title}</h2><ul>${items.map(item => `<li>${item}</li>`).join("")}</ul></article>`;
}

function renderOfficialData() {
  const data = getOfficialData();
  const summary = officialSummary(data);
  const rulesLayer = getOfficialRules();
  const rulesSections = asArray(rulesLayer?.sections);
  const matchedRuleRows = rules.map(rule => ({ rule, official: findOfficialRule(rule, rulesLayer) }));
  const coverageRows = armies.flatMap(army => army.units.map(unit => {
    const official = findOfficialUnit(unit, army, data);
    return { army, unit, official };
  }));
  const loadedRows = coverageRows.filter(row => row.official);
  const missingRows = coverageRows.filter(row => !row.official);

  app.innerHTML = hero(
    "OFFICIAL LAYER",
    "Private hardcoded vrstva zo supplied PDF: štruktúrované stats, názvy schopností, krátke pravidlové summary a page refs bez dlhého official wordingu.",
    "",
    { secondary: "PRIVATE LOCAL JS" }
  )
  + `<section class="section official-import-layout">
      <article class="official-import-panel black-dossier rivet-frame">
        <span class="${summary.loaded ? "brass-plaque" : "blood-stamp"}">${summary.loaded ? "PRIVATE OFFICIAL DATA LAYER" : "NO OFFICIAL DATA LOADED"}</span>
        <h2>Layer status</h2>
        <div class="official-status-grid">
          <div><b>Mode</b><span>${escapeHtml(data?.sourceStatus || "Fallback fan data")}</span></div>
          <div><b>Data source</b><span>${escapeHtml(summary.sourceType)}</span></div>
          <div><b>Source</b><span>${escapeHtml(summary.sourceName)}</span></div>
          <div><b>Version</b><span>${escapeHtml(summary.sourceVersion)}</span></div>
          <div><b>Data file</b><span>${summary.hardcodedLoaded ? "data.js bundled catalog" : "missing"}</span></div>
          <div><b>Rules file</b><span>${summary.rulesLoaded ? "data.js bundled reference" : "missing"}</span></div>
          <div><b>Browser import</b><span>${summary.browserImportLoaded ? "cached" : "empty"}</span></div>
          <div><b>Factions</b><span>${summary.factions}</span></div>
          <div><b>Units</b><span>${summary.units}</span></div>
          <div><b>Battlekit items</b><span>${summary.battlekit}</span></div>
          <div><b>Scenarios</b><span>${summary.scenarios}</span></div>
          <div><b>Terrain archetypes</b><span>${summary.terrainArchetypes}</span></div>
          <div><b>Warband variants</b><span>${summary.warbandVariants}</span></div>
          <div><b>Local matches</b><span>${summary.mappedLocalUnits}</span></div>
          <div><b>Rule summaries</b><span>${summary.rulesSections}</span></div>
        </div>
        ${officialMessage()}
        <div class="import-actions">
          <label class="btn" for="officialImportInput">Import JSON fallback</label>
          <input id="officialImportInput" type="file" accept="application/json,.json" hidden>
          <button class="btn ghost" type="button" id="exportOfficialData">Export active official data</button>
          <button class="btn danger" type="button" id="clearOfficialData">Clear browser import</button>
        </div>
        <div class="surgical-note">
          Bundled private layer v data.js má prednosť pred browser importom. Ak ho odstrániš, stránka ostane použiteľná cez pôvodné fan-made dáta z data.js a prípadný localStorage import.
        </div>
      </article>

      <article class="official-import-panel paper-panel">
        <span class="field-label">PRIVATE / PUBLIC BUILD</span>
        <h2>Čo je v tejto vrstve</h2>
        <p>Private build nacitava official layer priamo z <b>data.js</b>. Vrstva obsahuje iba stats, cost, base, keywords, nazvy vybavenia/schopnosti, kratke slovenske summary a page refs.</p>
        <p>Do public buildu nedávaj PDF ani dlhé pravidlové wordingy. Keď lokálne súbory vynecháš, UI zobrazí pôvodné placeholdery a fan-made field notes.</p>
        <div class="official-file-links">
          <a class="btn small ghost" href="official-data.example.json" download>Download example JSON</a>
          <a class="btn small ghost" href="official-data.schema.json" download>Download schema</a>
        </div>
      </article>
    </section>

    <section class="section official-coverage ledger-page">
      <div class="section-head split-head">
        <div>
          <span class="field-label">LOCAL UNIT COVERAGE</span>
          <h2>Napárovanie unit cards</h2>
          <p>${loadedRows.length} loaded / ${missingRows.length} missing. Matching používa unit id, localUnitId, mapping aliases a názov jednotky.</p>
        </div>
        <span class="flesh-tag">PRIVATE BROWSER DATA</span>
      </div>
      <div class="official-coverage-grid">
        ${coverageRows.map(row => officialCoverageCard(row)).join("")}
      </div>
    </section>

    <section class="section official-coverage ledger-page">
      <div class="section-head split-head">
        <div>
          <span class="field-label">RULE SUMMARY COVERAGE</span>
          <h2>Napárovanie rules kapitol</h2>
          <p>${matchedRuleRows.filter(row => row.official).length} loaded / ${matchedRuleRows.filter(row => !row.official).length} missing. Zdroj: ${escapeHtml(rulesLayer?.sourceName || "-")} ${escapeHtml(rulesLayer?.sourceVersion || "")}</p>
        </div>
        <span class="flesh-tag">${rulesSections.length} RULE FILES</span>
      </div>
      <div class="official-coverage-grid">
        ${matchedRuleRows.map(row => officialRuleCoverageCard(row)).join("")}
      </div>
    </section>`;
}

function officialMessage() {
  if (!state.officialMessage) return "";
  return `<div class="import-message ${state.officialMessage.type}">${escapeHtml(state.officialMessage.text)}</div>`;
}

function officialCoverageCard({ army, unit, official }) {
  return `<div class="official-coverage-card ${official ? "loaded" : "missing"}">
    <b>${escapeHtml(unit.name)}</b>
    <span>${escapeHtml(army.name)}</span>
    <em>${official ? `Loaded: ${escapeHtml(official.name)} ${official.sourcePage ? `/ ${escapeHtml(official.sourcePage)}` : ""}` : "Missing official data"}</em>
  </div>`;
}

function officialRuleCoverageCard({ rule, official }) {
  return `<div class="official-coverage-card ${official ? "loaded" : "missing"}">
    <b>${escapeHtml(rule.title)}</b>
    <span>Rules field reference</span>
    <em>${official ? `Loaded: ${escapeHtml(official.title)} ${official.sourcePage ? `/ ${escapeHtml(official.sourcePage)}` : ""}` : "Missing official rules summary"}</em>
  </div>`;
}

function renderGlossary() {
  app.innerHTML = hero("GLOSSARY SK/EN", "Rýchly slovník pojmov, aby si vedel mapovať anglické pravidlá na slovenské poznámky.", "", { secondary: "TRANSLATION FILE" })
    + `<section class="section ledger-page"><table class="glossary"><thead><tr><th>EN</th><th>SK</th><th>Význam</th></tr></thead><tbody>${glossary.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join("")}</tbody></table></section>`;
}

function bindCommonEvents() {
  $$(".rule-toggle").forEach(button => button.addEventListener("click", () => {
    const panel = button.closest(".rule-panel");
    panel.classList.toggle("open");
    button.setAttribute("aria-expanded", panel.classList.contains("open"));
    button.querySelector("em").textContent = panel.classList.contains("open") ? "CLOSE FILE" : "OPEN FILE";
  }));
  $("#expandAll")?.addEventListener("click", () => $$(".rule-panel").forEach(panel => {
    panel.classList.add("open");
    panel.querySelector("em").textContent = "CLOSE FILE";
  }));
  $("#collapseAll")?.addEventListener("click", () => $$(".rule-panel").forEach(panel => {
    panel.classList.remove("open");
    panel.querySelector("em").textContent = "OPEN FILE";
  }));
  $("#ruleSearch")?.addEventListener("input", event => {
    state.query = event.target.value;
    filterSearch(event.target.value);
    filterUnits();
  });
  $("#armyFilter")?.addEventListener("change", event => {
    state.armyFilter = event.target.value;
    filterUnits();
  });
  $("#unitFilter")?.addEventListener("change", event => {
    state.unitFilter = event.target.value;
    filterUnits();
  });
  $("#officialFilter")?.addEventListener("change", event => {
    state.officialFilter = event.target.value;
    filterUnits();
  });
  $("#scenarioSeed")?.addEventListener("input", event => {
    state.scenarioSeed = event.target.value;
  });
  $("#scenarioSelect")?.addEventListener("change", event => {
    state.activeScenarioId = event.target.value;
    state.scenarioMessage = null;
    renderScenarioGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#scenarioLockScenario")?.addEventListener("change", event => {
    state.scenarioLockScenario = event.target.checked;
  });
  $("#generateScenario")?.addEventListener("click", () => {
    generateScenarioFromState(false);
    state.scenarioMessage = { type: "success", text: "Scenario brief generated from the current seed." };
    renderScenarioGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#rerollScenario")?.addEventListener("click", () => {
    state.scenarioSeed = reseed("scenario");
    generateScenarioFromState(false);
    state.scenarioMessage = { type: "success", text: "Scenario seed rerolled." };
    renderScenarioGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#copyScenarioBrief")?.addEventListener("click", () => {
    copyTextToClipboard(scenarioBriefText(ensureScenarioState()), () => {
      state.scenarioMessage = { type: "success", text: "Scenario brief copied." };
      renderScenarioGenerator();
      normalizeSectionMarkup();
      bindCommonEvents();
    });
  });
  $("#printScenarioBrief")?.addEventListener("click", () => window.print());
  $$("[data-scenario-open]").forEach(button => button.addEventListener("click", () => {
    state.activeScenarioId = button.dataset.scenarioOpen;
    state.scenarioMessage = null;
    renderScenarioGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $("#mapScenario")?.addEventListener("change", event => {
    state.mapScenarioId = event.target.value;
    const scenario = scenarioById(state.mapScenarioId);
    state.mapArchetype = preferredArchetypeForScenario(scenario);
    state.generatedMap = null;
    state.mapLockedTiles = {};
    state.selectedMapPieceId = "";
    state.mapMessage = null;
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#mapSeed")?.addEventListener("input", event => {
    state.mapSeed = event.target.value;
  });
  $("#mapArchetype")?.addEventListener("change", event => {
    state.mapArchetype = event.target.value;
    state.generatedMap = null;
    state.mapLockedTiles = {};
    state.mapMessage = null;
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#mapDensity")?.addEventListener("change", event => {
    state.mapDensity = event.target.value;
    state.generatedMap = null;
    state.mapMessage = null;
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  [
    ["#mapShowGrid", "mapShowGrid"],
    ["#mapShowLabels", "mapShowLabels"],
    ["#mapShowDeployment", "mapShowDeployment"],
    ["#mapShowMarkers", "mapShowMarkers"],
    ["#mapPrintSafe", "mapPrintSafe"]
  ].forEach(([selector, key]) => {
    $(selector)?.addEventListener("change", event => {
      state[key] = event.target.checked;
      renderMapGenerator();
      normalizeSectionMarkup();
      bindCommonEvents();
    });
  });
  $("#generateMap")?.addEventListener("click", () => {
    state.generatedMap = null;
    generateMapFromState(true);
    mapMessage("Battlefield generated from the current seed.");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#rerollMap")?.addEventListener("click", () => {
    state.mapTerrainSalt = reseed("terrain");
    state.generatedMap = null;
    generateMapFromState(true);
    mapMessage("Terrain rerolled. Locked pieces stayed in place.");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#rerollMapMarkers")?.addEventListener("click", () => {
    state.mapMarkerSalt = reseed("markers");
    state.generatedMap = null;
    generateMapFromState(true);
    mapMessage("Objectives and markers rerolled.");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#lockAllMapTerrain")?.addEventListener("click", () => {
    const map = generateMapFromState(false);
    state.mapLockedTiles = Object.fromEntries(asArray(map?.pieces).map(piece => [piece.id, { ...piece, locked: true }]));
    state.generatedMap = null;
    mapMessage("All terrain pieces locked.");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#unlockAllMapTerrain")?.addEventListener("click", () => {
    state.mapLockedTiles = {};
    state.generatedMap = null;
    mapMessage("All terrain pieces unlocked.");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#copyMapBrief")?.addEventListener("click", () => {
    copyTextToClipboard(mapBriefText(generateMapFromState(false)), () => {
      mapMessage("Map brief copied.");
      renderMapGenerator();
      normalizeSectionMarkup();
      bindCommonEvents();
    });
  });
  $("#exportMapSvg")?.addEventListener("click", exportCurrentMapSvg);
  $("#printMapBrief")?.addEventListener("click", () => window.print());
  $$("[data-map-piece], [data-map-select]").forEach(node => node.addEventListener("click", event => {
    const id = node.dataset.mapPiece || node.dataset.mapSelect;
    if (!id) return;
    state.selectedMapPieceId = id;
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $$("[data-map-lock]").forEach(button => button.addEventListener("click", () => {
    const pieceId = button.dataset.mapLock;
    const map = generateMapFromState(false);
    const piece = asArray(map?.pieces).find(item => item.id === pieceId);
    if (!pieceId || !piece) return;
    if (state.mapLockedTiles[pieceId]) {
      delete state.mapLockedTiles[pieceId];
      piece.locked = false;
      mapMessage(`${piece.name} unlocked.`);
    } else {
      state.mapLockedTiles[pieceId] = { ...piece, locked: true };
      piece.locked = true;
      mapMessage(`${piece.name} locked.`);
    }
    state.generatedMap = null;
    state.selectedMapPieceId = pieceId;
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $$("[data-map-reroll]").forEach(button => button.addEventListener("click", () => {
    rerollMapPiece(button.dataset.mapReroll);
    mapMessage("Terrain piece rerolled.");
    renderMapGenerator();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $("#builderRosterSelect")?.addEventListener("change", event => {
    const store = getBuilderStore();
    store.activeRosterId = event.target.value;
    state.builderExportText = "";
    state.builderMessage = null;
    persistBuilderStore();
    refreshBuilder();
  });
  $("#builderRosterName")?.addEventListener("input", event => {
    const roster = getBuilderRoster();
    roster.name = event.target.value;
    touchBuilderRoster(roster);
  });
  $("#builderBudget")?.addEventListener("input", event => {
    const roster = getBuilderRoster();
    roster.budget = Math.max(1, Number(event.target.value || 700));
    state.builderExportText = "";
    touchBuilderRoster(roster);
    refreshBuilder();
  });
  $("#builderFaction")?.addEventListener("change", event => {
    const roster = getBuilderRoster();
    if (roster.units.length && !confirm("Changing faction clears the current roster units. Continue?")) {
      refreshBuilder();
      return;
    }
    roster.factionId = event.target.value;
    roster.units = [];
    state.builderCategory = "all";
    state.builderSearch = "";
    state.builderExportText = "";
    state.builderMessage = { type: "success", text: `${builderFactionName(event.target.value)} roster ready.` };
    touchBuilderRoster(roster);
    refreshBuilder();
  });
  $("#builderRosterNotes")?.addEventListener("input", event => {
    const roster = getBuilderRoster();
    roster.notes = event.target.value;
    touchBuilderRoster(roster);
  });
  $("#builderSearch")?.addEventListener("input", event => {
    state.builderSearch = event.target.value;
    applyBuilderPoolFilter();
  });
  $("#builderCategory")?.addEventListener("change", event => {
    state.builderCategory = event.target.value;
    refreshBuilder();
  });
  $("#builderClearSearch")?.addEventListener("click", () => {
    state.builderSearch = "";
    const input = $("#builderSearch");
    if (input) input.value = "";
    applyBuilderPoolFilter();
  });
  $("[data-builder-add]") && $$("[data-builder-add]").forEach(button => button.addEventListener("click", () => {
    const roster = getBuilderRoster();
    const unit = findBuilderUnit(button.dataset.builderAdd);
    if (!unit) return;
    if (builderAtMax(unit, roster)) {
      state.builderMessage = { type: "error", text: `${unit.name} is already at its roster limit.` };
      refreshBuilder();
      return;
    }
    const variantSelect = button.closest("[data-builder-card]")?.querySelector("[data-builder-variant]");
    const variantId = variantSelect?.value || builderDefaultVariant(unit);
    roster.units.push(sanitizeRosterUnit({
      id: builderEntryId("unit"),
      profileId: builderUnitId(unit),
      name: unit.name,
      factionId: roster.factionId,
      selectedCostOptionId: variantId,
      baseCost: builderUnitCost(unit, variantId),
      quantity: 1,
      weapons: [],
      equipment: [],
      upgrades: []
    }, roster.factionId));
    state.builderExportText = "";
    state.builderMessage = null;
    touchBuilderRoster(roster);
    refreshBuilder();
  }));
  $("[data-builder-remove-unit]") && $$("[data-builder-remove-unit]").forEach(button => button.addEventListener("click", () => {
    const roster = getBuilderRoster();
    roster.units = roster.units.filter(unit => unit.id !== button.dataset.builderRemoveUnit);
    state.builderExportText = "";
    state.builderMessage = null;
    touchBuilderRoster(roster);
    refreshBuilder();
  }));
  $$("[data-builder-unit-variant]").forEach(select => select.addEventListener("change", event => {
    const roster = getBuilderRoster();
    const rosterUnit = roster.units.find(unit => unit.id === event.target.dataset.builderUnitVariant);
    if (!rosterUnit) return;
    rosterUnit.selectedCostOptionId = event.target.value || null;
    rosterUnit.baseCost = rosterUnitBaseCost(rosterUnit);
    state.builderExportText = "";
    touchBuilderRoster(roster);
    refreshBuilder();
  }));
  $$("[data-builder-unit-quantity]").forEach(input => input.addEventListener("input", event => {
    const roster = getBuilderRoster();
    const rosterUnit = roster.units.find(unit => unit.id === event.target.dataset.builderUnitQuantity);
    if (!rosterUnit) return;
    rosterUnit.quantity = Math.max(1, Number(event.target.value || 1));
    state.builderExportText = "";
    touchBuilderRoster(roster);
    refreshBuilder();
  }));
  $$("[data-builder-unit-notes]").forEach(input => input.addEventListener("input", event => {
    const roster = getBuilderRoster();
    const rosterUnit = roster.units.find(unit => unit.id === event.target.dataset.builderUnitNotes);
    if (!rosterUnit) return;
    rosterUnit.notes = event.target.value;
    touchBuilderRoster(roster);
  }));
  $("#builderNewRoster")?.addEventListener("click", () => {
    const factionId = getBuilderRoster().factionId;
    createBuilderRoster(factionId);
    state.builderExportText = "";
    state.builderMessage = { type: "success", text: "New empty roster draft created." };
    refreshBuilder();
  });
  $("#builderDuplicateRoster")?.addEventListener("click", () => {
    duplicateBuilderRoster(getBuilderRoster());
    state.builderExportText = "";
    state.builderMessage = { type: "success", text: "Roster duplicated." };
    refreshBuilder();
  });
  $("#builderDeleteRoster")?.addEventListener("click", () => {
    const roster = getBuilderRoster();
    if (confirm(`Delete roster "${roster.name}"?`)) {
      deleteBuilderRoster(roster.id);
      state.builderExportText = "";
      state.builderMessage = { type: "success", text: "Roster deleted." };
      refreshBuilder();
    }
  });
  $("#builderSaveRoster")?.addEventListener("click", () => {
    const roster = getBuilderRoster();
    touchBuilderRoster(roster);
    state.builderMessage = { type: "success", text: "Roster saved to localStorage." };
    refreshBuilder();
  });
  $("#builderExportJson")?.addEventListener("click", () => {
    exportBuilderRosterJson(getBuilderRoster());
    state.builderMessage = { type: "success", text: "Roster JSON export started." };
    refreshBuilder();
  });
  $("#builderImportJson")?.addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (file) importBuilderRosterJsonFile(file);
  });
  $("#builderExportRoster")?.addEventListener("click", () => {
    state.builderExportText = builderExportText(getBuilderRoster());
    state.builderMessage = { type: "success", text: "Text export generated below the roster." };
    refreshBuilder();
  });
  $("#builderCopyExport")?.addEventListener("click", () => {
    const textarea = $("#builderExportText");
    const text = state.builderExportText || textarea?.value || "";
    const copied = () => {
      state.builderMessage = { type: "success", text: "Roster export copied." };
      refreshBuilder();
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(copied).catch(() => {
        textarea?.select();
        document.execCommand("copy");
        copied();
      });
    } else {
      textarea?.select();
      document.execCommand("copy");
      copied();
    }
  });
  $("#builderPrintRoster")?.addEventListener("click", () => {
    location.hash = "roster-sheet";
  });
  $("#copyRosterSheetText")?.addEventListener("click", () => {
    const text = builderExportText(getBuilderRoster());
    const copied = () => state.builderMessage = { type: "success", text: "Roster sheet text copied." };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(copied).catch(copied);
    else copied();
  });
  $("#printRosterSheet")?.addEventListener("click", () => window.print());
  $$("[data-open-palette]").forEach(button => button.addEventListener("click", event => {
    event.preventDefault();
    openCommandPalette();
  }));
  $("#trackerRosterSelect")?.addEventListener("change", event => {
    const trackerStore = getTrackerStore();
    const builderStore = getBuilderStore();
    trackerStore.activeRosterId = event.target.value;
    builderStore.activeRosterId = event.target.value;
    persistBuilderStore();
    persistTrackerStore();
    state.trackerMessage = null;
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#trackerBattleName")?.addEventListener("input", event => {
    const battle = getTrackerBattle(trackerActiveRoster());
    battle.name = event.target.value;
    battle.updatedAt = isoNow();
    persistTrackerStore();
  });
  $("#trackerBattleNotes")?.addEventListener("input", event => {
    const battle = getTrackerBattle(trackerActiveRoster());
    battle.notes = event.target.value;
    battle.updatedAt = isoNow();
    persistTrackerStore();
  });
  $("#trackerRoundDown")?.addEventListener("click", () => {
    const battle = getTrackerBattle(trackerActiveRoster());
    battle.round = Math.max(1, Number(battle.round || 1) - 1);
    battle.updatedAt = isoNow();
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#trackerRoundUp")?.addEventListener("click", () => {
    const battle = getTrackerBattle(trackerActiveRoster());
    battle.round = Number(battle.round || 1) + 1;
    battle.updatedAt = isoNow();
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#trackerResetActivations")?.addEventListener("click", () => {
    const battle = getTrackerBattle(trackerActiveRoster());
    battle.units.forEach(unit => unit.activated = false);
    battle.updatedAt = isoNow();
    persistTrackerStore();
    state.trackerMessage = { type: "success", text: "Activations reset for this round." };
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $("#trackerResetBattle")?.addEventListener("click", () => {
    if (!confirm("Reset tracker state for this roster?")) return;
    const roster = trackerActiveRoster();
    const store = getTrackerStore();
    store.battles = store.battles.filter(battle => battle.rosterId !== roster.id);
    state.trackerMessage = { type: "success", text: "Battle tracker reset." };
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  });
  $$("[data-tracker-activated]").forEach(input => input.addEventListener("change", event => {
    const battle = getTrackerBattle(trackerActiveRoster());
    const stateRow = trackerUnitState(battle, event.target.dataset.trackerActivated);
    if (!stateRow) return;
    stateRow.activated = event.target.checked;
    battle.updatedAt = isoNow();
    persistTrackerStore();
  }));
  $$("[data-tracker-casualty]").forEach(input => input.addEventListener("change", event => {
    const battle = getTrackerBattle(trackerActiveRoster());
    const stateRow = trackerUnitState(battle, event.target.dataset.trackerCasualty);
    if (!stateRow) return;
    stateRow.casualty = event.target.checked;
    battle.updatedAt = isoNow();
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $$("[data-tracker-wound-down], [data-tracker-wound-up]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.trackerWoundDown || button.dataset.trackerWoundUp;
    const battle = getTrackerBattle(trackerActiveRoster());
    const stateRow = trackerUnitState(battle, id);
    if (!stateRow) return;
    const delta = button.dataset.trackerWoundUp ? 1 : -1;
    stateRow.wounds = Math.max(0, Number(stateRow.wounds || 0) + delta);
    battle.updatedAt = isoNow();
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $$("[data-tracker-condition]").forEach(button => button.addEventListener("click", () => {
    const battle = getTrackerBattle(trackerActiveRoster());
    const stateRow = trackerUnitState(battle, button.dataset.trackerCondition);
    if (!stateRow) return;
    const condition = button.dataset.condition;
    const conditions = new Set(sanitizeItemIds(stateRow.conditions));
    if (conditions.has(condition)) conditions.delete(condition);
    else conditions.add(condition);
    stateRow.conditions = [...conditions];
    battle.updatedAt = isoNow();
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $$("[data-tracker-custom-add]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.trackerCustomAdd;
    const input = $(`[data-tracker-custom-input="${CSS.escape(id)}"]`);
    const value = normalizeKey(input?.value || "");
    if (!value) return;
    const battle = getTrackerBattle(trackerActiveRoster());
    const stateRow = trackerUnitState(battle, id);
    if (!stateRow) return;
    stateRow.conditions = [...new Set([...sanitizeItemIds(stateRow.conditions), value])];
    battle.updatedAt = isoNow();
    persistTrackerStore();
    renderTracker();
    normalizeSectionMarkup();
    bindCommonEvents();
  }));
  $$("[data-tracker-unit-notes]").forEach(input => input.addEventListener("input", event => {
    const battle = getTrackerBattle(trackerActiveRoster());
    const stateRow = trackerUnitState(battle, event.target.dataset.trackerUnitNotes);
    if (!stateRow) return;
    stateRow.notes = event.target.value;
    battle.updatedAt = isoNow();
    persistTrackerStore();
  }));
  $$(".fav").forEach(button => button.addEventListener("click", () => {
    const favs = storage.get("favoriteUnits", {});
    favs[button.dataset.fav] = !favs[button.dataset.fav];
    storage.set("favoriteUnits", favs);
    button.classList.toggle("on", favs[button.dataset.fav]);
  }));
  $("#campaignForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const existing = storage.get("campaign", defaultCampaign());
    const data = { ...existing, ...Object.fromEntries(new FormData(event.target).entries()) };
    ["games", "wins", "losses", "ducats", "glory", "wounds", "casualties"].forEach(key => data[key] = Number(data[key] || 0));
    if (!data.log) data.log = [];
    storage.set("campaign", data);
    renderCampaign();
  });
  $("#battleLogForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const campaign = storage.get("campaign", defaultCampaign());
    if (!campaign.log) campaign.log = [];
    const entry = Object.fromEntries(new FormData(event.target).entries());
    entry.date = new Date().toISOString().slice(0, 10);
    entry.ducats = Number(entry.ducats || 0);
    entry.casualties = Number(entry.casualties || 0);
    campaign.log.unshift(entry);
    campaign.games = Number(campaign.games || 0) + 1;
    if (entry.result === "Victory") campaign.wins = Number(campaign.wins || 0) + 1;
    if (entry.result === "Defeat") campaign.losses = Number(campaign.losses || 0) + 1;
    campaign.ducats = Number(campaign.ducats || 0) + entry.ducats;
    campaign.casualties = Number(campaign.casualties || 0) + entry.casualties;
    storage.set("campaign", campaign);
    renderCampaign();
  });
  $("#clearBattleLog")?.addEventListener("click", () => {
    if (confirm("Vymazať battle log?")) {
      const campaign = storage.get("campaign", defaultCampaign());
      campaign.log = [];
      storage.set("campaign", campaign);
      renderCampaign();
    }
  });
  $("#officialImportInput")?.addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (file) importOfficialJsonFile(file);
  });
  $("#exportOfficialData")?.addEventListener("click", exportOfficialJson);
  $("#clearOfficialData")?.addEventListener("click", () => {
    if (confirm("Clear browser-imported official data from this browser? Bundled private data will stay loaded.")) {
      storage.remove(OFFICIAL_DATA_KEY);
      state.officialMessage = { type: "success", text: "Browser import cleared. Bundled private data, if present, remains active." };
      renderOfficialData();
    }
  });
}

function importOfficialJsonFile(file) {
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      const validation = validateOfficialData(parsed);
      if (!validation.valid) {
        state.officialMessage = { type: "error", text: `Import failed: ${validation.errors.slice(0, 5).join(" ")}` };
        renderOfficialData();
        return;
      }
      saveOfficialData(parsed);
      const summary = officialSummary(parsed);
      const sourceNote = getHardcodedOfficialData() ? " Bundled private data remains the primary source until removed." : "";
      state.officialMessage = { type: "success", text: `Imported ${summary.units} units from ${summary.sourceName} ${summary.sourceVersion}. ${summary.mappedLocalUnits} local unit cards matched.${sourceNote}` };
      renderOfficialData();
    } catch (error) {
      state.officialMessage = { type: "error", text: `Import failed: ${error.message}` };
      renderOfficialData();
    }
  });
  reader.addEventListener("error", () => {
    state.officialMessage = { type: "error", text: "Import failed: browser could not read the selected file." };
    renderOfficialData();
  });
  reader.readAsText(file);
}

function exportOfficialJson() {
  const data = getOfficialData();
  if (!data) {
    state.officialMessage = { type: "error", text: "Nothing to export. Import official-data.json first." };
    renderOfficialData();
    return;
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `trench-official-data-${normalizeKey(data.sourceVersion || "local")}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  state.officialMessage = { type: "success", text: "Export started in your browser." };
  renderOfficialData();
}

function filterSearch(query) {
  const q = query.toLowerCase().trim();
  $$(".searchable").forEach(node => {
    node.hidden = Boolean(q) && !node.dataset.search.includes(q);
  });
}

function filterUnits() {
  const q = state.query.toLowerCase().trim();
  $$("#allUnits .unit-card").forEach(card => {
    const armyOk = state.armyFilter === "all" || card.dataset.army === state.armyFilter;
    const typeOk = state.unitFilter === "all" || card.dataset.type === state.unitFilter;
    const officialOk = state.officialFilter === "all" || card.dataset.official === state.officialFilter;
    const searchOk = !q || card.dataset.search.includes(q);
    card.hidden = !(armyOk && typeOk && officialOk && searchOk);
  });
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" }[char]));
}

$("#globalSearch")?.addEventListener("input", event => {
  state.query = event.target.value;
  filterSearch(state.query);
  filterUnits();
});
$("#clearSearch")?.addEventListener("click", () => {
  state.query = "";
  const input = $("#globalSearch");
  if (input) input.value = "";
  filterSearch("");
  filterUnits();
});
$("#printBtn")?.addEventListener("click", () => {
  location.hash = "cheatsheet";
  setTimeout(() => window.print(), 150);
});
$("#menuBtn")?.addEventListener("click", () => $("#sidebar")?.classList.toggle("open"));
window.handleBuilderAddKitClick = (button, event) => {
  event?.preventDefault();
  event?.stopImmediatePropagation?.();
  return handleBuilderAddKit(button);
};
window.handleBuilderRemoveKitClick = (button, event) => {
  event?.preventDefault();
  event?.stopImmediatePropagation?.();
  return handleBuilderRemoveKit(button);
};
document.addEventListener("click", event => {
  if (event.defaultPrevented) return;
  const addKitButton = event.target.closest?.("[data-builder-add-kit]");
  if (addKitButton) {
    event.preventDefault();
    handleBuilderAddKit(addKitButton);
    return;
  }
  const removeKitButton = event.target.closest?.("[data-builder-remove-kit]");
  if (removeKitButton) {
    event.preventDefault();
    handleBuilderRemoveKit(removeKitButton);
  }
});
document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  if ((event.ctrlKey || event.metaKey) && key === "k") {
    event.preventDefault();
    openCommandPalette();
    return;
  }
  if (!state.commandPaletteOpen) return;
  if (key === "escape") {
    event.preventDefault();
    closeCommandPalette();
  }
  if (key === "arrowdown") {
    event.preventDefault();
    state.commandPaletteIndex = Math.min(state.commandPaletteResults.length - 1, state.commandPaletteIndex + 1);
    renderCommandPalette();
  }
  if (key === "arrowup") {
    event.preventDefault();
    state.commandPaletteIndex = Math.max(0, state.commandPaletteIndex - 1);
    renderCommandPalette();
  }
  if (key === "enter") {
    event.preventDefault();
    runCommandPaletteEntry(state.commandPaletteResults[state.commandPaletteIndex]);
  }
});
window.addEventListener("hashchange", render);
render();
