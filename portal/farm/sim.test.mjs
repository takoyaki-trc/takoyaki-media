// Run using Node 22.18+ with: node --test portal/farm/sim.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { start, step, valid, inside, empty, cell, types, capacity, ready, town } from './sim.js';

test('first land, inventory, recipes, sale and guest currencies', () => {
  const fresh = start();
  assert.throws(() => step(fresh, 'sell'));
  const bought = step(fresh, 'buy').s;
  assert.equal(bought.octo, 500);
  assert.equal(fresh.octo, 1500);
  assert.throws(() => step(bought, 'buy'));
  const gather = step(bought, 'harvest', {}, 10000).s;
  assert.equal(gather.inv.base, 4);
  assert.equal(gather.inv.green, 2);
  assert.equal(gather.inv.cheese, 2);
  assert.equal(ready(gather.plots[0], 11000), 17);
  assert.throws(() => step(gather, 'harvest', {}, 11100));
  assert.throws(() => step(gather, 'bake', { sauce: 0, items: ['green', 'green'] }));
  assert.throws(() => step(gather, 'bake', { sauce: 0, items: ['fish'] }));
  const meal = step(gather, 'bake', { sauce: 1, items: ['green', 'cheese'] }).s;
  assert.equal(meal.plate.stars, 5);
  assert.equal(meal.inv.base, 3);
  assert.throws(() => step(meal, 'bake', { sauce: 2, items: [] }));
  const sold = step(meal, 'sell').s;
  assert.equal(sold.sales, 1);
  assert.equal(sold.coins, 429);
  assert.equal(sold.residents, 2);
  assert.equal(sold.special, 1);
  assert.throws(() => step(sold, 'sell'));
  const spring = step(sold, 'skin', { i: 1 }).s;
  assert.equal(spring.special, 0);
  const winter = step(spring, 'skin', { i: 2 }).s;
  assert.equal(winter.octo, 0);
  assert.equal(step(winter, 'skin', { i: 1 }).s.skin, 1);
});
test('placement, locks, movement, removal and invalid saves', () => {
  let s = step(start(), 'buy').s;
  assert.throws(() => step(s, 'build', { t: 'pond', x: 1, z: 2 }));
  assert.throws(() => step(s, 'build', { t: 'field', x: 1, z: 1 }));
  assert.throws(() => step(s, 'build', { t: 'tree', x: 2, z: 0 }));
  assert.equal(inside(4, 2), false);
  assert.equal(inside(0, 1), false);
  s = step(s, 'build', { t: 'tree', x: 1, z: 2 }).s;
  s = step(s, 'move', { i: 5, x: 3, z: 2 }).s;
  assert.equal(cell(s, 3, 2).t, 'tree');
  assert.equal(empty(s, 1, 2), true);
  s = step(s, 'remove', { i: 5 }).s;
  assert.equal(s.coins, 257);
  assert.throws(() => step(s, 'remove', { i: 0 }));
  for (const d of [
    null,
    {},
    { ...s, plots: [...s.plots, s.plots[0]] },
    { ...s, coins: -2 },
    { ...s, residents: 900 },
    { ...s, plate: {} },
    { ...s, v: 24 },
  ])
    assert.equal(valid(d), false);
  assert(valid(JSON.parse(JSON.stringify(s))));
});
test('a playable path to the port town and all facilities, fishing, five-plate rewards', () => {
  let s = step(start(), 'buy').s,
    now = 100;
  const run = (a, d = {}) => {
    s = step(s, a, d, now).s;
    assert.ok(valid(s));
  };
  function build(t) {
    for (let z = -3; z <= 3; z++)
      for (let x = -3; x <= 3; x++)
        if (empty(s, x, z)) {
          run('build', { t, x, z });
          return;
        }
    assert.fail('land is full');
  }
  for (let i = 0; i < 28; i++) {
    now += 30000;
    run('harvest');
    run('bake', { sauce: 1, items: ['green', 'cheese'] });
    run('sell');
    if (s.residents === capacity(s) && s.residents < 19) build('home');
  }
  assert.equal(town(s), '港町');
  assert.equal(s.luna, 5);
  for (const t of Object.keys(types)) if (!s.plots.some((p) => p.t === t)) build(t);
  const i = s.plots.findIndex((p) => p.t === 'pond');
  run('fish', { i, weight: 879 });
  assert.equal(s.inv.fish, 1);
  assert.equal(s.fishBest, 879);
  assert.throws(() => step(s, 'fish', { i, weight: 103 }, now));
  const before = s.inv.base;
  now += 30_000;
  run('harvest');
  assert.equal(s.inv.base - before, 5);
});
test('solo awards, no duplicate claims and Luna landscape', () => {
  const s = step(start(), 'buy').s;
  assert.throws(() => step(s, 'challenge', { i: 2 }));
  s.best = 5;
  s.inv.green = 10;
  s.fishBest = 1234;
  let q = s;
  for (let i = 0; i < 3; i++) {
    q = step(q, 'challenge', { i }).s;
    assert.throws(() => step(q, 'challenge', { i }));
  }
  assert.equal(q.inv.green, 0);
  assert.equal(q.luna, 3);
  const end = step(q, 'skin', { i: 3 }).s;
  assert.equal(end.luna, 0);
  assert.equal(end.skin, 3);
  assert(valid(end));
});
