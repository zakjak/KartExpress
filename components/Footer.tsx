"use client";

import Image from "next/image";
import { FaRegCopyright } from "react-icons/fa6";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  return (
    <>
      {pathname === "/" && (
        <div className="w-full py-8">
          <div className="lg:w-5xl w-[90%] mx-auto">
            <div className="md:flex items-center w-full justify-between">
              <div className="relative w-30 h-15">
                <Image
                  src="/images/home-page/app-logo-1.png"
                  className="absolute object-cover"
                  alt="KartExpress Logo"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className="flex text-xs gap-4 text-[#617084]">
                <Link href="/help">Help</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/partners">Partners</Link>
              </div>
            </div>

            <div className="md:flex justify-between hidden text-[#617084]">
              <div className="md:flex text-[0.6rem]  items-center gap-2 hidden">
                <FaRegCopyright />
                <span>KartExpress</span>
                <div className="w-0.5 h-0.5 rounded-2xl bg-[#617084]" />
                <span>Designed for everyday life.</span>
              </div>
              <div className="flex text-[0.6rem] items-center gap-2">
                <span>Concept preview</span>
                <div className="w-0.5 h-0.5 rounded-2xl bg-[#617084]" />
                <span>illustrative stores</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
