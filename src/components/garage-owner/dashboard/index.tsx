'use client'
import Link from "next/link";
import Image from "next/image";
import apiCall from "@/lib/utils/api-call";
import GarageCard from "@/components/common/garage-card";
import PaymentButton from "./stripe-payment";
import { useEffect, useMemo, useState } from "react";
import { routes } from "@/lib/utils/routes";
import { DashboardCard, Workshop } from "@/lib/types/common";
import { filterBySearchTerm } from "@/lib/utils/filter-by-search";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { getCardsInitialData } from "@/lib/services/garage-dashboard-card";
import { DashoardProps } from "../types";
import { useTranslations } from "next-intl";

const Dashboard: React.FC<DashoardProps> = ({garage}) => {
  const t = useTranslations('StatsCard');
  const g = useTranslations('Garage');
  const [garages, setGarages] = useState<Workshop[]>(garage)
  const [cardsData, setCardsData] = useState<DashboardCard[]>(() => getCardsInitialData(garage,t));
  const {searchRecord, setHeaderTitle } = useAppContext();
  const filteredGarages = useMemo(() => filterBySearchTerm(garages, searchRecord), [garages, searchRecord]);

  const getGarages = async () => {
    try {
      const response = await apiCall({
        path: routes.api.auth.ownerGaragesList,
        method: "GET",
        isProtected: true,
      });
      if (response.status === 200) {
        const fetchedGarages = response.data;
        setGarages(fetchedGarages);
        setCardsData(getCardsInitialData(fetchedGarages,t));
      }
    } catch (error: unknown) {
      console.error("error", error);
    }
  };

  useEffect(() => {
    setHeaderTitle("Dashboard");
  }, [setHeaderTitle]);

  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="grid grid-cols-2 xl:grid-cols-4 sm:gap-6 gap-2">
        {cardsData.map((card) => (
          <div key={card.id} className="bg-white rounded-xl shadow sm:p-6 p-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 font-QuicksandBold">{card.title}</p>
                <h3 className="text-3xl font-bold">{card.value}</h3>
              </div>
              <div className={`${card.iconBgColor} sm:flex hidden p-2 rounded-full`}>
                <Image src={`/assets/user/${card.icon}`} alt="" width={25} height={25} />
              </div>
            </div>
            <p className={`${card.subText.textColor} text-sm flex gap-1`}>
              {card.subText.prefixIcon && (
                <Image src={`/assets/user/${card.subText.prefixIcon}`} alt="" width={15} height={15} />
              )}
              {card.subText.value} {card.subText.text}
            </p>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">{g("yourGarages")}</h2>
        <div className="flex gap-2">
          {(garage.length > 0 && !garage[0]?.owner?.has_paid_for_multiple_workshops) && <PaymentButton/>}
          <Link href="/garage-owner/garages" className="bg-primary text-white px-4 py-2 rounded-lg bg-Primary transition flex items-center">
            <Image src="/assets/user/activePlus.svg" alt="add icon" width={20} height={20} /> {g("addGarage")}
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGarages.length > 0 ? (
          filteredGarages.map((garage, index) => (
            <GarageCard key={index} {...garage} getGarages={getGarages} />
          ))
        ) : (
          <div className="h-full md:col-span-2 lg:col-span-3 text-center py-6 text-sm text-gray-500">No results found.</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
