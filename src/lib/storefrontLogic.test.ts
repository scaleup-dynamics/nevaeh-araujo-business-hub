import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBouquetDmSummary,
  buildGlossBagDmSummary,
  buildHairDmSummary,
  buildSweetsDmSummary,
  buildSweetsOrderLines,
  buildSweetsSelectionPreview,
  calculateGlossBagCount,
  calculateGlossBagTotal,
  calculateSweetsTotal,
  getMixMissingSteps,
  isMixComplete,
  isValidUsZip,
  nextDays,
} from './storefrontLogic';

test('custom mix pricing and completeness follow selected size and steps', () => {
  const incomplete = {
    bases: ['gushers'],
    flavor: 'Mango',
    texture: 'Extra Chamoy',
    taste: '',
    sizeId: '',
  };
  assert.equal(isMixComplete(incomplete), false);
  assert.deepEqual(getMixMissingSteps(incomplete), ['taste', 'size']);
  assert.equal(calculateSweetsTotal('mix', incomplete, ''), 0);
  assert.equal(
    buildSweetsSelectionPreview('mix', incomplete, ''),
    'Gushers • Mango • Extra Chamoy'
  );

  const complete = { ...incomplete, taste: 'Spicy', sizeId: '16oz' };
  assert.equal(isMixComplete(complete), true);
  assert.equal(calculateSweetsTotal('mix', complete, ''), 20);
  assert.deepEqual(buildSweetsOrderLines('mix', complete, ''), [
    '16oz Tub Custom Mix ($20)',
    'Candy: Gushers',
    'Rimdip: Mango',
    'Texture: Extra Chamoy',
    'Taste: Spicy',
  ]);
});

test('catering platter pricing calculates exact total and DM summary', () => {
  const emptyMix = { bases: [], flavor: '', texture: '', taste: '', sizeId: '' };
  assert.equal(calculateSweetsTotal('platters', emptyMix, 'large'), 60);
  assert.equal(calculateSweetsTotal('platters', emptyMix, 'sample-pack'), 80);

  const lines = buildSweetsOrderLines('platters', emptyMix, 'large');
  assert.deepEqual(lines, ['Large Candy Platter ($60)']);

  const summary = buildSweetsDmSummary({
    orderLines: lines,
    name: 'Maria Lopez',
    fulfillment: 'shipping',
    zip: '77002',
    total: 60,
  });
  assert.match(summary, /Large Candy Platter \(\$60\)/);
  assert.match(summary, /ZIP 77002/);
  assert.match(summary, /Total: \$60/);
  assert.match(summary, /U\.S\. shipping calculated at DM confirmation\./);
  assert.equal(summary.includes('\u2014'), false);
});

test('ZIP validation enforces 5-digit and ZIP+4 formats', () => {
  assert.equal(isValidUsZip('77002'), true);
  assert.equal(isValidUsZip('77002-1234'), true);
  assert.equal(isValidUsZip('7700'), false);
  assert.equal(isValidUsZip('abcde'), false);
});

test('bouquet, hair, and gloss bag helpers compute totals and clean summaries', () => {
  const bouquet = buildBouquetDmSummary({
    sizeId: '24',
    addonIds: ['glitter', 'butterflies'],
    name: 'Sofia',
    eventDate: '2026-12-30',
  });
  assert.match(bouquet, /24 Roses \(\$95\)/);
  assert.match(bouquet, /Glitter Finish, Butterfly Accents/);

  const hair = buildHairDmSummary({
    service: {
      id: 'silk-press',
      name: 'Silk Press & Hydration Treatment',
      price: 85,
      duration: '90 mins',
    },
    dayLabel: 'Fri',
    dateLabel: 'Dec 25',
    time: '1:00 PM',
    clientName: 'Camila',
  });
  assert.match(hair, /Silk Press & Hydration Treatment \(\$85, 90 mins\)/);
  assert.match(hair, /1:00 PM/);

  const bag = [
    { id: 'champagne-shimmer', qty: 2 },
    { id: 'rose-nectar', qty: 1 },
  ];
  assert.equal(calculateGlossBagCount(bag), 3);
  assert.equal(calculateGlossBagTotal(bag), 44);
  const bagSummary = buildGlossBagDmSummary(bag, 'Valeria');
  assert.match(bagSummary, /2x Champagne Shimmer Gloss \(\$28\)/);
  assert.match(bagSummary, /Total: \$44/);

  const days = nextDays(7, new Date('2026-12-24T12:00:00Z'));
  assert.equal(days.length, 7);
});
