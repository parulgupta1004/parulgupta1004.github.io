export function selectEngagements(entries, featuredIds) {
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const featured = featuredIds.map((id) => {
    const entry = byId.get(id);
    if (!entry) throw new Error(`Unknown featured engagement: ${id}`);
    return entry;
  });
  const selectedIds = new Set(featuredIds);
  const groups = new Map();
  for (const entry of entries) {
    if (selectedIds.has(entry.id)) continue;
    const year = entry.year ?? (entry.date ? Number(entry.date.slice(0, 4)) : "Speaker profiles");
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year).push(entry);
  }
  const years = [...groups.entries()]
    .sort(([a], [b]) => {
      if (typeof a !== "number") return typeof b === "number" ? 1 : 0;
      if (typeof b !== "number") return -1;
      return b - a;
    })
    .map(([year, items]) => ({
      year,
      entries: items.sort((a, b) => {
        const month = (entry) => entry.month ?? (entry.date && /^\d{4}-\d{2}/.test(entry.date) ? Number(entry.date.slice(5, 7)) : 0);
        return month(b) - month(a);
      }),
    }));
  return { featured, years };
}
