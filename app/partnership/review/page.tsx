import PartnershipHeader from "@/components/partnership/contact/PartnershipHeader";
import StepComponent from "@/components/partnership/contact/StepComponent";
import ReviewComponent from "@/components/review/ReviewComponent";

const page = () => {
  return (
    <div className="flex-1 h-ful px-10 py-8 max-w-7xl mx-auto">
      <StepComponent />
      <PartnershipHeader
        title="Set your store up for smooth orders."
        description="Tell customers when you’re open and give riders time to collect."
      />
      <ReviewComponent />
    </div>
  );
};

export default page;
