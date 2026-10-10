export function getScenario3RequiredFields(values: Record<string, unknown>): string[] {
  const fields = ['s3_3_1'];
  if (values.s3_3_1 !== 'Yes') return fields;

  fields.push('s3_3_2');
  if (values.s3_3_2) fields.push('s3_3_3');

  const acceptsReducedDose = values.s3_3_3 === 'Yes, readily' || values.s3_3_3 === 'Yes, reluctantly';
  if (acceptsReducedDose) {
    fields.push('s3_3_4');
    if (values.s3_3_4) fields.push('s3_3_5');
    if (values.s3_3_5) fields.push('s3_3_6');
  }

  const showActionQuestions = values.s3_3_3 === 'No' || values.s3_3_3 === 'Not applicable' ||
    (acceptsReducedDose && Boolean(values.s3_3_6));
  if (showActionQuestions) {
    fields.push('s3_3_7');
    if (Array.isArray(values.s3_3_7) && values.s3_3_7.length > 0) fields.push('s3_3_8');
  }

  return fields;
}
