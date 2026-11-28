"use client";

import { usePartnerPageCount } from "@/lib/store/PartnershipPageCount";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoShieldCheckmarkOutline } from "react-icons/io5";

export const pages = [
  {
    id: 1,
    title: "Your contact",
    text: "A person we can reach",
    href: "contact",
  },
  {
    id: 2,
    title: "Your store",
    text: "Where customers find you",
    href: "store",
  },
  {
    id: 3,
    title: "Operations & catalogue",
    text: "How your store works",
    href: "operations",
  },
  {
    id: 4,
    title: "Verification & payouts",
    text: "Getting your business ready",
    href: "payouts",
  },
  {
    id: 5,
    title: "Review & submit",
    text: "One last look",
    href: "review",
  },
];

const SidebarComponent = () => {
  const pathname = usePathname();

  const updatePageNumber = usePartnerPageCount(
    (state) => state.increasePageNumber,
  );

  return (
    <div className="md:w-70 lg:w-80 bg-whit border p-8 hidden md:flex flex-col">
      <h1 className="text-xl font-bold text-[#0F254A]">
        {"Let's grow your store."}
      </h1>
      <div className="text-[#617084] mt-2">
        <p className="text-xs">A few details now.</p>
        <p className="text-xs">A smoother start later.</p>
      </div>

      <div className="flex flex-col mt-6 flex-1">
        {pages.map((page) => (
          <Link
            className={`flex items-center gap-3 py-3 px-2 ${pathname === `/partnership/${page.href}` ? "bg-[#EDF5F5] rounded-xl" : ""}`}
            key={page.id}
            href={`/partnership/${page.href}`}
            onClick={() => updatePageNumber(page.id)}
          >
            <span
              className={`flex items-center justify-center rounded-full font-bold w-8 h-8 text-sm ${pathname === `/partnership/${page.href}` ? " bg-[#196F79] text-white " : "bg-[#EFF2F6] text-[#617084]"}`}
            >
              {page.id}
            </span>
            <div className="flex flex-col gap-1">
              <span
                className={`font-bold text-xs ${pathname === `/partnership/${page.href}` ? "text-[#196F79] " : ""}`}
              >
                {page.title}
              </span>
              <span
                className={`text-[.6rem] text-[#617084] ${pathname === `/partnership/${page.href}` ? " " : ""}`}
              >
                {page.text}
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="bg-[#F8FAFC] px-5 py-7 rounded-2xl border border-gray-200">
        <div className="flex items-center gap-2 text-sm font-bold">
          <IoShieldCheckmarkOutline size={22} className="text-[#196F79]" />
          <span className="text-[#0F254A] text-[.6rem]">
            Your progress, kept safe.
          </span>
        </div>
        <div className="text-[.6rem] flex flex-col mt-3 text-[#617084] ">
          <span>Save and return whenever you need.</span>
          <span>Your store goes live after review</span>
        </div>
      </div>
    </div>
  );
};

export default SidebarComponent;
