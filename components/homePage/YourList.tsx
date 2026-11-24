import { HiOutlineShoppingBag } from "react-icons/hi";
import { PiForkKnife } from "react-icons/pi";
import { CiShop } from "react-icons/ci";
import { BsBoxSeam } from "react-icons/bs";

const items = [
  {
    id: 1,
    title: "Restaurants",
    description: "Something delicious",
    icon: <PiForkKnife />,
    bg: "#FFF1E5",
  },
  {
    id: 2,
    title: "Groceries",
    description: "Fresh for the week",
    icon: <HiOutlineShoppingBag />,
    bg: "#E8F3EE",
  },
  {
    id: 3,
    title: "Bakeries & cafés",
    description: "Your everyday pick-me-up",
    icon: <CiShop />,
    bg: "#F4EFEA",
  },
  {
    id: 4,
    title: "Everyday essentials",
    description: "The things you need",
    icon: <BsBoxSeam />,
    bg: "#EAF0F7",
  },
];

const YourList = () => {
  return (
    <div className="my-6">
      <h2 className="font-bold text-[#0F254A]">{"What's on your list?"}</h2>
      <span className="text-xs text-[#617084] hidden md:block">
        A craving a top-up, or a little treat.
      </span>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 justify-between mt-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-2 items-center bg-white border border-[#DFE6ED] p-2 rounded-lg"
          >
            <div
              style={{ backgroundColor: item.bg }}
              className="text-[#196F79] p-2 rounded-lg"
            >
              {item.icon}
            </div>
            <div className="">
              <h2 className="text-sm font-bold text-[#0F254A]">{item.title}</h2>
              <span className="text-[.6rem] text-[#617084]">
                {item.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YourList;
