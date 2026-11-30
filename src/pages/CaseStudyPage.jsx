import { useEffect, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import LegacyHtml from '../components/common/LegacyHtml';
import PageShell from '../components/layout/PageShell';
import useAppScreenshotGallery from '../hooks/useAppScreenshotGallery';
import caseStudies from '../data/caseStudies.json';
import '../styles/case-study.css';
import '../styles/case-studies.css';

const articles = import.meta.glob('../data/case-study-content/*/body.html', { eager: true, query: '?raw', import: 'default' });
const layouts = import.meta.glob('../data/case-study-content/*/layout.css', { eager: true, query: '?inline', import: 'default' });

function CaseStudyArticle({ study }) {
  const [screen, setScreen] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const content = useRef(null);
  const mobile = study.categories.includes('Mobile Apps');
  useAppScreenshotGallery(content);

  useEffect(() => {
    if (screen && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [screen]);

  function openScreen(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[data-screen]');
    if (!link || typeof dialog.current?.showModal !== 'function') return;
    const image = link.querySelector('img');
    if (!image) return;
    event.preventDefault();
    const sourceGallery = link.closest('[data-app-gallery]');
    opener.current = link.closest('figure[aria-hidden="true"]')
      ? Array.from(sourceGallery.querySelectorAll('figure:not([aria-hidden]) a[data-screen]')).find((original) => original.href === link.href)
      : link;
    setScreen({ title: link.dataset.screen, src: link.href, alt: image.alt });
  }

  function closeScreen() {
    setScreen(null);
    opener.current?.focus({ preventScroll: true });
  }

  return (
    <PageShell title={`${study.title} | TheAppfinity Case Studies`} description={study.description}
      pageCss={layouts[`../data/case-study-content/${study.layout}/layout.css`]}
    >
      <div ref={content} className={`appfinity-case-study${mobile ? ' mobile-case-study' : ''}`} onClick={openScreen}>
        <LegacyHtml html={articles[`../data/case-study-content/${study.slug}/body.html`]} />
        <p className="shell case-study-attribution">{study.attribution}</p>
        <dialog
          id="screen-dialog"
          ref={dialog}
          aria-labelledby="screen-title"
          onClose={closeScreen}
          onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}
        >
          <form method="dialog">
            <h2 id="screen-title">{screen?.title}</h2>
            <button className="button small" autoFocus>Close</button>
          </form>
          {screen && <img id="screen-preview" src={screen.src} alt={screen.alt} />}
        </dialog>
      </div>
    </PageShell>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? <CaseStudyArticle key={study.slug} study={study} /> : <Navigate to="/case-studies" replace />;
}
