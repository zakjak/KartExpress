"use client";
import { useState } from "react";
import ContactForm from "./ContactForm";
import StartPhoneComponent from "./StartPhoneComponent";
import VerificationForm from "./VerificationForm";
import StepComponent from "./StepComponent";

export type Screen = "contact" | "verify";

const PartnerSetup = () => {
  const [currrentScreen, setCurrrentScreen] = useState<Screen>("contact");

  const handleSendCode = async () => {
    // Call your API to send verification code here

    setCurrrentScreen("verify");
  };
  return (
    <div>
      {currrentScreen === "contact" ? (
        <div className="lg:grid lg:grid-cols-5 items-start gap-4">
          <StepComponent />
          <ContactForm onSendCode={handleSendCode} />
          <StartPhoneComponent />
        </div>
      ) : (
        <VerificationForm setCurrentScreen={setCurrrentScreen} />
      )}
    </div>
  );
};

export default PartnerSetup;
