export function withoutEditIndex(form, currentRecord) {
  const payload = { ...form, rowNumber: currentRecord?.rowNumber || "" };
  delete payload.editIndex;
  return payload;
}
