import EngagementArchive from "../engagementArchive/EngagementArchive";
import ExternalLink from "../externalLink/ExternalLink";
import { SectionHeading } from "../section/Section";

function EngagementRow({ entry, headingLevel = "h3" }) {
  const Heading = headingLevel;
  return (
    <li className="engagement-row" data-entry-id={entry.id}>
      <span className="engagement-date">{entry.date}</span>
      <div>
        <Heading className="engagement-title">
          <ExternalLink href={entry.url} showArrow={false}>
            {entry.event}
          </ExternalLink>
        </Heading>
        {(entry.role || entry.detail) && (
          <p className="engagement-meta">
            {[entry.role, entry.detail].filter(Boolean).join(" · ")}
          </p>
        )}
      </div>
    </li>
  );
}

export default function EngagementList({
  id,
  title,
  topics,
  total,
  entries,
  archiveLabel,
  featuredIds,
  contactLink,
}) {
  return (
    <section
      id={id}
      className={`portfolio-section ${id}-section`}
      aria-labelledby={`${id}-title`}
    >
      <div className="page-container section-layout">
        <div className="section-intro">
          <SectionHeading id={id} title={title} topics={topics}>
            {total && (
              <p className="engagement-total">
                <strong>{total}</strong> community engagements
              </p>
            )}
          </SectionHeading>
          {contactLink && (
            <ExternalLink className="text-link engagements-contact" href={contactLink.url}>
              {contactLink.label}
            </ExternalLink>
          )}
        </div>
        <div className="engagements">
          <EngagementArchive
            id={id}
            entries={entries}
            featuredIds={featuredIds}
            renderEntry={(entry, headingLevel) => (
              <EngagementRow key={entry.id} entry={entry} headingLevel={headingLevel} />
            )}
            summary={`View all ${entries.length} ${archiveLabel}`}
            expandedSummary={`Show fewer ${archiveLabel}`}
          />
        </div>
      </div>
    </section>
  );
}
