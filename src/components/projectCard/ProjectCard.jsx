import "./ProjectCard.css";
import ExternalLink from "../externalLink/ExternalLink";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

function DownloadStats({ stats }) {
  return (
    <p className="project-downloads">
      <strong>{stats.lastMonth.toLocaleString("en-US")}</strong>
      <span>Monthly downloads</span>
      <small>
        <ExternalLink href={stats.source}>PyPI Stats</ExternalLink>
        {" · Updated "}
        <time dateTime={stats.asOf}>{formatDate(stats.asOf)}</time>
      </small>
    </p>
  );
}

export default function ProjectCard({ project }) {
  return (
    <article className="opensource-card">
      <div className="project-heading">
        <div className="project-logo" aria-hidden="true">
          {project.logo ? (
            <img
              src={project.logo}
              alt=""
              width="32"
              height="32"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <span>{project.initials}</span>
          )}
        </div>
        <div>
          <h3>{project.name}</h3>
          <p className="project-role">{project.role}</p>
        </div>
      </div>
      <p className="project-description">{project.description}</p>
      <p className="project-contribution">
        <span>Contributions &amp; responsibilities</span>
        {project.contribution.map((part, index) =>
          part.href ? (
            <ExternalLink key={index} href={part.href} showArrow={false}>
              {part.text}
            </ExternalLink>
          ) : (
            part.text
          ),
        )}
      </p>
      <div className="project-card-footer">
        <div className="project-statistics">
          {project.stats && <DownloadStats stats={project.stats} />}
          {project.teamStats && (
            <p className="project-team-stats">
              One of <strong>{project.teamStats.members}</strong> Python triage team
              members worldwide.
              <small>
                <ExternalLink href={project.teamStats.source}>GitHub team</ExternalLink>
                {" · Verified "}
                <time dateTime={project.teamStats.asOf}>
                  {formatDate(project.teamStats.asOf)}
                </time>
              </small>
            </p>
          )}
        </div>
        <div className="project-links">
          <ExternalLink
            className="text-link"
            href={project.repository}
            aria-label={`${project.name}: GitHub repository`}
          >
            GitHub
          </ExternalLink>
          <ExternalLink
            className="text-link"
            href={project.url}
            aria-label={`${project.name}: ${project.linkLabel}`}
          >
            {project.linkLabel}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
