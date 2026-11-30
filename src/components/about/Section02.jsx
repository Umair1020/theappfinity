import LegacyHtml from '../common/LegacyHtml';

const html = "<section class=\"abh-white\">\n<div class=\"abh-white-inner\">\n<p class=\"abh-desc\">TheAppFinity is a web and mobile app development company founded in 2024. We help businesses\n          turn ideas into reliable, user-friendly digital products, from custom websites and mobile apps to software\n          solutions built around their unique needs. Our team combines modern technology, thoughtful design, and\n          practical development to create products that are built to perform, scale, and deliver real business value.\n        </p>\n<div class=\"abh-stats\">\n<div class=\"abh-stat\">\n<div class=\"abh-stat-value\">3+</div>\n<div class=\"abh-stat-label\">Years of Experience</div>\n</div>\n<div class=\"abh-stat\">\n<div class=\"abh-stat-value\">150+</div>\n<div class=\"abh-stat-label\">Products Delivered</div>\n</div>\n<div class=\"abh-stat\">\n<div class=\"abh-stat-value\">2+</div>\n<div class=\"abh-stat-label\">Countries Served</div>\n</div>\n</div>\n</div>\n</section>";

export default function Section02() {
  return <LegacyHtml html={html} />;
}
