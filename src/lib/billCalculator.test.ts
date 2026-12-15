import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BILL_LABELS,
  calculateLightBill,
  formatAmount,
  formatBillConsoleOutput,
  formatJavaDouble,
  formatShareSummary,
} from './billCalculator.ts';
import { parseSavedHistoryJson } from './storageValidation.ts';

test('calculateLightBill matches Bill.java exact logic and variable names', () => {
  const result = calculateLightBill({
    up_unit: 1480,
    old_up_unit: 1320,
    total_bill: 3840,
    total_unit: 480,
  });

  assert.equal(result.up_unit, 1480);
  assert.equal(result.old_up_unit, 1320);
  assert.equal(result.used_up_unit, 160);
  assert.equal(result.total_bill, 3840);
  assert.equal(result.total_unit, 480);
  assert.equal(result.one_unit_price, 8);
  assert.equal(result.up_bill, 1280);
  assert.equal(result.down_bill, 2560);
});

test('calculateLightBill preserves floating-point division without premature rounding', () => {
  const result = calculateLightBill({
    up_unit: 2150,
    old_up_unit: 2000,
    total_bill: 3500.75,
    total_unit: 420,
  });

  const expectedOneUnitPrice = 3500.75 / 420;
  const expectedUpBill = 150 * expectedOneUnitPrice;
  const expectedDownBill = 3500.75 - expectedUpBill;

  assert.equal(result.used_up_unit, 150);
  assert.equal(result.one_unit_price, expectedOneUnitPrice);
  assert.equal(result.up_bill, expectedUpBill);
  assert.equal(result.down_bill, expectedDownBill);
  assert.ok(Math.abs(result.up_bill + result.down_bill - result.total_bill) < 1e-10);
});

test('calculateLightBill truncates integer meter inputs like Scanner.nextInt', () => {
  const result = calculateLightBill({
    up_unit: 510.9,
    old_up_unit: 400.8,
    total_bill: 1100.5,
    total_unit: 220.4,
  });

  assert.equal(result.up_unit, 510);
  assert.equal(result.old_up_unit, 400);
  assert.equal(result.used_up_unit, 110);
  assert.equal(result.total_unit, 220);
  assert.equal(result.one_unit_price, 1100.5 / 220);
  assert.equal(result.up_bill, 110 * (1100.5 / 220));
  assert.equal(result.down_bill, 1100.5 - result.up_bill);
});

test('calculateLightBill handles edge cases identically to Bill.java', () => {
  const negativeUsed = calculateLightBill({
    up_unit: 100,
    old_up_unit: 150,
    total_bill: 1000,
    total_unit: 200,
  });
  assert.equal(negativeUsed.used_up_unit, -50);
  assert.equal(negativeUsed.one_unit_price, 5);
  assert.equal(negativeUsed.up_bill, -250);
  assert.equal(negativeUsed.down_bill, 1250);

  const zeroUp = calculateLightBill({
    up_unit: 500,
    old_up_unit: 500,
    total_bill: 1500,
    total_unit: 300,
  });
  assert.equal(zeroUp.used_up_unit, 0);
  assert.equal(zeroUp.up_bill, 0);
  assert.equal(zeroUp.down_bill, 1500);
});

test('BILL_LABELS preserves all original Bill.java names', () => {
  assert.equal(BILL_LABELS.up_unit.output, 'Up Unit (Current)');
  assert.equal(BILL_LABELS.old_up_unit.output, 'Up Unit (Previous)');
  assert.equal(BILL_LABELS.used_up_unit.output, 'Used Unit (Up)');
  assert.equal(BILL_LABELS.total_unit.output, 'Total Unit (Reading Difference)');
  assert.equal(BILL_LABELS.total_bill.output, 'Total Bill');
  assert.equal(BILL_LABELS.one_unit_price.output, '1 Unit Price');
  assert.equal(BILL_LABELS.up_bill.output, 'Up Bill');
  assert.equal(BILL_LABELS.down_bill.output, 'Down Bill');
});

test('formatBillConsoleOutput and formatShareSummary match Bill.java strings', () => {
  const result = calculateLightBill({
    up_unit: 1480,
    old_up_unit: 1320,
    total_bill: 3840,
    total_unit: 480,
  });
  const text = formatBillConsoleOutput(result);

  assert.match(text, /Up Unit \(Current\) : 1480/);
  assert.match(text, /Up Unit \(Previous\) : 1320/);
  assert.match(text, /Used Unit \(Up\) :160/);
  assert.match(text, /Total Unit \(Reading Difference\): 480/);
  assert.match(text, /Total Bill : 3840\.0/);
  assert.match(text, /1 Unit Price : 8\.0/);
  assert.match(text, /\*\*\*\*\*--- Up Bill : 1280\.0 ---\*\*\*\*\*/);
  assert.match(text, /Down Bill : 2560\.0/);

  const summary = formatShareSummary(result, '₹');
  assert.match(summary, /Up Bill : ₹1,280\.00/);
  assert.match(summary, /Down Bill : ₹2,560\.00/);
  assert.equal(formatJavaDouble(8), '8.0');
  assert.equal(formatJavaDouble(8.25), '8.25');
  assert.equal(formatAmount(Number.NaN), '—');
});

test('parseSavedHistoryJson safely filters malformed or tampered storage payloads', () => {
  assert.deepEqual(parseSavedHistoryJson(null), []);
  assert.deepEqual(parseSavedHistoryJson('not-json'), []);
  assert.deepEqual(parseSavedHistoryJson('{"not":"array"}'), []);

  const valid = {
    id: 'entry-1',
    savedAt: '2026-12-07T12:00:00.000Z',
    result: calculateLightBill({
      up_unit: 1480,
      old_up_unit: 1320,
      total_bill: 3840,
      total_unit: 480,
    }),
  };
  const invalidZeroUnit = {
    id: 'bad-1',
    savedAt: '2026-12-07T12:00:00.000Z',
    result: { ...valid.result, total_unit: 0 },
  };
  const invalidDate = {
    id: 'bad-2',
    savedAt: 'invalid-date',
    result: valid.result,
  };
  const invalidType = {
    id: 123,
    savedAt: '2026-12-07T12:00:00.000Z',
    result: valid.result,
  };

  const parsed = parseSavedHistoryJson(
    JSON.stringify([valid, invalidZeroUnit, invalidDate, invalidType])
  );
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].id, 'entry-1');
  assert.equal(parsed[0].result.up_bill, 1280);
});
