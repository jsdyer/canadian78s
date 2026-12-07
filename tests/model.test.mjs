import test from 'node:test';
import assert from 'node:assert/strict';
import { speed, match, randomOther } from '../web/model.mjs';
test('additional record, accents and filters', () => {
  let r = {
    id: 'new',
    title: 'Été',
    performer: 'Anna',
    year: 1957,
    label: 'Test',
    audio: true,
  };
  assert(match(r, { q: 'ete anna', year: '1957' }));
  assert(!match(r, { image: 'yes' }));
  assert.equal(randomOther([{ id: 'old', audio: true }, r], 'old'), r);
});
test('rpm changes time inversely', () => {
  assert.deepEqual(speed(78), { hz: 440, seconds: 180, shift: 0 });
  assert.equal(speed(39).shift, -12);
  assert.equal(speed(39).seconds, 360);
});
