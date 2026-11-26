import PartnershipHeader from "@/components/partnership/contact/PartnershipHeader";
import StepComponent from "@/components/partnership/contact/StepComponent";

const page = () => {
  return (
    <div className="flex-1 h-ful px-10 py-8">
      <StepComponent />
      <PartnershipHeader title="" description="" />
    </div>
  );
};

export default page;
