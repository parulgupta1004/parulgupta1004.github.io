import ExternalLink from "../../components/externalLink/ExternalLink";
import Section from "../../components/section/Section";
import { mentions } from "../../data/mentions";
import "./Mentions.css";

export default function Mentions() {
  return (
    <Section id="mentions" title="Mentions & features">
      <p className="mentions-intro">
        Selected articles, conference features, and speaker profiles covering
        responsible AI, Python engineering, and community leadership.
      </p>
      <ul className="mentions-list">
        {mentions.map((mention) => (
          <li key={mention.id}>
            <article className="mention">
              <p className="mention-category">{mention.category}</p>
              <h3>
                <ExternalLink href={mention.url}>{mention.title}</ExternalLink>
              </h3>
              <p className="mention-meta">
                {mention.publication}
                {mention.author && <> · By {mention.author}</>}
                {mention.date && (
                  <>
                    {" · "}
                    <time dateTime={mention.date}>{mention.dateLabel}</time>
                  </>
                )}
              </p>
              <p className="mention-description">{mention.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
