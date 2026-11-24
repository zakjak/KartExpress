import { LuPlus } from "react-icons/lu";

const Clarity = () => {
  return (
    <div className="mt-8 mb-6 hidden md:block">
      <h2 className="font-bold text-[#0F254A]">
        A little clarity before you start.
      </h2>
      <div className="border-y mt-6">
        <div className="flex justify-between py-2">
          <div className="">
            <h2 className="text-xs font-bold text-[#0F254A]">
              Where can I order?
            </h2>
            <span className="text-[.6rem] text-[#617084]">
              Enter your address to see stores and delivery availability near
              you.
            </span>
          </div>
          <LuPlus />
        </div>

        <div className="border-t py-2">
          <h2 className="text-xs font-bold text-[#0F254A]">
            Can I add my own store?
          </h2>
          <span className="text-[.6rem] text-[#617084]">
            {
              "Yes Start your application, save your progress and finish when you're ready."
            }
          </span>
        </div>
      </div>
    </div>
  );
};

export default Clarity;
