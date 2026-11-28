import { GoShieldCheck } from "react-icons/go";
import { Button } from "../ui/button";
import Link from "next/link";

const ApplicationSaved = () => {
  return (
    <div className="bg-white border p-4 rounded-2xl mt-4">
      <GoShieldCheck size={20} className="text-[#196F79]" />
      <div className="flex flex-col gap-3">
        <h1 className="text-[#0F254A] font-bold mt-2">
          Your application is saved.
        </h1>
        <div className="flex flex-col text-[.6rem] text-[#617084]">
          <span>Come back with your verified mobile number</span>
          <span>to pick up where you left off.</span>
        </div>
      </div>
      <div className="text-xs flex gap-4 mt-8">
        <Button className="text-xs px-6 py-4 hover:bg-blue-950 bg-[#0F254A] font-bold cursor-pointer">
          Continue application
        </Button>
        <Link href="/">
          <Button className="bg-white px-6 py-4 hover:bg-white border border-[#DFE6ED] text-[#0F254A] cursor-pointer">
            Return to homepage
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ApplicationSaved;
