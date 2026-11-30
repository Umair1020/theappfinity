import { Link, useSearchParams } from 'react-router-dom';
import CaseStudyCard from '../components/case-studies/CaseStudyCard';
import { caseStudyCategories, caseStudyCategoryUrl } from '../data/caseStudyCategories';
import PageShell from '../components/layout/PageShell';
import caseStudies from '../data/caseStudies.json';
import '../styles/case-study.css';
import '../styles/case-studies.css';

export default function CaseStudiesPage() {
  const [params] = useSearchParams();
  const requestedCategory = params.get('category')?.toLowerCase().replaceAll(' ', '-');
  const category = caseStudyCategories.find((item) => item.toLowerCase().replaceAll(' ', '-') === requestedCategory) ?? 'All';
  const visible = category === 'All' ? caseStudies : caseStudies.filter((study) => study.categories.includes(category));

  return (
    <PageShell title="Case Studies | TheAppfinity" description="Explore mobile app, CRM and ERP case studies, including customer workflows, accounting integrations and business operations.">
      <div className="appfinity-case-study case-study-index">
        <div className="hero-background" aria-hidden="true"><span /><span /><span /></div>
        <section className="shell case-index-intro">
          <h1>Case <span>Studies</span></h1>
          <p className="lede">Explore mobile apps, CRM and ERP products, from customer conversations and client portals to inventory and accounting workflows.</p>
        </section>
        <section className="shell case-index-projects" aria-label="Case study projects">
          <nav className="case-index-filters" aria-label="Filter case studies">
            {caseStudyCategories.map((filter) => (
              <Link
                key={filter}
                to={caseStudyCategoryUrl(filter)}
                aria-current={category === filter ? 'true' : undefined}
              >
                {filter}
              </Link>
            ))}
          </nav>
          <div className="case-index-grid">
            {visible.map((study, index) => (
              <CaseStudyCard key={study.slug} study={study} eager={index < 3} />
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
