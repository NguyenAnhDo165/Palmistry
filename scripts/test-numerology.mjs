import assert from "node:assert/strict";
import { buildNumerologyProfile, CORE_NUMBER_READINGS, normalizeVietnameseName, reduceNumber } from "../src/numerology.js";

assert.equal(normalizeVietnameseName("Nguyễn Đăng An"), "NGUYENDANGAN");
assert.equal(reduceNumber(29), 11);
assert.equal(reduceNumber(38), 11);
assert.equal(reduceNumber(99), 9);

const profile = buildNumerologyProfile("An", 17, 12, 1990, 2026);
assert.equal(profile.metrics.lifePath, 3);
assert.equal(profile.metrics.birthday, 8);
assert.equal(profile.metrics.attitude, 11);
assert.equal(profile.metrics.personalYear, 3);
assert.equal(profile.metrics.expression, 6);
assert.equal(profile.metrics.soulUrge, 1);
assert.equal(profile.metrics.personality, 5);
assert.equal(profile.metrics.maturity, 9);

assert.throws(() => buildNumerologyProfile("An", 31, 2, 2000), /Ngày sinh/);
assert.throws(() => buildNumerologyProfile("An", 1, 1, 1899), /Năm sinh/);
assert.throws(() => buildNumerologyProfile("Aa", 1, 1, 2000), /đầy đủ họ và tên/);
for (const number of [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33]) {
  assert.ok(CORE_NUMBER_READINGS[number].overview.length > 150, `Missing detailed core reading for ${number}`);
  assert.ok(CORE_NUMBER_READINGS[number].suggestion.length > 50, `Missing practical suggestion for ${number}`);
}
console.log("Numerology valid: Vietnamese names, master numbers and calendar validation passed.");
