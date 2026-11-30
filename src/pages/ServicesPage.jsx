import PageShell from '../components/layout/PageShell';
import ShipAIProductsToProductionWithoutRebuilding from '../components/services/ShipAIProductsToProductionWithoutRebuilding';
import Section02 from '../components/services/Section02';
import Section28ServicesOnePartner from '../components/services/Section28ServicesOnePartner';
import BuiltAndShippedEndToEnd from '../components/services/BuiltAndShippedEndToEnd';
import PickTheEngagementModelThatFits from '../components/services/PickTheEngagementModelThatFits';
import HowAProjectFlows from '../components/services/HowAProjectFlows';
import EngineeringInsights from '../components/services/EngineeringInsights';
import NeedTalentInsteadOfAProjectTeam from '../components/services/NeedTalentInsteadOfAProjectTeam';
import CommonQuestions from '../components/services/CommonQuestions';
import TellUsWhatYouAreEvaluating from '../components/services/TellUsWhatYouAreEvaluating';

const pageCss = "#nprogress{pointer-events:none}#nprogress .bar{background:#0752E0;position:fixed;z-index:1600;top: 0;left:0;width:100%;height:3px}#nprogress .peg{display:block;position:absolute;right:0;width:100px;height:100%;box-shadow:0 0 10px #0752E0, 0 0 5px #0752E0;opacity:1;-webkit-transform:rotate(3deg) translate(0px,-4px);-ms-transform:rotate(3deg) translate(0px,-4px);transform:rotate(3deg) translate(0px,-4px)}#nprogress .spinner{display:block;position:fixed;z-index:1600;top: 15px;right:15px}#nprogress .spinner-icon{width:18px;height:18px;box-sizing:border-box;border:2px solid transparent;border-top-color:#0752E0;border-left-color:#0752E0;border-radius:50%;-webkit-animation:nprogress-spinner 400ms linear infinite;animation:nprogress-spinner 400ms linear infinite}.nprogress-custom-parent{overflow:hidden;position:relative}.nprogress-custom-parent #nprogress .bar,.nprogress-custom-parent #nprogress .spinner{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0deg)}100%{-webkit-transform:rotate(360deg)}}@keyframes nprogress-spinner{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}";

export default function ServicesPage() {
  return (
    <PageShell title="AI Native Software Engineering Services | TheAppfinity" description="AI, software, web, mobile, cloud, data and product design services from TheAppfinity." pageCss={pageCss}>
      <ShipAIProductsToProductionWithoutRebuilding />
      <Section02 />
      <Section28ServicesOnePartner />
      <BuiltAndShippedEndToEnd />
      <PickTheEngagementModelThatFits />
      <HowAProjectFlows />
      <EngineeringInsights />
      <NeedTalentInsteadOfAProjectTeam />
      <CommonQuestions />
      <TellUsWhatYouAreEvaluating />
    </PageShell>
  );
}
