import ExternalLink from "../../components/externalLink/ExternalLink";
import EngagementArchive from "../../components/engagementArchive/EngagementArchive";
import Section from "../../components/section/Section";
import { mentions, featuredMentionIds } from "../../data/mentions";
import "./Mentions.css";

function MentionRow({ mention, headingLevel = "h3" }) {
  const Heading = headingLevel;
  return (
    <li className="engagement-row mention" data-entry-id={mention.id}>
      <article>
        <p className="mention-category">{mention.category}</p>
        <Heading className="mention-title">
          <ExternalLink href={mention.url} showArrow={false}>
            {mention.title}
          </ExternalLink>
        </Heading>
        <p className="mention-meta">
          {mention.publication}
          {mention.date && (
            <>
              {" · "}
              <time dateTime={mention.date}>{mention.dateLabel}</time>
            </>
          )}
        </p>
        {mention.author && <p className="mention-byline">By {mention.author}</p>}
        <p className="mention-description">{mention.description}</p>
      </article>
    </li>
  );
}

export default function Mentions() {
  return (
    <Section id="mentions" title="Mentions & features" className="mentions-section">
      <p className="mentions-intro">
        Selected articles, conference features, and speaker profiles covering
        responsible AI, Python engineering, and community leadership.
      </p>
      <EngagementArchive
        id="mentions"
        entries={mentions}
        featuredIds={featuredMentionIds}
        renderEntry={(mention, headingLevel) => (
          <MentionRow key={mention.id} mention={mention} headingLevel={headingLevel} />
        )}
        summary="View all mentions & features"
        expandedSummary="Show fewer features"
      />
    </Section>
  );
}
