import { selectEngagements } from "./selectEngagements";

it("keeps curated previews separate and sorts the remaining archive by year and month", () => {
  const entries = [
    { id: "older", year: 2024, month: 12 },
    { id: "early", year: 2025, month: 2 },
    { id: "featured", year: 2026, month: 5 },
    { id: "late", year: 2025, month: 11 },
    { id: "multi-year", year: 2025 },
  ];
  const originalOrder = entries.map((entry) => entry.id);
  const { featured, years } = selectEngagements(entries, ["featured", "older"]);
  expect(featured.map((entry) => entry.id)).toEqual(["featured", "older"]);
  expect(years).toEqual([
    { year: 2025, entries: [entries[3], entries[1], entries[4]] },
  ]);
  expect(entries.map((entry) => entry.id)).toEqual(originalOrder);
});

it("reports a broken preview reference rather than silently omitting an entry", () => {
  expect(() => selectEngagements([], ["missing"])).toThrow(
    "Unknown featured engagement: missing",
  );
});

it("groups ISO-dated features chronologically and keeps undated speaker profiles last", () => {
  const entries = [
    { id: "profile" },
    { id: "older", date: "2024-09-25" },
    { id: "early", date: "2025-02-06" },
    { id: "late", date: "2025-06-11" },
  ];
  const { years } = selectEngagements(entries, []);
  expect(years).toEqual([
    { year: 2025, entries: [entries[3], entries[2]] },
    { year: 2024, entries: [entries[1]] },
    { year: "Speaker profiles", entries: [entries[0]] },
  ]);
});
