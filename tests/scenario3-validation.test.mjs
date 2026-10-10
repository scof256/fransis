import assert from 'node:assert/strict';
import test from 'node:test';
import { getScenario3RequiredFields } from '../lib/scenario3-validation.ts';

test('a No answer at 3.3 skips dosage questions and proceeds to action questions', () => {
  const required = getScenario3RequiredFields({
    s3_3_1: 'Yes',
    s3_3_2: 'Level 2',
    s3_3_3: 'No',
    s3_3_4: '20mg/120mg', // stale answer from an earlier Yes selection
  });

  assert.deepEqual(required, ['s3_3_1', 's3_3_2', 's3_3_3', 's3_3_7']);
});

test('a Yes answer at 3.3 still requires the dosage sequence', () => {
  const required = getScenario3RequiredFields({
    s3_3_1: 'Yes',
    s3_3_2: 'Level 2',
    s3_3_3: 'Yes, readily',
  });

  assert.deepEqual(required, ['s3_3_1', 's3_3_2', 's3_3_3', 's3_3_4']);
});
