// Résolution des ressources fingerprintées (/assets/…) : rempli par le build.
const manifest = new Map();

export function registerAsset(logical, hashed) {
  manifest.set(logical, hashed);
}

/** asset("img/emblem-256.webp") → "/assets/img/emblem-256.3f9a1c2b.webp" */
export function asset(logical) {
  const p = manifest.get(logical);
  if (!p) throw new Error(`Ressource introuvable : ${logical}`);
  return p;
}

export function allAssets() {
  return manifest;
}
