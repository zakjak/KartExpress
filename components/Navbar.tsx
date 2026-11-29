"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
const Navbar = ({ isHomePage }: { isHomePage: boolean }) => {
  return (
    <nav className="h-20 w-full flex items-center bg-white shadow col-span-4">
      <div className="flex items-center justify-between lg:w-5xl w-[90%] mx-auto text-xs">
        {/* Logo */}
        <Link href="/" className="relative h-12 w-24">
          <Image
            src={"/images/home-page/app-logo-1.png"}
            fill
            alt="Kart Express Logo"
            className="object-center absolute"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>

        {/* links */}
        {isHomePage ? (
          <div className="flex gap-4 items-center">
            <Link href="/explore">Explore</Link>
            <Link href="/how-it-works">How it works</Link>
          </div>
        ) : (
          <div className="flex gap-4 items-center">
            <Link
              href="/partnership"
              className="font-bold text-[#617084] hidden md:block"
            >
              PARTNER SETUP
            </Link>
          </div>
        )}

        <div className="flex gap-4 items-center">
          {/* login */}
          {isHomePage ? (
            <Link href="/" className="cursor-pointer">
              Log in
            </Link>
          ) : (
            <Link
              href="/"
              className="cursor-pointer text-[#196F79] font-bold hidden md:block"
            >
              Need help?
            </Link>
          )}

          {/* become partner */}
          <Link href="/partnership/contact" className="hidden md:block">
            <Button
              variant="outline"
              className="cursor-pointer text-[#0F254A] text-xs font-bold"
            >
              Become a partner
            </Button>
          </Link>
          <Button
            variant="ghost"
            className="block md:hidden hover:bg-transparent cursor-pointer text-[#196F79] text-xs font-bold"
          >
            Save & exit
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
