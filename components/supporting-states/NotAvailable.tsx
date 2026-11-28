import React from "react";
import { GrLocation } from "react-icons/gr";
import { Button } from "../ui/button";

const NotAvailable = () => {
  return (
    <div className="bg-white border p-4 rounded-2xl">
      <GrLocation size={20} className="text-[#196F79]" />
      <div className="flex flex-col gap-3">
        <h1 className="text-[#0F254A] font-bold mt-2">
          We’re not at this address yet.
        </h1>
        <div className="flex flex-col text-[.6rem] text-[#617084]">
          <span>Try a nearby address, or ask to hear when</span>
          <span>delivery reaches your neighbourhood.</span>
        </div>
      </div>
      <div className="text-xs flex gap-4 mt-8">
        <Button className="text-xs px-6 py-4 hover:bg-blue-950 bg-[#0F254A] font-bold cursor-pointer">
          Try another address
        </Button>
        <Button className="bg-white px-6 py-4 hover:bg-white border border-[#DFE6ED] text-[#0F254A] cursor-pointer">
          notify me when available
        </Button>
      </div>
      <p className="text-[.6rem] mt-2  text-[#617084]">
        Notification signup is optional. Show consent before saving contact.
      </p>
    </div>
  );
};

export default NotAvailable;
