import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { CiShop } from "react-icons/ci";

const Partnership = () => {
  return (
    <div className="bg-[#0F254A] rounded-2xl p-6 md:grid md:grid-cols-2">
      <div className="flex flex-col items-start">
        <span className="text-[.6rem] text-[#CFEBEB] font-bold bg-[#234161] py-1 px-2 rounded-2xl">
          FOR LOCAL BUSINESS
        </span>
        <h2 className="text-2xl text-white font-bold mt-2">
          Your next customer <br />
          is closer than you think.
        </h2>
        <span className="mt-6 text-[#C7D3E1] text-xs">
          Put your store on KartExpress. take orders, organize <br />
          pickups and grow beyond your shopfront.
        </span>
        <Link href="/" className="mt-6 w-full md:w-50">
          <Button className="bg-[#FF7A00] w-full text-[#0F254A] font-bold text-xs py-5 px-8">
            Become a partner
          </Button>
        </Link>
      </div>
      <div className="bg-white rounded-2xl p-4 hidden md:block">
        <h2 className="text-sm font-bold text-[#0F254A]">
          Your store, ready for more.
        </h2>
        <div className="flex justify-between text-xs items-center">
          <span className="text-[#617084]">Orders</span>
          <span className="bg-[#EDF5F3] py-1 px-4 rounded-2xl text-[#196F79]">
            Preview
          </span>
        </div>
        <h2 className="text-[#0F254A] text-sm font-bold my-2">
          one clear place to manage them.
        </h2>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-[#F8FAFC] p-2 rounded-xl">
            <span>
              <HiOutlineShoppingBag className="text-[#196F79]" />
            </span>
            <div className="leading-4">
              <h2 className="text-xs font-bold text-[#0F254A]">
                Your catalogue
              </h2>
              <span className="text-[.6rem]">
                Items, prices and availability
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-xl bg-[#F8FAFC]">
            <span>
              <CiShop className="text-[#196F79]" />
            </span>
            <div className="leading-4">
              <h2 className="text-xs font-bold text-[#0F254A]">
                Your catalogue
              </h2>
              <span className="text-[.6rem]">
                Items, prices and availability
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partnership;
