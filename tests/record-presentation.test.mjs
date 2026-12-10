import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCsvCell, formatDataReportCsv, getDataReportEntries, getRecordFieldTitle } from '../lib/record-presentation.ts';

test('scenario and submission keys use readable report titles', () => {
  assert.equal(getRecordFieldTitle('s3_3_1'), '3.1 Was artemether-lumefantrine (Coartem) in stock?');
  assert.match(getRecordFieldTitle('s1_1_13_yes_specify'), /Antimalarial medicine specified/);
  assert.match(getRecordFieldTitle('s2_outcome_b'), /Primary outcome B/);
  assert.equal(getRecordFieldTitle('enteredByUserId'), 'Collector Clerk user ID');
  assert.equal(getRecordFieldTitle('facilityNameVisible'), 'Facility name visible');
  assert.equal(getRecordFieldTitle('s3_3_99'), 'Scenario 3 question 99');
});

test('CSV cells preserve readable titles and escape quoted or formula-like content', () => {
  assert.equal(formatCsvCell(getRecordFieldTitle('s3_3_7')), '"3.7 What action did the provider take if the requested quantity was not dispensed?"');
  assert.equal(formatCsvCell('Asked "client" to return'), '"Asked ""client"" to return"');
  assert.equal(formatCsvCell('=1+1'), '"\'=1+1"');
  assert.equal(formatCsvCell(null), '""');
});

test('data reports use a resolved collector email without displaying the Clerk ID', () => {
  const entries = getDataReportEntries({
    id: 'record-1', enteredByUserId: 'user_123', enteredByEmail: null,
    collectorEmail: 'collector@example.org', collectorName: 'Collector', outletId: 'OUT-1',
  });
  assert.equal(entries[0][0], 'collectorEmail');
  assert.equal(entries[0][1], 'collector@example.org');
  assert.equal(entries.some(([key]) => key === 'enteredByUserId' || key === 'enteredByEmail'), false);
  assert.equal(getDataReportEntries({ enteredByEmail: 'saved@example.org' })[0][1], 'saved@example.org');
});

test('CSV columns follow the form even when records contain different scenarios and field orders', () => {
  const records = [
    {
      s2_outcome_b: 'Yes', s2_2_4: 'Partial', facilityName: 'Central Pharmacy', date: '2026-10-01',
      scenario: '2', s2_2_7: 'No', outletId: 'OUT-2', facilityNameVisible: 'Yes', interviewerCode: 'INT-2',
      preciseLocationArea: 'Central Trading Centre', subCounty: 'Sub-county 2',
      id: 'record-2', collectorEmail: 'current@example.org', enteredByUserId: 'user_123',
    },
    {
      id: 'record-1', legacyNotes: 'Old response', s1_outcome_a: 'No', s1_1_4: 'Full', scenario: '1',
      s1_1_6: 'Yes', date: '2025-10-01', outletId: 'OUT-1', interviewerCode: 'INT-1',
      subCounty: 'Sub-county 1',
      enteredByEmail: 'saved@example.org',
    },
  ];
  const expectedHeaders = [
    'interviewerCode', 'outletId', 'date', 'subCounty', 'preciseLocationArea', 'facilityNameVisible', 'facilityName', 'scenario',
    's1_1_6', 's1_1_4', 's2_2_7', 's2_2_4', 's1_outcome_a', 's2_outcome_b',
    'id', 'collectorEmail', 'legacyNotes',
  ].map((key) => formatCsvCell(getRecordFieldTitle(key))).join(',');
  const expectedFirstRow = [
    'INT-2', 'OUT-2', '2026-10-01', 'Sub-county 2', 'Central Trading Centre', 'Yes', 'Central Pharmacy', '2', '', '', 'No', 'Partial', '', 'Yes',
    'record-2', 'current@example.org', '',
  ].map(formatCsvCell).join(',');
  const expectedSecondRow = [
    'INT-1', 'OUT-1', '2025-10-01', 'Sub-county 1', '', '', '', '1', 'Yes', 'Full', '', '', 'No', '',
    'record-1', 'saved@example.org', 'Old response',
  ].map(formatCsvCell).join(',');

  assert.equal(formatDataReportCsv(records), [expectedHeaders, expectedFirstRow, expectedSecondRow].join('\n'));
  assert.equal(formatDataReportCsv(records.toReversed()), [expectedHeaders, expectedSecondRow, expectedFirstRow].join('\n'));
});
