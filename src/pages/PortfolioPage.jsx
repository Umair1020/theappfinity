import { useSearchParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import PortfolioShowcase from '../components/home/PortfolioShowcase';

export default function PortfolioPage() {
  const [params] = useSearchParams();
  const requested = params.get('category')?.toLowerCase();
  const category = ['All','Web','App','Software','Marketing'].find(c => c.toLowerCase() === requested) || 'All';
  const filter = params.get('filter') || 'All';
  return (
    <PageShell title="Portfolio | TheAppfinity" description="Explore our complete portfolio of websites, mobile applications, software, and marketing projects.">
      <div className="af-portfolio-page">
        <PortfolioShowcase key={`${category}:${filter}`} fullPage initialCategory={category} initialFilter={filter} />
      </div>
    </PageShell>
  );
}
