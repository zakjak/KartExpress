import Clarity from "@/components/homePage/Clarity";
import FewTabs from "@/components/homePage/FewTabs";
import HomePageBanner from "@/components/homePage/HomePageBanner";
import NextFavourite from "@/components/homePage/NextFavourite";
import Partnership from "@/components/homePage/Partnership";
import YourList from "@/components/homePage/YourList";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="">
      <Navbar isHomePage={true} />
      <div className="lg:w-5xl w-[90%] mx-auto">
        <HomePageBanner />
        <YourList />
        <NextFavourite />
        <FewTabs />
        <Partnership />
        <Clarity />
      </div>
    </div>
  );
}
