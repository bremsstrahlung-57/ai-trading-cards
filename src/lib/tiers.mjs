export const powerBands = /** @type {const} */ ([
  { id: "mythic", label: "Mythic", min: 95 },
  { id: "legendary", label: "Legendary", min: 85 },
  { id: "epic", label: "Epic", min: 75 },
  { id: "rare", label: "Rare", min: 65 },
  { id: "uncommon", label: "Uncommon", min: 50 },
  { id: "common", label: "Common", min: 0 },
]);

/** @param {number} score */
export function powerTier(score) {
  const band = powerBands.find(({ min }) => score >= min);
  if (!band || score > 100) throw new RangeError(`Invalid power rating: ${score}`);
  return band;
}
