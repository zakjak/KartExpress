import PartnershipHeader from "@/components/partnership/contact/PartnershipHeader";
import ApplicationSaved from "@/components/supporting-states/ApplicationSaved";
import LostProgress from "@/components/supporting-states/LostProgress";
import NotAvailable from "@/components/supporting-states/NotAvailable";
import PathActivation from "@/components/supporting-states/PathActivation";
import PayoutComponent from "@/components/supporting-states/PayoutComponent";

const page = () => {
  return (
    <div className="p-6 lg:w-5xl w-[90%] mx-auto">
      <PartnershipHeader
        title="The details that keep people moving."
        description="Supporting states for customer discovery and merchant onboarding."
      />
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="">
          <PayoutComponent />
          <LostProgress />
        </div>
        <div className="">
          <NotAvailable />
          <ApplicationSaved />
          <PathActivation />
        </div>
      </div>
    </div>
  );
};

export default page;
