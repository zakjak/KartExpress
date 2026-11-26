import ContactForm from "@/components/partnership/contact/ContactForm";
import PartnershipHeader from "@/components/partnership/contact/PartnershipHeader";
import StepComponent from "@/components/partnership/contact/StepComponent";
import StartPhoneComponent from "@/components/partnership/contact/StartPhoneComponent";

const page = () => {
  return (
    <div className="flex-1 pl-8 pr-4 lg:py-8 max-w-7xl mx-auto">
      <StepComponent />
      <PartnershipHeader
        title={"First a way to reach you."}
        description={"Use the details of the person who wil manage this store"}
      />
      <div className="lg:grid lg:grid-cols-5 items-start gap-4">
        <ContactForm />
        <StartPhoneComponent />
      </div>
    </div>
  );
};

export default page;
