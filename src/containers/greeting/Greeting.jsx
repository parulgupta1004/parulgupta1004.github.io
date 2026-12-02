import "./Greeting.css";
import ExternalLink from "../../components/externalLink/ExternalLink";
import { greeting } from "../../portfolio";

export default function Greeting() {
  return (
    <section
      className="greet-main page-container"
      id="greeting"
      aria-labelledby="greeting-title"
    >
      <div className="greeting-main">
        <div className="greeting-text-div">
          <p className="eyebrow">Responsible AI & Python</p>
          <h1 className="greeting-text" id="greeting-title">
            {greeting.title}
          </h1>
          <p className="greeting-text-p">{greeting.subTitle}</p>
          <p className="greeting-opening">{greeting.openingLine}</p>
          <div className="greeting-roles">
            <p className="greeting-text-p2">
              <ExternalLink href={greeting.fairlearnUrl} showArrow={false}>
                {greeting.subTitle3}
              </ExternalLink>
              <span className="greeting-role-divider" aria-hidden="true">
                ·
              </span>
              <ExternalLink href={greeting.fairSeldonianUrl} showArrow={false}>
                {greeting.subTitle4}
              </ExternalLink>
            </p>
          </div>
          <div className="greeting-actions">
            <a className="text-link greeting-primary" href="#opensource">
              <span className="link-label">Explore my work</span>{" "}
              <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link greeting-secondary" href="#talks">
              Selected talks
            </a>
          </div>
        </div>
        <figure className="greeting-image-div">
          <div className="portrait-frame">
            <img
              alt="Parul Gupta speaking at a technology conference"
              src="/images/parul-gupta-speaking.webp"
              srcSet="/images/parul-gupta-speaking-small.webp 520w, /images/parul-gupta-speaking.webp 1040w"
              sizes="(max-width: 520px) calc(100vw - 40px), (max-width: 768px) 480px, (max-width: 1100px) 40vw, 480px"
              width="1040"
              height="708"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
