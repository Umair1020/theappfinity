import LegacyHtml from '../common/LegacyHtml';

const html = "<section class=\"relative flex flex-col items-center justify-center px-6 text-center text-white overflow-hidden\" style=\"background:#0a0a0a;padding-top:calc(var(--header-height) + 64px);padding-bottom:64px\">\n<div aria-hidden=\"true\" class=\"uc-aurora uc-aurora-a\" style=\"top:-45%;left:50%;margin-left:min(-30vw, -390px);width:min(60vw, 780px);height:min(60vw, 780px);background:radial-gradient(circle at 50% 55%, rgba(7,82,224,0.4), rgba(7,82,224,0) 68%)\">\n</div>\n<div aria-hidden=\"true\" class=\"uc-grain\"></div>\n<div style=\"position:relative;z-index:1;max-width:900px\">\n<h1 class=\"uc-hero-rise\" style=\"--rise-d:0s;font-family:var(--font-display);font-size:clamp(2rem, 4vw, 3.25rem);font-weight:700;line-height:1.15;letter-spacing:-0.02em;margin:0\">\n          Privacy Policy</h1>\n</div>\n</section>";

export default function PrivacyPolicy() {
  return <LegacyHtml html={html} />;
}
