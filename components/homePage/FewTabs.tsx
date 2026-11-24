import { HiOutlineShoppingBag } from "react-icons/hi";
import { VscLocation } from "react-icons/vsc";
import { FaRegClock } from "react-icons/fa6";

const items = [
  {
    id: 1,
    title: "Find your local favourites",
    description: "Add your address and explore stores.",
    icon: <VscLocation size={20} />,
  },
  {
    id: 2,
    title: "Choose what you love",
    description: "See your total before you order.",
    icon: <HiOutlineShoppingBag size={20} />,
  },
  {
    id: 3,
    title: "Follow it to your door",
    description: "Track your delivery along the way.",
    icon: <FaRegClock size={20} />,
  },
];

const FewTabs = () => {
  return (
    <div className="bg-white p-6 hidden md:block border border-[#617084] rounded-2xl my-10">
      <h2 className="font-bold text-[#0F254A]">A few taps. Then carry on.</h2>
      <div className="flex justify-between mt-4">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <div className="text-[#196F79]">{item.icon}</div>
            <div className="">
              <h2 className="text-sm font-bold">{item.title}</h2>
              <span className="text-[.7rem] text-[#617084]">
                {item.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FewTabs;
