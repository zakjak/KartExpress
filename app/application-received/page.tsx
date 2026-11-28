import Navbar from "@/components/Navbar";
import { Separator } from "@/components/ui/separator";
import { CiShop, CiWallet } from "react-icons/ci";
import { FaCheck } from "react-icons/fa6";
import { HiOutlineShieldCheck } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const data = [
  {
    id: 1,
    title: "We review your details",
    description: "Your business, documents and payout account are checked.",
    icon: <HiOutlineShieldCheck size={25} />,
  },
  {
    id: 2,
    title: "You review your agreement",
    description: "Confirm your rates, payout schedule and partner terms.",
    icon: <CiWallet size={25} />,
  },
  {
    id: 3,
    title: "Together, we get you live",
    description:
      "Finish your catalogue and check your store before activation.",
    icon: <CiShop size={25} />,
  },
];

const page = () => {
  return (
    <div className="">
      <Navbar isHomePage={true} />
      <div className="bg-white p-4 w-[80%] mx-auto mt-6 rounded-2xl border">
        <div className="flex flex-col items-center justify-center">
          <div className="bg-[#E5F6EC] text-[#178346] p-4 rounded-full">
            <FaCheck size={18} />
          </div>
          <span className="text-[.5rem] mt-4 bg-[#E5F6EC] text-[#196F79] font-bold px-2 py-1 rounded-2xl ">
            APPLICATION RECEIVED
          </span>
          <div className="flex flex-col items-center mt-4 text-[.6rem] text-[#617084]">
            <span className="">
              Thanks, Ama. We’ve received The Jollof Table’s application.
            </span>
            <span>{"We’ll contact you if anything else is needed."}</span>
          </div>
        </div>

        <Separator className="my-6" />
        <div className="">
          <h1 className="font-bold text-[#0F254A] text-sm">
            What happens next
          </h1>
          {data.map((d) => (
            <div key={d.id} className="flex items-start gap-3 mt-4">
              <div className="text-[#196F79] bg-[#EDF5F3] p-2 rounded-xl">
                {d.icon}
              </div>
              <div className="">
                <h3 className="text-xs font-bold text-[#0F254A]">{d.title}</h3>
                <span className="text-[.6rem] text-[#617084]">
                  {d.description}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <Button className="bg-[#0F254A] hover:bg-blue-950 text-xs px-6 py-4 font-bold">
            View application status
          </Button>
        </div>
      </div>
      <div className="flex flex-col items-center mt-5">
        <span className="text-[.7rem] text-[#617084]">
          You can return using your verified mobile number.
        </span>
        <Link href="/" className="text-[#196F79] font-bold text-[.6rem] mt-4">
          Back to KartExpress
        </Link>
      </div>
    </div>
  );
};

export default page;
