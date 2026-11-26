"use client";

import { usePartnerPageCount } from "@/lib/store/PartnershipPageCount";
import { pages } from "../SidebarComponent";
import { usePathname, useRouter } from "next/navigation";

const PartnershipHeader = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  const pathname = usePathname();
  const currentPage = pages.find((page) => pathname.endsWith(`/${page.href}`));
  const updatePageNumber = usePartnerPageCount(
    (state) => state.increasePageNumber,
  );
  const router = useRouter();

  const handlePageRoute = (href: string, id: number) => {
    updatePageNumber(id);
    router.push(`/partnership/${href}`);
  };

  const pageNumber = currentPage?.id ?? 1;

  return (
    <div className="mt-2 flex flex-col gap-1 text-[#617084] mb-5">
      <h1 className="text-[2.1rem] leading-9 font-bold text-[#0F254A] w-[60%] md:w-full">
        {title}
      </h1>
      <span className="text-[.7rem]">{description}</span>
      <div className="grid grid-cols-5 gap-2 my-6 md:my-0 md:hidden">
        {pages.map((page) => {
          return (
            <div
              onClick={() => handlePageRoute(page.href, page.id)}
              key={page.id}
              className={`w-full h-1 rounded-full ${pageNumber >= page.id ? "bg-[#196F79]" : "bg-[#DFE6ED]"}`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default PartnershipHeader;
