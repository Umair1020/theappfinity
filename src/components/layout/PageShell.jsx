import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import useLegacyEnhancements from '../../hooks/useLegacyEnhancements';

export default function PageShell({ title, description = '', pageCss = '', mainClassName = '', children }) {
  useLegacyEnhancements();

  useEffect(() => {
    document.title = title || 'The Appfinity';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
    window.scrollTo(0, 0);
  }, [title, description]);

  return (
    <>
      {pageCss ? <style dangerouslySetInnerHTML={{ __html: pageCss }} /> : null}
      <Header />
      <main className={mainClassName || undefined}>{children}</main>
      <Footer />
    </>
  );
}
