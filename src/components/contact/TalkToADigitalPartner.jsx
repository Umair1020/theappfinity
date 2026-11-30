import LegacyHtml from '../common/LegacyHtml';

const html = "<section class=\"relative flex min-h-[44svh] flex-col items-center justify-center px-6 pt-32 pb-14 text-center overflow-hidden md:min-h-[55vh] md:justify-end md:pt-16 md:pb-16 text-white\" style=\"background:#0a0a0a\">\n<div aria-hidden=\"true\" class=\"uc-aurora uc-aurora-a\" style=\"top:-40%;left:50%;margin-left:min(-32vw, -420px);width:min(64vw, 840px);height:min(64vw, 840px);background:radial-gradient(circle at 50% 55%, rgba(7,82,224,0.38), rgba(7,82,224,0) 68%)\">\n</div>\n<div aria-hidden=\"true\" class=\"uc-grain\"></div>\n<div style=\"position:relative;z-index:1\">\n<h1 class=\"uc-hero-rise max-w-4xl text-5xl font-bold leading-tight md:text-7xl\" style=\"--rise-d:0s\">Talk to a\n          Digital Partner</h1>\n<div class=\"uc-hero-rise mt-10 flex flex-wrap items-center justify-center gap-4\" style=\"--rise-d:0.22s\"></div>\n</div>\n</section>";

export default function TalkToADigitalPartner() {
  return <LegacyHtml html={html} />;
}
