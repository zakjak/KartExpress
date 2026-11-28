import { CiMobile1 } from "react-icons/ci";
import PartnershipHeader from "./PartnershipHeader";
import StepComponent from "./StepComponent";
import Link from "next/link";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import React from "react";
import { Screen } from "./PartnerSetup";

type Props = {
  setCurrentScreen: React.Dispatch<React.SetStateAction<Screen>>;
};

const VerificationForm = ({ setCurrentScreen }: Props) => {
  return (
    <div className="flex-1 pl-8 pr-4 lg:py-8 max-w-7xl mx-auto">
      <StepComponent />
      <PartnershipHeader
        title={"Let’s confirm your number."}
        description={
          "This keeps your application connected to the right person."
        }
      />
      const
      <div>
        <form className="mt-6 flex flex-col gap-10">
          <div className="bg-white p-6 rounded-xl">
            <div className="flex flex-col gap-4 mb-4">
              <CiMobile1 size={25} className="text-[#196F79]" />
              <h1 className="text-2xl font-bold text-[#0F254A]">
                Enter your verification code
              </h1>
              <span className="text-[#617084]">
                We sent a 6-digit code to +233 24 ••• ••00.
              </span>
              <Link className="text-[#196F79] font-bold text-sm" href="">
                Change mobile number
              </Link>
            </div>
            <InputOTP
              pattern={REGEXP_ONLY_DIGITS}
              maxLength={6}
              className="w-full h-20 border rounded-lg mr-2 text-3xl"
            >
              <InputOTPGroup className=" w-full flex justify-between">
                <InputOTPSlot
                  className="w-full lg:h-20 border rounded-lg mr-2 text-3xl"
                  index={0}
                />
                <InputOTPSlot
                  className="w-full h-20 border rounded-lg mr-2 text-3xl"
                  index={1}
                />
                <InputOTPSlot
                  className="w-full h-20 border rounded-lg mr-2 text-3xl"
                  index={2}
                />
                <InputOTPSlot
                  className="w-full h-20 border rounded-lg mr-2 text-3xl"
                  index={3}
                />
                <InputOTPSlot
                  className="w-full h-20 border rounded-lg mr-2 text-3xl"
                  index={4}
                />
                <InputOTPSlot
                  className="w-full h-20 border rounded-lg mr-2 text-3xl"
                  index={5}
                />
              </InputOTPGroup>
            </InputOTP>

            <div className="flex flex-col text-xs gap-6 mt-6 text-[#617084]">
              <span>You can paste the entire code here.</span>
              <span>Resend code in 00:30</span>
            </div>
            <div className="text-xs text-[#617084] bg-[#F8FAFC] p-5 rounded-lg mt-6">
              <span>
                Having trouble? Request a new code or change your number.
              </span>
            </div>
          </div>
          <Separator />
          <div className="flex justify-between">
            <div className="flex items-center gap-6">
              <Button
                type="button"
                className="bg-white hover:bg-zinc-50 text-[#0F254A] border border-[#DFE6ED] rounded-xl font-bold px-8 py-6 cursor-pointer"
                onClick={() => setCurrentScreen("contact")}
              >
                Back
              </Button>
              <span className="text-xs hidden md:hidden">
                Your draft is saved as you go.
              </span>
            </div>

            <Button
              className="bg-[#0F254A] text-xs md:text-sm font-bold px-10 py-6 rounded-2xl"
              type="submit"
            >
              Verify & continue
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
// className="w-full h-20 border rounded-lg mr-2 text-3xl"
{
  /* <InputOTPGroup className=" w-full flex justify-between "></InputOTPGroup> */
}
{
  /* <InputOTP
            maxLength={6}
            // defaultValue="123456"
            pattern={REGEXP_ONLY_DIGITS}
            className=""
          ></InputOTP> */
}
export default VerificationForm;
