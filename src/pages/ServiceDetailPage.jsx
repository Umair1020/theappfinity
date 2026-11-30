import { Link, Navigate, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import { serviceBySlug, services } from '../data/serviceData';
import '../styles/service-detail.css';

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

function CheckIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>;
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const item = serviceBySlug[slug];
  if (!item) return <Navigate to="/services" replace />;

  const related = services.filter((service) => service.category === item.category && service.slug !== item.slug).slice(0, 3);

  return (
    <PageShell
      title={`${item.title} | TheAppfinity`}
      description={`${item.summary} Explore TheAppfinity ${item.title.toLowerCase()} capabilities, technologies, delivery process and support.`}
    >
      <div className="service-detail-page">
        <section className="sdp-hero">
          <div className="sdp-container sdp-hero-grid">
            <div className="sdp-hero-copy">
              <div className="sdp-eyebrow">{item.category}</div>
              <h1>{item.hero}</h1>
              <p>{item.summary}</p>
              <div className="sdp-hero-actions">
                <Link to="/contact" className="sdp-btn sdp-btn-primary">Talk to TheAppfinity <ArrowIcon /></Link>
                <a href="#capabilities" className="sdp-btn sdp-btn-secondary">Explore capabilities</a>
              </div>
              <div className="sdp-proof-row">
                <div><strong>Reusable</strong><span>component-led delivery</span></div>
                <div><strong>Production</strong><span>focused engineering</span></div>
                <div><strong>100%</strong><span>source ownership</span></div>
              </div>
            </div>
            <div className="sdp-hero-visual">
              <div className="sdp-image-shell"><img src={item.image} alt={`${item.title} by TheAppfinity`} /></div>
              <div className="sdp-floating-card sdp-floating-card-one"><span>01</span><strong>Strategy</strong><small>scope around business goals</small></div>
              <div className="sdp-floating-card sdp-floating-card-two"><span>02</span><strong>Build</strong><small>iterate with working software</small></div>
            </div>
          </div>
        </section>

        <section className="sdp-strip">
          <div className="sdp-container sdp-strip-inner">
            <span>Built with modern tools</span>
            <div className="sdp-tech-marquee">
              {item.technologies.map(([src, name]) => (
                <div className="sdp-tech-logo" key={name}><img src={src} alt={name} /><span>{name}</span></div>
              ))}
            </div>
          </div>
        </section>

        <section className="sdp-difference">
          <div className="sdp-container">
            <div className="sdp-section-head sdp-section-head-center">
              <span className="sdp-eyebrow">THE THEAPPFINITY DIFFERENCE</span>
              <h2>Built for the gap between a good idea and dependable production</h2>
              <p>We combine product thinking, design and engineering so decisions are made with the full delivery picture in view.</p>
            </div>
            <div className="sdp-compare-grid">
              <article className="sdp-compare-card sdp-muted-card">
                <span className="sdp-card-kicker">COMMON DELIVERY PROBLEMS</span>
                <ul>
                  <li>Long planning cycles before anything testable exists</li>
                  <li>Design, engineering and business goals drift apart</li>
                  <li>Testing and performance are left until late in the build</li>
                  <li>Integrations become fragile as requirements change</li>
                  <li>Launch happens without enough monitoring or documentation</li>
                </ul>
              </article>
              <article className="sdp-compare-card sdp-blue-card">
                <span className="sdp-card-kicker">HOW THEAPPFINITY BUILDS</span>
                <ul>
                  <li>Working flows are validated early and iterated continuously</li>
                  <li>Reusable components keep design and engineering aligned</li>
                  <li>Quality, performance and security are handled throughout</li>
                  <li>APIs and integrations are designed for maintainability</li>
                  <li>Handover includes source, documentation and a clear next-step plan</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="sdp-capabilities" id="capabilities">
          <div className="sdp-container">
            <div className="sdp-section-head">
              <span className="sdp-eyebrow">DEVELOPMENT CAPABILITIES</span>
              <h2>What we can build for you</h2>
              <p>Each engagement is scoped around the outcome you need rather than a fixed package of features.</p>
            </div>
            <div className="sdp-cap-grid">
              {item.capabilities.map((capability, index) => (
                <article className="sdp-cap-card" key={capability}>
                  <div className="sdp-cap-num">{String(index + 1).padStart(2, '0')}</div>
                  <h3>{capability}</h3>
                  <p>Planned and delivered around your users, workflows, systems and long-term maintainability.</p>
                  <span className="sdp-cap-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sdp-outcomes">
          <div className="sdp-container sdp-outcomes-grid">
            <div className="sdp-outcomes-media">
              <img src="/legacy/media/case-studies/highlands-brain/highlands-hero.webp" alt="TheAppfinity digital product work" />
              <div className="sdp-outcomes-stat"><strong>{item.title}</strong><span>strategy → design → build → launch</span></div>
            </div>
            <div className="sdp-outcomes-copy">
              <span className="sdp-eyebrow">BUSINESS OUTCOMES</span>
              <h2>Technology that supports the operation, not just the demo</h2>
              <div className="sdp-outcome-list">
                {item.outcomes.map((outcome) => <div key={outcome}><CheckIcon /><span>{outcome}</span></div>)}
              </div>
              <Link to="/contact" className="sdp-text-link">Discuss your use case <ArrowIcon /></Link>
            </div>
          </div>
        </section>

        <section className="sdp-process">
          <div className="sdp-container">
            <div className="sdp-section-head sdp-section-head-center">
              <span className="sdp-eyebrow">HOW A PROJECT FLOWS</span>
              <h2>One delivery path from discovery to improvement</h2>
            </div>
            <div className="sdp-process-grid">
              {[
                ['01','Discover','Goals, users, constraints, integrations and success metrics are mapped before build decisions are locked in.'],
                ['02','Design & Architecture','Flows, interfaces and technical architecture are shaped together so the product is buildable from the start.'],
                ['03','Build & Validate','Working increments are reviewed frequently, with QA and real feedback shaping priorities.'],
                ['04','Launch & Evolve','Deployment, monitoring, documentation and ongoing improvements continue after the first release.'],
              ].map(([num,title,text]) => <article key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="sdp-faq">
          <div className="sdp-container sdp-faq-grid">
            <div className="sdp-faq-intro"><span className="sdp-eyebrow">COMMON QUESTIONS</span><h2>{item.title} FAQs</h2><p>Key questions clients usually ask before we scope an engagement.</p></div>
            <div className="sdp-faq-list">
              {item.faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}><summary><span>{question}</span><b>+</b></summary><p>{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 && <section className="sdp-related">
          <div className="sdp-container">
            <div className="sdp-section-head"><span className="sdp-eyebrow">RELATED SERVICES</span><h2>Explore more from {item.category}</h2></div>
            <div className="sdp-related-grid">
              {related.map((relatedService) => <Link to={`/services/${relatedService.slug}`} key={relatedService.slug}><span>{relatedService.category}</span><h3>{relatedService.title}</h3><p>{relatedService.summary}</p><div>Explore <ArrowIcon /></div></Link>)}
            </div>
          </div>
        </section>}

        <section className="sdp-cta">
          <div className="sdp-container sdp-cta-card">
            <div><span className="sdp-eyebrow">BUILD WITH THEAPPFINITY</span><h2>Have a project in mind?</h2><p>Tell us what you are planning and we will map the right next step, stack and delivery approach.</p></div>
            <Link to="/contact" className="sdp-btn sdp-btn-white">Start a conversation <ArrowIcon /></Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
