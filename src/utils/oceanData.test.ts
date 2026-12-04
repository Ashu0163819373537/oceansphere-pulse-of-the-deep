import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPECIES_LIBRARY,
  calculateImpactSummary,
  filterSpeciesByZone,
  validateDonationAmount,
  validateEmail,
} from './oceanData';

test('validateEmail rejects empty and malformed inputs', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('   ').valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('user@domain').valid, false);
});

test('validateEmail accepts valid email addresses', () => {
  assert.deepEqual(validateEmail('marine@oceansphere.org'), { valid: true });
  assert.deepEqual(validateEmail('  researcher@deepsea.io  '), { valid: true });
});

test('validateDonationAmount validates bounds properly', () => {
  assert.equal(validateDonationAmount(0).valid, false);
  assert.equal(validateDonationAmount(-10).valid, false);
  assert.equal(validateDonationAmount(Number.NaN).valid, false);
  assert.equal(validateDonationAmount(35).valid, true);
  assert.equal(validateDonationAmount(150000).valid, false);
});

test('calculateImpactSummary returns concrete quantitative impact', () => {
  const summary = calculateImpactSummary(35);
  assert.match(summary, /4,200 L/);
  assert.match(summary, /2 ocean education kits/);
});

test('filterSpeciesByZone filters cleanly by depth zone', () => {
  assert.equal(filterSpeciesByZone(SPECIES_LIBRARY, 'All').length, SPECIES_LIBRARY.length);
  const deep = filterSpeciesByZone(SPECIES_LIBRARY, 'Deep Sea');
  assert.equal(deep.length, 1);
  assert.equal(deep[0]?.id, 'atolla');
});
