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

test("the new releases have distinct cards and benchmark scores", () => {
  const scores = {
    "meta/muse-wonder-full": 50,
    "minimax/minimax-m4": 47,
    "z-ai/glm-5.4": 42,
    "meta/muse-ember-1.1": 41,
    "amazon/ergo-1.0": 38,
    "tencent/hy4": 35,
    "inclusionai/ling-3.2-flash": 33,
    "thinkingmachines/inkling-2-small": 31,
    "xiaomi/mimo-v2.6-pro": 30,
    "qwen/qwen4-35b-a3b": 25,
    "upstage/solar-mini-4-5": 24,
    "ifm/k2-horizon-375b-a23b": 18,
    "reflection/beam-1.0-501b-a23b": 18,
  };
  const cards = new Map(models.map(model => [model.id, model]));
  assert.equal(cards.size, models.length);
  for (const [id, score] of Object.entries(scores)) {
    const card = cards.get(id);
    assert.ok(card, id);
    assert.equal(Math.round(card.abilityScore), score, id);
    assert.equal(card.aaBenchmarks.intelligence, card.abilityScore, id);
  }
});
