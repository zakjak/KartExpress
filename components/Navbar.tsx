import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  return (
    <nav className="h-20 w-full flex items-center bg-white shadow">
      <div className="flex items-center justify-between lg:w-5xl w-[90%] mx-auto text-xs">
        {/* Logo */}
        <div className="relative h-12 w-24">
          <Image
            src={"/images/home-page/app-logo-1.png"}
            fill
            alt="Kart Express Logo"
            className="object-center absolute"
          />
        </div>

        {/* links */}
        <div className="flex gap-4 items-center">
          <Link href="/explore">Explore</Link>
          <Link href="/how-it-works">How it works</Link>
        </div>
        <div className="flex gap-4 items-center">
          {/* login */}
          <Link href="/" className="cursor-pointer">
            Log in
          </Link>
          {/* become partner */}
          <Link href="/partnership">
            <Button
              variant="outline"
              className="cursor-pointer text-[#0F254A] text-xs font-bold"
            >
              Become a partner
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
