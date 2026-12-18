import { useEffect, useState, type ReactNode } from 'react';

export const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
    {diagonal ? (
      <path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
);

export function HeroVisual() {
  return (
    <svg className="hero-visual" viewBox="0 0 900 850" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="flow" x1="80" y1="50" x2="810" y2="810" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c8c4f6" />
          <stop offset=".48" stopColor="#74c8d4" />
          <stop offset="1" stopColor="#5179c4" />
        </linearGradient>
        <radialGradient id="aura"><stop stopColor="#dcebef" stopOpacity=".75"/><stop offset="1" stopColor="#eaf2f3" stopOpacity="0"/></radialGradient>
        <linearGradient id="fade" x1="300" y1="0" x2="800" y2="850" gradientUnits="userSpaceOnUse"><stop stopColor="#aebce9" stopOpacity=".38"/><stop offset="1" stopColor="#82cbd3" stopOpacity=".14"/></linearGradient>
      </defs>
      <ellipse cx="560" cy="420" rx="340" ry="405" fill="url(#aura)" />
      <circle cx="565" cy="416" r="290" stroke="url(#fade)" strokeWidth="1" />
      <circle cx="565" cy="416" r="225" stroke="url(#fade)" strokeWidth="1" />
      <circle cx="565" cy="416" r="160" stroke="url(#fade)" strokeWidth="1" />
      <path className="flow-line flow-line-one" d="M195 5C276 128 253 205 380 227c126 22 149-95 276-58 142 41 5 221 88 300 81 78 69 196 178 222" stroke="url(#flow)" strokeWidth="2" />
      <path className="flow-line flow-line-two" d="M80 70c57 95 63 214 190 277 86 42 165-23 214 78 51 107 25 191 151 224 93 24 137 102 165 196" stroke="url(#flow)" strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M274 18c40 106 152 133 162 227 11 99-78 146-33 233 34 65 155 68 191 168 27 74 110 115 216 119" stroke="url(#flow)" strokeOpacity=".25" />
      <path d="M398 91h105m-52-52v104M744 250h81m-41-40v81M277 572h100m-50-50v100M686 730h82m-41-41v82" stroke="#7cbacb" strokeOpacity=".25" strokeWidth="1" />
      <circle cx="379" cy="227" r="6" fill="#fff" stroke="#81bdce" strokeWidth="2" />
      <circle cx="656" cy="169" r="5" fill="#fff" stroke="#9faddf" strokeWidth="2" />
      <circle cx="484" cy="425" r="6" fill="#fff" stroke="#81bdce" strokeWidth="2" />
      <circle cx="635" cy="649" r="5" fill="#fff" stroke="#83b7d0" strokeWidth="2" />
      <circle cx="744" cy="469" r="4" fill="#7bbfca" />
      <circle cx="270" cy="347" r="4" fill="#b4aee9" />
      <circle cx="800" cy="845" r="3" fill="#668fca" />
      <g opacity=".27" stroke="#92a9cb" strokeWidth="1">
        <path d="M480 285h110M480 296h68M480 307h90M480 318h47" />
        <path d="M565 510h120M565 521h72M565 532h98" />
      </g>
    </svg>
  );
}

export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

type HeaderProps = {
  links: ReadonlyArray<{ href: string; label: string }>;
  contactLabel?: string;
  brandHref?: string;
};

export function SiteHeader({ links, contactLabel = "Let's connect", brandHref = '#top' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href={brandHref} aria-label={brandHref === '#top' ? 'Adam Rauf, back to top' : 'Adam Rauf, home'} onClick={closeMenu}>
        <span className="brand-mark">a<span>.</span>r</span>
        <span className="brand-name">ADAM RAUF</span>
      </a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(({ href, label }) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>{contactLabel} <Arrow diagonal /></a>
      </nav>
    </header>
  );
}

export function CareerHeroMetrics() {
  return (
    <>
      <div className="hero-metric metric-one"><strong>12<span>+</span></strong><small>Years Experience</small></div>
      <div className="hero-metric metric-two"><strong>98.5<span>%</span></strong><small>Clean Claim Rate</small></div>
      <div className="hero-metric metric-three"><strong><span>$</span>2.1M</strong><small>Previously Written-Off Revenue Recovered</small></div>
      <div className="hero-metric metric-four"><strong>78<span>%</span></strong><small>Appealed Denials Overturned</small></div>
    </>
  );
}

export function Credentials({ title }: { title: ReactNode }) {
  return (
    <section className="credentials section-pad" id="credentials">
      <div className="container credentials-layout reveal">
        <div className="section-kicker"><span className="kicker-index">06 /</span> CREDENTIALS</div>
        <div className="credentials-main"><h2 className="section-title">{title}</h2><div className="credential-lines"><div><strong>01</strong><span>Certified Professional Biller (CPB) — AAPC</span></div><div><strong>02</strong><span>Certified Professional Coder (CPC) — AAPC</span></div><div><strong>03</strong><span>HIPAA Compliance Certification</span></div></div></div>
        <div className="education"><span className="small-label">EDUCATION</span><strong>Associate of Applied Science<br />Medical Office Administration</strong><span>Nash Community College<br />Rocky Mount, NC</span></div>
      </div>
    </section>
  );
}

export function Contact({ title, description, ctaLabel = "Get In Touch" }: { title: ReactNode; description?: string; ctaLabel?: string }) {
  return (
    <section className="contact section-pad" id="contact">
      <div className="contact-glow" />
      <div className="container contact-content reveal">
        <div className="section-kicker"><span className="kicker-index">07 /</span> CONTACT</div>
        <h2>{title}</h2>
        {description && <p className="contact-description">{description}</p>}
        <div className="contact-bottom"><div className="contact-identity"><strong>Adam Rauf</strong><span>Nashville, NC</span></div><div className="contact-details"><a href="mailto:adamrauf.me@gmail.com">adamrauf.me@gmail.com</a><a href="tel:+19843062202">+1 (984) 306-2202</a><a className="linkedin-link" href="https://www.linkedin.com/in/adam-rauf-8aba57441/" target="_blank" rel="noreferrer" aria-label="Adam Rauf on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.3H3.2V19h3.3V8.3ZM4.85 3A1.93 1.93 0 1 0 4.85 6.86 1.93 1.93 0 0 0 4.85 3ZM19.8 12.87c0-3.22-1.72-4.72-4.02-4.72a3.47 3.47 0 0 0-3.15 1.73V8.3H9.34V19h3.29v-5.3c0-1.4.27-2.76 2.01-2.76 1.72 0 1.74 1.61 1.74 2.85V19h3.3l.12-6.13Z" fill="currentColor" /></svg>LinkedIn</a></div><a className="button button-primary contact-button" href="mailto:adamrauf.me@gmail.com?subject=Let's%20connect">{ctaLabel} <Arrow diagonal /></a></div>
      </div>
    </section>
  );
}

export function SiteFooter({ brandHref }: { brandHref?: string }) {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {brandHref ? <a href={brandHref} aria-label="Adam Rauf, home">Adam Rauf</a> : 'Adam Rauf'}</span>
        <span>Precision in every step.</span>
        <div className="footer-links"><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
