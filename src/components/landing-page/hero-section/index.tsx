import React from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { ServiceDetail } from "@/lib/types/common";
import BannerImage from "./banner";

const SearchFilter = dynamic(
  () => import("@/components/landing-page/hero-section/search-filter")
);

interface HeroSectionProps {
  services: ServiceDetail[];
}

const HeroSection: React.FC<HeroSectionProps> = ({ services }) => {
  const t = useTranslations("LandingPage");

  return (
    <div className="bg-LavenderBlue overflow-hidden">
      <div className="lg:pt-20 md:pt-12 sm:pt- pt-5 flex flex-col sm:justify-center">
        <p className="text-DarkLavender font-normal lg:text-lg text-base justify-center md:flex hidden px-6">
          {t("title")}
        </p>
        <h1 className="block sm:flex sm:justify-center font-semibold lg:text-5xl md:text-4xl text-2xl text-Indigo py-2.5 break-normal px-6">
          {t("findThe")}&nbsp;
          <span className="text-Primary">{t("idealGarage")}&nbsp;</span>
          {t("forYourVehicle")}
        </h1>
        <div className="px-6 z-30">
          <SearchFilter services={services} />
        </div>
        <div className="flex justify-center">
          {/* <Image src="/assets/landing-page/car.png" alt="" width={1166} height={356} className="lg:-mb-12 -mb-6"/> */}
          <BannerImage />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
