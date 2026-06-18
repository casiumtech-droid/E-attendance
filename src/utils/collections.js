export function uniqueValues(...lists) {
  return [
    ...new Set(
      lists
        .flat()
        .map((value) => String(value || "").trim())
        .filter(Boolean),
    ),
  ].sort();
}

export function matchesFilter(value, filter) {
  if (!filter) return true;
  return String(value || "").toLowerCase() === String(filter).toLowerCase();
}
