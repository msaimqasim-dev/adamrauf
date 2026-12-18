import { Arrow, Contact, HeroVisual, SiteFooter, SiteHeader, useReveal } from '../portfolio';
import {
  agingBuckets, cmsReference, codingChecks, codingExamples, denialReviews,
  highlights, organizations, receivablesChecks, services, workflow,
} from './content';
import './page.css';

const links = [
  { href: '#organizations', label: 'Organizations' },
  { href: '#expertise', label: 'Services' },
  { href: '#coding', label: 'Coding' },
  { href: '#accounts-receivable', label: 'A/R' },
  { href: '#denials', label: 'Denials' },
  { href: '#workflow', label: 'Workflow' },
];

function Hero() {
  return (
    <section className="hero billing-hero" id="top" aria-labelledby="hero-title">
      <div className="hero-inner billing-hero-layout">
        <div className="hero-intro">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" />SPECIALIZED REVENUE CYCLE MANAGEMENT</div>
          <h1 id="hero-title">Mental &amp; Behavioral Health <span>Billing Specialist.</span></h1>
          <p className="hero-role">Adam Rauf</p>
          <div className="hero-message">
            <p>Specialized revenue cycle management for mental health practices, behavioral healthcare providers, and therapy organizations, with a focus on accurate coding, claims management, reimbursement, and accounts receivable.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#expertise">Explore My Expertise <Arrow diagonal /></a>
              <a className="button button-text" href="#contact">Let's Connect <Arrow /></a>
            </div>
          </div>
        </div>
        <div className="billing-hero-art">
          <HeroVisual />
          <ul className="billing-highlights" aria-label="Billing specialties">
            {highlights.map(({ label, href }, index) => (
              <li key={href} style={{ animationDelay: `${0.26 + index * 0.10}s` }}>
                <a href={href}><span className="billing-highlight-dot" aria-hidden="true" />{label}<Arrow diagonal /></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Organizations() {
  return (
    <section className="billing-organizations" id="organizations" aria-labelledby="organizations-title">
      <div className="container reveal">
        <h2 className="section-title" id="organizations-title">Experience Across <span>Behavioral Healthcare Organizations.</span></h2>
        <ul className="billing-logos" role="list">
          {organizations.map(({ name, logo, darkBackground }) => (
            <li key={name}><img className={darkBackground ? 'billing-logo-inverse' : undefined} src={logo} alt={name} loading="lazy" decoding="async" /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="billing-section billing-services" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <header className="billing-section-head reveal">
          <p className="section-kicker">BEHAVIORAL HEALTH SERVICES</p>
          <h2 className="section-title" id="expertise-title">Specialized Billing for <span>Every Type of Care.</span></h2>
        </header>
        <ul className="billing-service-grid reveal" role="list">
          {services.map(({ title, description, icon }) => (
            <li key={title}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <p className="billing-note reveal">Billing requirements vary by service type and payer policy.</p>
      </div>
    </section>
  );
}

function Coding() {
  return (
    <section className="billing-section billing-coding" id="coding" aria-labelledby="coding-title">
      <div className="container billing-split">
        <div className="billing-coding-intro reveal">
          <header className="billing-section-head">
            <p className="section-kicker">BEHAVIORAL HEALTH CODING</p>
            <h2 className="section-title" id="coding-title">Precision Behind <span>Every Code.</span></h2>
            <p>Accurate coding plays an essential role in behavioral health reimbursement. Understanding service types, documentation requirements, and payer-specific policies helps support compliant claims submission.</p>
          </header>
          <h3>Coding and documentation checks</h3>
          <ul className="billing-checks" role="list">
            {codingChecks.map((check) => <li key={check}>{check}</li>)}
          </ul>
        </div>
        <div className="billing-coding-examples reveal">
          <table aria-label="Common behavioral health CPT codes">
            <thead><tr><th scope="col">CPT Code</th><th scope="col">Service Category</th></tr></thead>
            <tbody>
              {codingExamples.map(([code, service]) => (
                <tr key={code}><th scope="row">{code}</th><td>{service}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="billing-note">These are common examples. Code selection depends on the documented service and applicable payer rules.</p>
          <a className="billing-reference" href={cmsReference}>CMS Medicare &amp; Mental Health Coverage (MLN1986542) <Arrow diagonal /></a>
        </div>
      </div>
    </section>
  );
}

function AccountsReceivable() {
  return (
    <section className="billing-section billing-receivables" id="accounts-receivable" aria-labelledby="receivables-title">
      <div className="container">
        <header className="billing-section-head reveal">
          <p className="section-kicker">ACCOUNTS RECEIVABLE</p>
          <h2 className="section-title" id="receivables-title">From Outstanding Claims <span>to Financial Clarity.</span></h2>
          <p>A structured approach to reviewing unpaid behavioral health claims, identifying reimbursement barriers, and prioritizing outstanding balances.</p>
        </header>
        <figure className="billing-aging reveal">
          <figcaption className="small-label">ILLUSTRATIVE A/R AGING WORKFLOW</figcaption>
          <ol role="list">
            {agingBuckets.map(([days, action]) => (
              <li key={days}>
                <div className="billing-aging-range"><strong>{days}</strong> <span>Days</span></div>
                <span className="billing-aging-dot" aria-hidden="true" />
                <p>{action}</p>
              </li>
            ))}
          </ol>
        </figure>
        <ul className="billing-checks billing-receivables-checks reveal" role="list">
          {receivablesChecks.map((check) => <li key={check}>{check}</li>)}
        </ul>
      </div>
    </section>
  );
}

function Denials() {
  return (
    <section className="billing-section billing-denials" id="denials" aria-labelledby="denials-title">
      <div className="container billing-split">
        <header className="billing-section-head reveal">
          <p className="section-kicker">DENIAL MANAGEMENT</p>
          <h2 className="section-title" id="denials-title">Identify the Issue. <span>Address the Cause.</span></h2>
          <p>Review electronic remittance advice (ERA) and explanations of benefits (EOB) alongside claim adjustment reason codes (CARCs) and remittance advice remark codes (RARCs) to understand how the payer processed a claim.</p>
        </header>
        <div className="billing-denial-grid reveal">
          {denialReviews.map(([issue, review]) => (
            <details key={issue}>
              <summary>{issue}<span className="billing-disclosure" aria-hidden="true" /></summary>
              <p>{review}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="billing-section billing-workflow" id="workflow" aria-labelledby="workflow-title">
      <div className="container billing-split">
        <header className="billing-section-head reveal">
          <p className="section-kicker">BEHAVIORAL HEALTH BILLING WORKFLOW</p>
          <h2 className="section-title" id="workflow-title">A Complete Approach to <span>Behavioral Health Revenue Cycle Management.</span></h2>
        </header>
        <ol className="billing-workflow-steps reveal" role="list">
          {workflow.map((step, index) => (
            <li key={step}><span className="billing-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span>{step}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function MentalHealthBilling() {
  useReveal();

  return (
    <div className="site-shell billing-page">
      <SiteHeader links={links} contactLabel="Contact" brandHref="/" />
      <main>
        <Hero />
        <Organizations />
        <Services />
        <Coding />
        <AccountsReceivable />
        <Denials />
        <Workflow />
        <Contact
          title={<>Let’s Simplify <em>Behavioral Health Billing.</em></>}
          description="Connect with Adam Rauf to discuss coding, claims management, accounts receivable, and revenue cycle support for your mental and behavioral healthcare practice."
          ctaLabel="Let's Connect"
        />
      </main>
      <SiteFooter brandHref="/" />
    </div>
  );
}
