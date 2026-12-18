import { Arrow, CareerHeroMetrics, Contact, Credentials, HeroVisual, SiteFooter, SiteHeader, useReveal } from './portfolio';
import './index.css';

const stages = ['Eligibility', 'Coding', 'Claims', 'Payment', 'Denials', 'Recovery'];
const specialties = [
  'Medical Billing', 'Revenue Cycle Management', 'CPT', 'ICD-10-CM', 'HCPCS',
  'CMS-1500', 'UB-04', 'Claims Submission & Scrubbing', 'Denial Management & Appeals',
  'Accounts Receivable Follow-Up', 'Payment Posting', 'EOB / ERA', 'Insurance Verification',
  'Eligibility', 'Prior Authorization', 'Medicare', 'Medicaid', 'Commercial Payers',
  'Charge Entry', 'Reconciliation', 'Credit Balance Resolution', 'Refund Resolution',
  'Patient Billing', 'Collections', 'HIPAA Compliance', 'Payer Contract Analysis',
  'Team Training & Mentoring',
];
const experience = [
  { company: 'R1 RCM', role: 'Senior Medical Billing Specialist', period: 'March 2021 – Present', number: '01' },
  { company: 'Ensemble Health Partners', role: 'Medical Billing Specialist', period: 'June 2017 – February 2021', number: '02' },
  { company: 'CareCloud', role: 'Medical Biller', period: 'January 2014 – May 2017', number: '03' },
];
const tools = ['Epic', 'Cerner', 'athenahealth', 'eClinicalWorks', 'NextGen', 'AdvancedMD', 'Kareo', 'Waystar', 'Availity', 'Change Healthcare', 'Microsoft Excel · VLOOKUP · Pivot Tables', 'Microsoft Office 365'];

const homeLinks = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#impact', label: 'Impact' },
];

function App() {
  useReveal();

  return (
    <div className="site-shell">
      <SiteHeader links={homeLinks} />

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <HeroVisual />
          <div className="hero-inner">
            <div className="hero-intro">
              <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> THE PERSON BEHIND THE NUMBERS</div>
              <h1 id="hero-title">Adam <span>Rauf.</span></h1>
              <p className="hero-role">Senior Medical Billing Specialist</p>
            </div>
            <div className="hero-message">
              <h2>Turning Revenue Cycle Complexity Into <em>Measurable Results.</em></h2>
              <p>Certified Professional Biller with 12+ years of experience in medical billing and revenue cycle management.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">View Experience <Arrow diagonal /></a>
                <a className="button button-text" href="#contact">Contact Me <Arrow /></a>
              </div>
            </div>
            <div className="hero-metrics" aria-label="Career highlights">
              <CareerHeroMetrics />
            </div>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="container about-layout reveal">
            <div className="section-kicker"><span className="kicker-index">01 /</span> ABOUT</div>
            <div className="about-main">
              <h2 className="section-title">Built Around <span>Accuracy,</span><br />Compliance &amp; Results<span className="period">.</span></h2>
              <div className="about-bottom">
                <p>Experienced across hospitals, physician groups and multi-specialty practices.</p>
                <div className="about-keywords"><span>Revenue Cycle Management</span><span>HIPAA Compliance</span><span>CPT · ICD-10-CM · HCPCS</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="expertise section-pad" id="expertise">
          <div className="container">
            <div className="section-top reveal"><div className="section-kicker"><span className="kicker-index">02 /</span> EXPERTISE</div><h2 className="section-title">The entire cycle.<br /><span>One clear direction.</span></h2></div>
            <div className="process reveal" aria-label="Revenue cycle process">
              <div className="process-line" />
              {stages.map((stage, index) => <div className="process-step" key={stage}><span className="process-dot"><span /></span><span className="process-number">0{index + 1}</span><strong>{stage}</strong></div>)}
            </div>
            <div className="expertise-list reveal" aria-label="Areas of expertise">
              {specialties.map((item, index) => <div className="expertise-item" key={item}><span className="expertise-index">{String(index + 1).padStart(2, '0')}</span><span>{item}</span><span className="expertise-plus">+</span></div>)}
            </div>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="container">
            <div className="section-top reveal"><div className="section-kicker"><span className="kicker-index">03 /</span> EXPERIENCE</div><h2 className="section-title">A career in <span>forward motion.</span></h2></div>
            <div className="experience-list">
              {experience.map((job) => <div className="experience-row reveal" key={job.company}><span className="experience-number">{job.number}</span><div className="experience-company">{job.company}</div><div className="experience-role">{job.role}</div><div className="experience-period">{job.period}</div><Arrow diagonal /></div>)}
            </div>
          </div>
        </section>

        <section className="impact section-pad" id="impact">
          <div className="container">
            <div className="section-top reveal"><div className="section-kicker"><span className="kicker-index">04 /</span> IMPACT</div><h2 className="section-title">The numbers <span>speak clearly.</span></h2></div>
            <div className="impact-display reveal">
              <div className="impact-primary"><span className="impact-label">01 / ACCOUNTS RECEIVABLE</span><div className="impact-value">52 <span className="impact-arrow">→</span> 34</div><p>Average A/R Days</p></div>
              <div className="impact-secondary"><span className="impact-label">02 / REVENUE RECOVERY</span><div className="impact-value">$2.1M</div><p>Previously Written-Off Revenue Recovered</p></div>
              <div className="impact-small"><span className="impact-label">03 / EXPERIENCE</span><div className="impact-value">12<span>+</span></div><p>Years Experience</p></div>
              <div className="impact-small"><span className="impact-label">04 / CLEAN CLAIMS</span><div className="impact-value">98.5%</div><p>Clean Claim Rate</p></div>
              <div className="impact-small"><span className="impact-label">05 / APPEALS</span><div className="impact-value">78%</div><p>Appealed Denials Overturned</p></div>
              <div className="impact-small"><span className="impact-label">06 / CLAIM VOLUME</span><div className="impact-value">1,200<span>+</span></div><p>Claims Processed Weekly</p></div>
              <div className="impact-small"><span className="impact-label">07 / TRAINING</span><div className="impact-value">8</div><p>Billing Specialists Trained &amp; Mentored</p></div>
              <div className="impact-small"><span className="impact-label">08 / CHARGES</span><div className="impact-value">$45M<span>+</span></div><p>Annual Charges Supported</p></div>
              <div className="impact-small"><span className="impact-label">09 / POSTING</span><div className="impact-value">99%</div><p>EOB / ERA Posting Accuracy</p></div>
              <div className="impact-small"><span className="impact-label">10 / RESOLUTION</span><div className="impact-value">300<span>+</span></div><p>Rejections &amp; Denials Resolved Monthly</p></div>
              <div className="impact-small"><span className="impact-label">11 / CREDIT BALANCES</span><div className="impact-value">60%</div><p>Credit Balance Backlog Reduction</p></div>
              <div className="impact-small"><span className="impact-label">12 / ELIGIBILITY</span><div className="impact-value">22%</div><p>Eligibility-Related Denials Reduction</p></div>
              <div className="impact-small"><span className="impact-label">13 / COLLECTIONS</span><div className="impact-value">$850K<span>+</span></div><p>Outstanding Receivables Collected</p></div>
              <div className="impact-small"><span className="impact-label">14 / PRACTICES</span><div className="impact-value">40<span>+</span></div><p>Independent Physician Practices</p></div>
              <div className="impact-small"><span className="impact-label">15 / PATIENT EXPERIENCE</span><div className="impact-value">95%<span>+</span></div><p>Patient Satisfaction</p></div>
            </div>
          </div>
        </section>

        <section className="tools section-pad" id="tools">
          <div className="container tools-heading reveal"><div className="section-kicker"><span className="kicker-index">05 /</span> TOOLS</div><h2 className="section-title">Fluent in the <span>systems behind the work.</span></h2></div>
          <div className="tools-marquee" aria-label="Platforms and tools"><div className="tools-track">{[...tools, ...tools].map((tool, index) => <span key={`${tool}-${index}`}>{tool}<i aria-hidden="true" /></span>)}</div></div>
          <div className="tools-marquee tools-marquee-reverse" aria-hidden="true"><div className="tools-track">{[...tools.slice(5), ...tools.slice(0, 5), ...tools.slice(5), ...tools.slice(0, 5)].map((tool, index) => <span key={`${tool}-${index}`}>{tool}<i /></span>)}</div></div>
        </section>

        <Credentials title={<>Professional <span>credentials.</span></>} />
        <Contact title={<>Let’s Improve the<br /><em>Revenue Cycle.</em></>} />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
