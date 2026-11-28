import PartnershipHeader from "@/components/partnership/contact/PartnershipHeader";
import StepComponent from "@/components/partnership/contact/StepComponent";
import PayoutsForm from "@/components/payouts/PayoutsForm";

const page = () => {
  return (
    <div className="flex-1 h-ful px-10 py-8 max-w-7xl mx-auto">
      <StepComponent />
      <PartnershipHeader
        title="A few details to get you ready."
        description="Verify your business and choose where you’d like to receive your payouts."
      />
      <PayoutsForm />
    </div>
  );
};

export default page;
