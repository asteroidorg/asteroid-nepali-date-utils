// Run after pnpm build with: node --test test/number-to-words.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { numberToWords, numberToWordsUnicode } from "@asteroidstudio/date-utils";

test("zero uses the label for each language", () => {
  assert.equal(numberToWords(0), "Zero");
  assert.equal(numberToWordsUnicode(0), "सुन्य");
  assert.equal(numberToWords(0, true), "Zero Rupees");
  assert.equal(numberToWordsUnicode(0, true), "सुन्य रुपैंया");
});

test("invalid inputs do not turn into zero or a positive paisa amount", () => {
  for (const convert of [numberToWords, numberToWordsUnicode]) {
    assert.equal(convert(-5), null);
    assert.equal(convert(-0.5, true), null);
    assert.equal(convert(NaN), null);
    assert.equal(convert(Infinity), null);
  }
});

test("positive currency amounts keep their original wording", () => {
  assert.equal(
    numberToWords(1250.5, true),
    "One Thousand Two Hundred Fifty Rupees and Fifty Paisa",
  );
  assert.equal(
    numberToWordsUnicode(1250.5, true),
    "एक हजार दुई सय पचास रुपैंया पचास पैसा",
  );
});
