import Disclosure from "../disclosure/Disclosure";
import { selectEngagements } from "./selectEngagements";
import "./EngagementArchive.css";

export default function EngagementArchive({
  id,
  entries,
  featuredIds,
  renderEntry,
  summary,
  expandedSummary,
}) {
  const { featured, years } = selectEngagements(entries, featuredIds);
  return (
    <>
      <ol className="engagement-list engagement-preview">
        {featured.map((entry) => renderEntry(entry, "h3"))}
      </ol>
      {years.length > 0 && (
        <Disclosure
          className="engagement-archive"
          summary={summary}
          expandedSummary={expandedSummary}
        >
          {years.map(({ year, entries: yearEntries }) => (
            <section
              className="engagement-year-group"
              key={year}
              aria-labelledby={`${id}-archive-${String(year).toLowerCase().replaceAll(" ", "-")}`}
            >
              <h3 className="engagement-year-title" id={`${id}-archive-${String(year).toLowerCase().replaceAll(" ", "-")}`}>
                {year}
              </h3>
              <ol className="engagement-list">
                {yearEntries.map((entry) => renderEntry(entry, "h4"))}
              </ol>
            </section>
          ))}
        </Disclosure>
      )}
    </>
  );
}
