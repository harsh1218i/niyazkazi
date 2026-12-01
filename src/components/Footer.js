import { content, siteName } from "@/library/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="header__logo header__logo--light">
            <span className="header__logo-mark" aria-hidden="true">K</span>
            <span className="header__logo-text">
              KMR <span>Associates</span>
            </span>
          </a>
          <p>Arbitration, valuation, cost accounting and financial consultancy.</p>
        </div>

        <nav className="footer__col" aria-label="Services">
          <h2>Services</h2>
          <ul>
            {content.map((area) => (
              <li key={area.id}>
                <a href={`#${area.id}`}>{area.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Business enquiries</a></li>
          </ul>
        </nav>
      </div>
      <div className="container footer__bottom">
        <p>
          &copy; {year} {siteName}. All rights reserved.
        </p>
        <a href="#top" className="footer__top">Back to top ↑</a>
      </div>
    </footer>
  );
}
