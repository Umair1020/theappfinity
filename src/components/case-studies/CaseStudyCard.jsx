import { Link } from 'react-router-dom';

export default function CaseStudyCard({ study, eager = false }) {
  return (
    <Link className="case-index-card" to={`/case-studies/${study.slug}`}>
      <div className={`case-index-image${study.categories.includes('Mobile Apps') || study.slug === 'zendo-whatsapp-crm' ? ' case-index-portrait' : ''}`}>
        <img src={study.image} alt={study.imageAlt} loading={eager ? 'eager' : 'lazy'} />
      </div>
      <div className="case-index-copy">
        <div className="case-index-categories">{study.categories.map((item) => <span key={item}>{item}</span>)}</div>
        <h2>{study.title}</h2>
        <p>{study.summary}</p>
        <span className="case-index-read">Read case study</span>
      </div>
    </Link>
  );
}
