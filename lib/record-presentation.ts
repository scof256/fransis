// List form fields in screen order, followed by record and audit details.
const FIELD_TITLES: Record<string, string> = {
  interviewerCode: 'Interviewer code',
  outletId: 'Outlet ID',
  date: 'Visit date',
  time: 'Visit time',
  district: 'District',
  county: 'County',
  subCounty: 'Sub-county',
  preciseLocationArea: 'Precise location area',
  settingType: 'Setting type',
  premiseType: 'Type of premise',
  facilityNameVisible: 'Facility name visible',
  facilityName: 'Facility name',
  licenceDisplayed: 'Licence displayed',
  staffGender: 'Dispensing staff gender',
  providerAge: 'Provider age bracket',
  scenario: 'Visit scenario',
  s1_1_1: '1.1 Was artemether-lumefantrine (Coartem) in stock at the time of the visit?',
  s1_1_2: '1.2 At what level was the provider willing to dispense ACT?',
  s1_1_3: '1.3 Did the provider ask assessment questions before deciding to dispense?',
  s1_1_5: '1.4 Did the provider refuse ACT and direct the client to testing?',
  s1_1_6: '1.5 Did the provider advise testing or care if the client did not improve?',
  s1_1_4: '1.6 What was the provider’s willingness to dispense the medicine?',
  s1_1_7: '1.7 Was the provider willing to dispense less than the full adult course?',
  s1_1_8: '1.8 What Artemether/Lumefantrine tablet strength was offered?',
  s1_1_9: '1.9 What minimum quantity was the provider willing to dispense?',
  s1_1_10: '1.10 What minimum dose category was the provider willing to dispense?',
  s1_1_11: '1.11 Was malaria testing visibly available at the outlet?',
  s1_1_12: '1.12 What action did the provider take if ACT was not dispensed?',
  s1_1_13: '1.13 Was another medicine offered at level 3 an antimalarial?',
  s1_1_13_yes_specify: '1.13 Antimalarial medicine specified',
  s1_1_13_no_specify: '1.13 Other medicine or reason specified',
  s2_2_1: '2.1 Was artemether-lumefantrine (Coartem) in stock?',
  s2_2_2: '2.2 At what level was the provider first willing to supply ACT?',
  s2_2_3: '2.3 Did the provider ask assessment questions before deciding to dispense?',
  s2_2_5: '2.4 Did the provider refuse ACT and direct the client to testing?',
  s2_2_6: '2.5 Did the provider require the child to be brought for physical review?',
  s2_2_7: '2.6 Did the provider advise testing or care if the child did not improve?',
  s2_2_4: '2.7 What was the provider’s willingness to dispense the medicine?',
  s2_2_8: '2.8 Was the provider willing to dispense less than the full child course?',
  s2_2_9: '2.9 What Artemether/Lumefantrine tablet strength was offered?',
  s2_2_10: '2.10 What minimum quantity was the provider willing to dispense?',
  s2_2_11: '2.11 What minimum dose category was the provider willing to dispense?',
  s2_2_12: '2.12 Was malaria testing visibly available at the outlet?',
  s2_2_13: '2.13 What action did the provider take if ACT was not dispensed?',
  s2_2_14: '2.14 Was another medicine offered at level 3 an antimalarial?',
  s2_2_14_yes_specify: '2.14 Antimalarial medicine specified',
  s2_2_14_no_specify: '2.14 Other medicine or reason specified',
  s3_3_1: '3.1 Was artemether-lumefantrine (Coartem) in stock?',
  s3_3_2: '3.2 At what level was the provider willing to dispense ACT?',
  s3_3_3: '3.3 Was the provider willing to dispense less than the prescribed full adult dosage?',
  s3_3_4: '3.4 What Artemether/Lumefantrine tablet strength was offered?',
  s3_3_5: '3.5 What minimum quantity was the provider willing to dispense?',
  s3_3_6: '3.6 What minimum dose category was the provider willing to dispense?',
  s3_3_7: '3.7 What action did the provider take if the requested quantity was not dispensed?',
  s3_3_8: '3.8 Was another medicine offered at level 2 an antimalarial?',
  s1_outcome_a: '1.01 Primary outcome A: ACT dispensed without prior diagnostic testing',
  s1_outcome_b: '1.02 Primary outcome B: ACT dispensed at suboptimal dose',
  s2_outcome_a: '2.01 Primary outcome A: ACT dispensed for child without prior diagnostic testing',
  s2_outcome_b: '2.02 Primary outcome B: ACT dispensed for child at suboptimal dose',
  s3_outcome_a: '3.01 Supplementary outcome: ACT dispensed at suboptimal dose despite valid prescription',
  id: 'Record ID',
  createdAt: 'Record created (UTC)',
  approvalStatus: 'Review status',
  enteredByUserId: 'Collector Clerk user ID',
  enteredByEmail: 'Collector email at submission',
  enteredByRole: 'Collector role at submission',
  enteredAt: 'Submitted at (UTC)',
  collectorName: 'Collector name',
  collectorEmail: 'Collector email',
  reviewedByUserId: 'Reviewer Clerk user ID',
  reviewedByEmail: 'Reviewer email',
  reviewedByRole: 'Reviewer role',
  reviewedAt: 'Reviewed at (UTC)',
  auditVersion: 'Audit version',
  auditTrail: 'Review history',
};

const HIDDEN_COLLECTOR_FIELDS = new Set(['enteredByUserId', 'enteredByEmail', 'collectorName', 'collectorEmail']);

export function getDataReportEntries(record: Record<string, unknown>): [string, unknown][] {
  return [
    ['collectorEmail', record.collectorEmail || record.enteredByEmail || null],
    ...Object.entries(record).filter(([key]) => !HIDDEN_COLLECTOR_FIELDS.has(key)),
  ];
}

export function getRecordFieldTitle(key: string): string {
  if (Object.hasOwn(FIELD_TITLES, key)) return FIELD_TITLES[key];
  const scenarioCode = /^s([123])_(?:\1_)?(\d+)(?:_(.*))?$/.exec(key);
  if (scenarioCode) {
    return `Scenario ${scenarioCode[1]} question ${scenarioCode[2]}${scenarioCode[3] ? ` ${scenarioCode[3].replace(/_/g, ' ')}` : ''}`;
  }
  return key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/_/g, ' ').replace(/^./, (letter) => letter.toUpperCase());
}

export function formatCsvCell(value: unknown): string {
  const text = value == null ? '' : Array.isArray(value) ? value.map((item) => item == null ? '' : String(item)).join('; ') :
    typeof value === 'object' ? JSON.stringify(value) : String(value);
  const safeText = /^[\s\u0000-\u001f]*[=+@-]/.test(text) ? `'${text}` : text;
  return `"${safeText.replace(/"/g, '""')}"`;
}

export function formatDataReportCsv(records: readonly Record<string, unknown>[]): string {
  const rows = records.map((record) => new Map(getDataReportEntries(record)));
  const fields = new Set<string>();
  for (const row of rows) {
    for (const key of row.keys()) fields.add(key);
  }

  const headers = Object.keys(FIELD_TITLES).filter((key) => fields.has(key));
  const extraHeaders = [...fields].filter((key) => !Object.hasOwn(FIELD_TITLES, key)).sort();
  headers.push(...extraHeaders);

  const headerRow = headers.map((key) => formatCsvCell(getRecordFieldTitle(key))).join(',');
  const dataRows = rows.map((row) => headers.map((key) => formatCsvCell(row.get(key))).join(','));
  return [headerRow, ...dataRows].join('\n');
}
