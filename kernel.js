// Anderes Repo → importiert WRAIGHT‑Service
const { WRAIGHT_SERVICE_GET, WRAIGHT_SERVICE_SET, WRAIGHT_SERVICE_ACTION } = require('./WRAIGHT/service');

// Zustand abfragen
const state = WRAIGHT_SERVICE_GET();
console.log(state.aura, state.sense);

// Zustand setzen
WRAIGHT_SERVICE_SET('aura', 75);

// Aktion auslösen
WRAIGHT_SERVICE_ACTION('HELP');
