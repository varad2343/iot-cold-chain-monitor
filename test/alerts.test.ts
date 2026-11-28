import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evaluateReading } from '../utils/alerts.ts';

const reading = (temperature: number, humidity = 55, shock = 0.1) =>
  ({ timestamp: '00:00', temperature, humidity, shock });
const levels = (...args: Parameters<typeof reading>) => evaluateReading(reading(...args)).map(f => f.level);

test('normal readings raise nothing, including the warning-band edges', () => {
  for (const t of [3, 4.5, 7]) assert.deepEqual(levels(t), []);
});

test('temperature warning and critical bands', () => {
  for (const t of [2, 2.9, 7.1, 8]) assert.deepEqual(levels(t), ['warning']);
  for (const t of [1.9, 8.1]) assert.deepEqual(levels(t), ['danger']);
});

test('humidity and shock limits', () => {
  assert.deepEqual(levels(5, 70, 0.8), []);
  assert.deepEqual(levels(5, 80), ['danger']);
  assert.deepEqual(levels(5, 20), ['danger']);
  assert.deepEqual(levels(5, 55, 1.5), ['danger']);
});

test('several faults are all reported', () => {
  assert.equal(evaluateReading(reading(10, 90, 2)).length, 3);
});
