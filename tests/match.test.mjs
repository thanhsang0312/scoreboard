import { strict as assert } from "node:assert";
import { test } from "node:test";
import {
  addPoints,
  average,
  createMatch,
  endTurn,
  highRun,
  score,
} from "../lib/match.ts";

test("AVG uses individual completed innings and includes a scoring live inning", () => {
  let m = createMatch();
  m = addPoints(m, 3);
  assert.equal(average(m.players[0]), 3);
  m = endTurn(m);
  m = endTurn(m);
  m = endTurn(m);
  assert.equal(average(m.players[0]), 1.5);
  assert.equal(average(m.players[1]), 0);
  assert.equal(highRun(m.players[0]), 3);
});
test("professional first player reaching target allows one equalizing inning and a draw", () => {
  let m = createMatch(undefined, 3);
  m = endTurn(addPoints(m, 3));
  assert.equal(m.equalizing, true);
  assert.equal(m.finished, false);
  assert.equal(m.active, 1);
  m = endTurn(addPoints(m, 3));
  assert.equal(m.finished, true);
  assert.equal(score(m.players[0]), score(m.players[1]));
  assert.deepEqual(addPoints(m, 1), m);
});
test("second player reaching target finishes without another inning", () => {
  let m = endTurn(createMatch(undefined, 3));
  m = endTurn(addPoints(m, 3));
  assert.equal(m.finished, true);
});
test("score corrections stay within current run and the match distance", () => {
  let m = addPoints(createMatch(undefined, 3), 10);
  assert.equal(score(m.players[0]), 3);
  m = endTurn(m);
  m = addPoints(m, -5);
  assert.equal(score(m.players[1]), 0);
});
test("practice rotates through four players and ends when the target is confirmed", () => {
  let m = createMatch(["A", "B", "C", "D"], 3, false);
  for (let i = 0; i < 4; i++) m = endTurn(m);
  assert.equal(m.active, 0);
  assert.ok(m.players.every((p) => p.runs.length === 1));
  m = endTurn(addPoints(m, 3));
  assert.equal(m.finished, true);
});
