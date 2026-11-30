import { useState } from 'react';
import { Link } from 'react-router-dom';
import CaseStudyCard from '../case-studies/CaseStudyCard';
import caseStudies from '../../data/caseStudies.json';
import { caseStudyCategories, caseStudyCategoryUrl } from '../../data/caseStudyCategories';

const featuredSlugs = ['iron-bird-fit', 'zendo-whatsapp-crm', 'accounting-inventory-erp'];
const featured = featuredSlugs.map((slug) => caseStudies.find((study) => study.slug === slug));

export default function FeaturedCaseStudies() {
  const [category, setCategory] = useState('All');
  const visible = category === 'All'
    ? featured
    : caseStudies.filter((study) => study.categories.includes(category)).slice(0, 3);

  return (
    <section id="featured-case-studies" className="appfinity-case-study featured-case-studies" aria-labelledby="featured-case-studies-title">
      <div className="shell">
        <div className="featured-case-studies-heading">
          <h2 id="featured-case-studies-title">Case Studies</h2>
          <p>Explore mobile apps, CRM platforms and ERP tools by category.</p>
        </div>
        <div className="case-index-filters" aria-label="Filter featured case studies" role="group">
          {caseStudyCategories.map((filter) => (
            <button key={filter} type="button" className={`uc-btn ${category===filter?'uc-btn-primary':'uc-btn-ghost'}`} onClick={() => setCategory(filter)} aria-pressed={category === filter}>
              {filter}
            </button>
          ))}
        </div>
        <div className="case-index-grid">
          {visible.map((study) => <CaseStudyCard key={study.slug} study={study} />)}
        </div>
        <div className="featured-case-studies-cta">
          <Link className="button uc-btn uc-btn-primary" to={caseStudyCategoryUrl(category)}>View All Case Studies</Link>
        </div>
      </div>
    </section>
  );
}
