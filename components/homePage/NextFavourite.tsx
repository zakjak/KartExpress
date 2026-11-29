import Image from "next/image";
import { VscLocation } from "react-icons/vsc";

const items = [
  {
    id: 1,
    image: "/images/home-page/jollof-table.png",
    title: "The Jollof Table",
    description: "Ghanaian favourites",
    isDot: true,
  },
  {
    id: 2,
    image: "/images/home-page/market.png",
    title: "Neighbourhood Market",
    description: "Fruit, vegetables & pantry staples",
    isDot: false,
  },
  {
    id: 3,
    image: "/images/home-page/basket.png",
    title: "The Daily Basket",
    description: "Fresh food & everyday essentials",
    isDot: false,
  },
];

const NextFavourite = () => {
  return (
    <div className="mb-6">
      <h2 className="font-bold text-[#0F254A]">Find your next favourite.</h2>
      <span className="text-xs text-[#617084] hidden md:block my-2">
        Explore the kind of good things you can find on KartExpress.
      </span>
      <div className="flex items-center text-[#617084] text-xs gap-1 md:hidden">
        <span className="  my-2">Sample stores</span>
        <div className="w-[.1rem] h-[.1rem] bg-[#617084] rounded-full" />
        <span>Add your address to explore</span>
      </div>

      <div className="grid md:grid-cols-3 gap-3 lg:gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`${item.id === 3 ? "hidden md:block" : ""}`}
          >
            <div className="relative w-full h-56.5 rounded-2xl overflow-hidden">
              <Image
                src={item.image}
                alt={`${item.title}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="absolute object-center object-cover"
              />
            </div>
            <h2 className="mt-4">{item.title}</h2>
            <div className="flex items-center gap-1 text-xs text-[#617084]">
              <span className=" ">{item.description}</span>
              {item.isDot && (
                <div className="flex items-center gap-1">
                  <div className="w-[.1rem] h-[.1rem] bg-[#617084] rounded-full" />
                  <span>Meals</span>
                </div>
              )}
            </div>
            <div className="bg-[#DFE6ED] w-full h-[.1rem] hidden md:block my-2" />
            <div className="hidden md:flex items-center mt-2 text-[.7rem] text-[#196F79]">
              <VscLocation className="text-[#196F79]" size={20} />
              <span>Add your address for delivery options</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NextFavourite;
