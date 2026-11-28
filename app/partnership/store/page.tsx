import PartnershipHeader from "@/components/partnership/contact/PartnershipHeader";
import StepComponent from "@/components/partnership/contact/StepComponent";
import StoreForm from "@/components/partnership/store/StoreForm";

const page = () => {
  return (
    <div className="flex-1 h-ful px-10 py-8 max-w-7xl mx-auto">
      <StepComponent />
      <PartnershipHeader
        title="Make your store easy to find."
        description="Add the storefront customers will see and the address riders will collect from."
      />
      <StoreForm />
    </div>
  );
};

export default page;
