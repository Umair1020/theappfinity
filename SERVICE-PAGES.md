# TheAppfinity Service Pages

This build includes dedicated routes for all 28 service categories in the Services directory. The existing TheAppfinity header/footer and project assets are preserved, while the new detail pages use reusable React data + one editable JSX template.

## AI & Automation
- /services/ai-development
- /services/agentic-ai
- /services/ai-automation
- /services/ai-integration
- /services/conversational-ai
- /services/claude-code-ai-for-teams
- /services/generative-ai
- /services/ai-powered-qa-testing

## Engineering & Apps
- /services/custom-software-development
- /services/enterprise-application-development
- /services/react-development
- /services/web-app-development
- /services/mobile-app-development
- /services/ui-ux-design
- /services/web-mobile-applications

## No-Code, Backend & MVP
- /services/no-code-development
- /services/xano-development
- /services/mvp-development
- /services/lovable-development
- /services/node-js-development

## Cloud, Data & Workspace
- /services/cloud-and-devops
- /services/data-analytics-and-science
- /services/business-intelligence-dashboards
- /services/google-workspace

## Industry Solutions
- /services/fintech-app-development
- /services/healthcare-app-development
- /services/real-estate-app-development
- /services/travel-app-development

## Editing
- `src/data/serviceData.js` — titles, copy, capabilities, technologies, images and FAQs for every service.
- `src/pages/ServiceDetailPage.jsx` — shared page structure used by all service routes.
- `src/styles/service-detail.css` — all service detail page styling and responsive layout.
- `src/components/layout/Header.jsx` / `Footer.jsx` — existing TheAppfinity header/footer.

The `dist/` folder also contains a deployable service-detail renderer so the new routes work in the supplied compiled build without changing the existing visual site bundle.
