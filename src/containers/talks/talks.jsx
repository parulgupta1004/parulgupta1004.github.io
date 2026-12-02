import EngagementArchive from "../../components/engagementArchive/EngagementArchive";
import ExternalLink from "../../components/externalLink/ExternalLink";
import { SectionHeading } from "../../components/section/Section";
import engagements from "../../data/engagements.json";
import { greeting, socialMediaLinks } from "../../portfolio";
import "./talks.css";

function TalkRow({ talk, headingLevel = "h3" }) {
  const Heading = headingLevel;
  return (
    <li className="engagement-row talk-row" data-entry-id={talk.id}>
      <span className="engagement-date">{talk.date}</span>
      <div>
        <Heading className="talk-title">
          {talk.titleUrl ? (
            <ExternalLink href={talk.titleUrl} showArrow={false}>
              {talk.title}
            </ExternalLink>
          ) : (
            talk.title
          )}
        </Heading>
        <p className="talk-meta">
          <ExternalLink href={talk.eventUrl} showArrow={false}>
            {talk.event}
          </ExternalLink>
          {" · "}
          <span className="talk-role">{talk.role}</span>
        </p>
        {talk.additionalLinks?.map((link) => (
          <p className="talk-note" key={link.url}>
            <ExternalLink href={link.url} showArrow={false}>
              {link.label}
            </ExternalLink>
          </p>
        ))}
      </div>
    </li>
  );
}

export default function Talks() {
  const { id, title, topics, entries, featuredIds } = engagements.talks;
  return (
    <section
      id={id}
      className="portfolio-section talks-section"
      aria-labelledby={`${id}-title`}
    >
      <div className="page-container section-layout">
        <div className="section-intro">
          <SectionHeading id={id} title={title} />
          <p className="talks-count">
            <strong>{greeting.talkCount}</strong> talks delivered
          </p>
          <ul className="topic-list" aria-label="Speaking topics">
            {topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <ExternalLink
            className="text-link talks-contact"
            href={socialMediaLinks.linkedin}
          >
            Invite me to speak
          </ExternalLink>
        </div>
        <div className="engagements talks-list">
          <EngagementArchive
            id={id}
            entries={entries}
            featuredIds={featuredIds}
            renderEntry={(talk, headingLevel) => (
              <TalkRow key={talk.id} talk={talk} headingLevel={headingLevel} />
            )}
            summary="View all selected talks"
            expandedSummary="Show fewer talks"
          />
        </div>
      </div>
    </section>
  );
}
