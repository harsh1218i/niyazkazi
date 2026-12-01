import { content, intro, siteName } from "@/library/content";
import { ServiceIcon } from "./Icons";

export default function About() {
  return (
    <section id="about" className="about reveal" aria-labelledby="about-heading">
      <div className="container about__inner">
        <div className="about__text">
          <p className="section-eyebrow">About</p>
          <h2 id="about-heading">{siteName}</h2>
          <p>{intro.description}</p>
          <p>
            Our work spans four practice areas, from resolving commercial disputes and valuing
            businesses and assets, to audit, customs and tribunal matters, and strategic financial
            guidance.
          </p>
        </div>
        <ul className="about__areas">
          {content.map((area) => (
            <li key={area.id}>
              <a href={`#${area.id}`}>
                <ServiceIcon name={area.icon} width="36" height="36" />
                <span className="about__area-name">{area.label}</span>
                <span className="about__area-desc">{area.productDescription}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
