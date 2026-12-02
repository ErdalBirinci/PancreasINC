/* ==========================================================================
   rng.js — deterministic hashing and shuffling.
   The game never calls Math.random: every roll is derived from the run seed,
   so a run can be replayed and the balance can be tested headlessly.
   ========================================================================== */

/** FNV-1a over a list of integers, folded into a float in [0, 1). */
export function hash(...nums) {
  let h = 2166136261;
  for (const n of nums) {
    h ^= n | 0;
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

/** Fisher–Yates, seeded. Returns a new array. */
export function shuffle(list, seed) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(hash(seed, i, 0x9e37) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Pick one item deterministically. */
export function pick(list, ...salt) {
  if (!list.length) return null;
  return list[Math.floor(hash(...salt) * list.length) % list.length];
}
