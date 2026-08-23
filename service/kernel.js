// ============================================================
// WRAIGHT · SERVICE · KERNEL
// ============================================================

// 1. WRAIGHT‑Kern (zentraler Zustand)
const WRAIGHT = {
  aura: 0,
  sense: 'neutral',
  djinn: { sealed: true, name: 'Ruhe' },
  continium: 0,
  intent: 'beobachten',
  wraight: false,
  coach: null
};

// 2. Service‑Funktionen (für andere Repos)
function WRAIGHT_SERVICE_GET() {
  return { ...WRAIGHT }; // Zustand abrufen (Kopie)
}

function WRAIGHT_SERVICE_SET(key, value) {
  if (key in WRAIGHT) {
    WRAIGHT[key] = value;
    return { status: 'ok', key, value };
  }
  return { status: 'error', message: `Key ${key} nicht gefunden` };
}

function WRAIGHT_SERVICE_ACTION(action, payload) {
  switch(action) {
    case 'HELP':
      WRAIGHT.aura = 80;
      WRAIGHT.sense = 'help';
      WRAIGHT.wraight = true;
      break;
    case 'ERROR':
      WRAIGHT.aura = 20;
      WRAIGHT.sense = 'error';
      WRAIGHT.wraight = false;
      break;
    case 'COACH':
      WRAIGHT.intent = 'führen';
      WRAIGHT.coach = 'aktiv';
      break;
    case 'TMP':
      WRAIGHT.continium = 50;
      WRAIGHT.sense = 'tmp';
      break;
    default:
      return { status: 'error', message: `Action ${action} unbekannt` };
  }
  return { status: 'ok', action, newState: { ...WRAIGHT } };
}

// 3. Export für andere Repos
module.exports = {
  WRAIGHT,
  WRAIGHT_SERVICE_GET,
  WRAIGHT_SERVICE_SET,
  WRAIGHT_SERVICE_ACTION
};
