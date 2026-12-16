import assert from "node:assert/strict";
import test from "node:test";
import models from "../src/data/models.json" with { type: "json" };
import { powerTier } from "../src/lib/tiers.mjs";

test("power tiers include both ends of each range", () => {
  for (const [low, high, tier] of [
    [0, 49, "common"], [50, 64, "uncommon"], [65, 74, "rare"],
    [75, 84, "epic"], [85, 94, "legendary"], [95, 100, "mythic"],
  ]) {
    assert.equal(powerTier(low).id, tier);
    assert.equal(powerTier(high).id, tier);
  }
});

test("only titled Origins override their power tier in the catalog", () => {
  for (const model of models) {
    assert.equal(model.tier, model.originTitle ? "origin" : powerTier(model.powerRating).id, model.id);
  }
  const gpt4 = models.find(model => model.id === "openai/gpt-4");
  assert.equal(gpt4.originTitle, "The Architect");
  assert.equal(powerTier(gpt4.powerRating).id, "epic");
});
