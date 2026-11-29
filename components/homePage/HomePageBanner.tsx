import Image from "next/image";
import { HiOutlineShoppingBag } from "react-icons/hi";
import AddressInput from "./AddressInput";

const HomePageBanner = () => {
  return (
    <div className="grid md:grid-cols-2 md:h-124 bg-[#F0F6F4] mt-10 rounded-3xl">
      <div className="w-[90%] mx-auto mt-6">
        <span className="text-[12px] bg-[#E1EFEB] text-[#196F79] font-bold py-1 px-2 rounded-2xl">
          GOOD THINGS. CLOSER.
        </span>
        <h3 className="text-[30px] md:text-4xl font-black my-4 md:my-6 text-[#0F254A]">
          Your neighbourhood. <br />{" "}
          <span className="text-[#196F79]">Delivered.</span>
        </h3>
        <div className="text-xs hidden md:block">
          <span className="text-[#617084]">
            From your favourite meal to the everyday essentials.
          </span>
          <br />
          <span className="text-[#617084]">
            Discover local stores. We’ll bring them to your door.
          </span>
        </div>
        <div className="text-xs block md:hidden">
          <span className="text-[#617084]">Great meals. Fresh groceries.</span>
          <br />
          <span className="text-[#617084]">
            Your local favourites, to your door.
          </span>
        </div>

        <AddressInput />

        <p className="hidden md:block my-2 text-[.6rem] text-[#617084]">
          Street, area or GhanaPost GPS address
        </p>
        <div className="text-xs gap-4 hidden md:flex">
          <span className="font-black text-[#196F79]">
            Made for local life.
          </span>
          <span className="text-[#617084]">Food. Groceries. More.</span>
        </div>
      </div>
      <div
        className="relative h-80 w-[80%] mx-auto
       md:h-[90%] md:w-[95%] my-6 md:my-auto "
      >
        <Image
          src="/images/home-page/home-banner.png"
          loading="eager"
          fill
          className="absolute"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          alt="Groceries, bowl of rice with plantain and turkey. beside it are avocado, lettuce, tomatoes, pineapple and a blue bag "
        />
        <div className="absolute bottom-2 left-2 md:flex hidden items-center gap-2 w-75 py-2 px-3 bg-white rounded-2xl leading-5">
          <HiOutlineShoppingBag size={25} className="text-[#196F79]" />
          <div className="">
            <h2 className="font-semibold text-[#0F254A]">
              Good food. Fresh finds.
            </h2>
            <span className="text-xs text-[#617084]">
              One simple way to order
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePageBanner;
