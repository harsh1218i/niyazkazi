import { ArrowRightIcon, ArrowUpRightIcon, ServiceIcon } from "./Icons";

export default function ServiceSection({ area, index }) {
  const headingId = `${area.id}-heading`;
  const reversed = index % 2 === 1;

  return (
    <article
      id={area.id}
      className={`service reveal${reversed ? " service--reversed" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="service__content">
        <div className="service__title">
          <span className="service__icon">
            <ServiceIcon name={area.icon} width="32" height="32" />
          </span>
          <div>
            <p className="service__eyebrow">
              {String(index + 1).padStart(2, "0")} / {area.label}
            </p>
            <h2 id={headingId}>{area.productHeading}</h2>
          </div>
        </div>
        <p className="service__description">{area.productDescription}</p>

        {area.services.length > 0 && (
          <div className="service__grid">
            {area.services.map((service) => (
              <div className="service__card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        )}

        <div className="service__actions">
          <a href="#contact" className="btn btn--primary btn--wide">
            <span>
              Enquire<span className="visually-hidden"> about {area.label.toLowerCase()}</span>
            </span>
            <ArrowRightIcon />
          </a>
          <a href="#services" className="btn btn--soft btn--wide">
            <span>All services</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>

      <div className="service__visual" aria-hidden="true">
        <div className="service__visual-inner">
          <ServiceIcon name={area.icon} className="service__visual-icon" />
          <p className="service__visual-label">{area.label}</p>
          {area.services.length > 0 && (
            <ul>
              {area.services.map((service) => (
                <li key={service.title}>{service.title}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}
