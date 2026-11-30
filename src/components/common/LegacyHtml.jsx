export default function LegacyHtml({ html, as: Tag = 'div', className = '' }) {
  const classes = ['legacy-html-root', className].filter(Boolean).join(' ');
  return <Tag className={classes} dangerouslySetInnerHTML={{ __html: html }} />;
}
