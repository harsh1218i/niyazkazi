import { content, intro } from "@/library/content";
import { ArrowRightIcon, ServiceIcon, TickIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-heading">
      <div className="hero__text">
        <h1 id="hero-heading">
          {intro.heading} <span>{intro.headingEmphasis}</span>
        </h1>
        <p className="hero__lead">{intro.description}</p>
        <ul className="tick-list">
          {intro.highlights.map((item) => (
            <li key={item}>
              <TickIcon className="tick-list__icon" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="hero__actions">
          <a href="#contact" className="btn btn--primary">
            Make an enquiry <ArrowRightIcon />
          </a>
          <a href="#services" className="btn btn--soft">
            Explore services
          </a>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__panel">
          <p className="hero__panel-label">Practice areas</p>
          <ul>
            {content.map((area, i) => (
              <li key={area.id} style={{ "--i": i }}>
                <a href={`#${area.id}`}>
                  <span className="hero__panel-icon">
                    <ServiceIcon name={area.icon} width="28" height="28" />
                  </span>
                  <span>{area.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
