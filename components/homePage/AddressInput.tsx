import React from "react";
import { VscLocation } from "react-icons/vsc";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const AddressInput = () => {
  return (
    <div className="md:flex items-center md:bg-white mt-6 md:mt-8 md:p-0 rounded-2xl">
      <div className="flex bg-white gap-2 p-4 rounded-2xl border md:border-0 border-[#DFE6ED] w-full">
        <VscLocation className="text-[#196F79]" size={30} />
        <Input
          placeholder="Enter your delivery address"
          className="flex-1 border-0 focus:ring-0! "
        />
      </div>

      <Button className="bg-[#FF7A00] md:mt-0 mt-4 px-8 py-6 hover:bg-orange-400 text-[#0F254A] font-bold cursor-pointer rounded-2xl w-full md:w-fit">
        Find stores
      </Button>
    </div>
  );
};

export default AddressInput;
