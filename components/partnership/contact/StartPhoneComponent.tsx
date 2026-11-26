import React from "react";
import { CiMobile1 } from "react-icons/ci";
import Link from "next/link";

const StartPhoneComponent = () => {
  return (
    <div className="col-span-2 p-6 bg-[#EDF5F5] rounded-2xl hidden lg:block">
      <CiMobile1 className="text-[#196F79]" size={25} />
      <div className="pt-4">
        <h1 className="font-bold text-[#0F254A] text-lg">
          Start with your phone.
        </h1>
        <div className="text-[#617084] text-xs text-nowrap lg:text-sm leading-5">
          <p>No paperwork just yet.</p>
          <p>Confirm your number, then tell us</p>
          <p>a little about your store.</p>
        </div>
      </div>
      <div className="mt-10">
        <Link className="text-[#196F79] font-bold text-sm" href="/sign-in">
          Already a partner? Sign in
        </Link>
      </div>
    </div>
  );
};

export default StartPhoneComponent;
