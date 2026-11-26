"use client";

import { usePartnerPageCount } from "@/lib/store/PartnershipPageCount";
import { usePathname } from "next/navigation";
import { pages } from "../SidebarComponent";

const StepComponent = () => {
  const page = usePartnerPageCount((state) => state.page);
  const pathname = usePathname();
  const currentPage = pages.find((page) => pathname.endsWith(`/${page.href}`));

  const pageNumber = currentPage?.id ?? 1;

  return (
    <div className="flex w-[90%] justify-between mt-8 lg:mt-2">
      <span className="font-bold text-[.7rem] text-[#196F79] bg-[#EDF5F3] py-2 px-3 rounded-full">
        Step {pageNumber} OF {pages.length}
      </span>
      <div className="flex gap-1 items-center text-[#617084] text-[.6rem]">
        <span>Draft</span>
        <div className="w-[.1rem] h-[.1rem] rounded-full bg-[#617084]" />
        <span>Not submitted</span>
      </div>
    </div>
  );
};

export default StepComponent;
