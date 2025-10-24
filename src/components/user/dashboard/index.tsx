"use client";
import React, { useMemo, useState } from "react";
import VehicleCard from "@/components/common/user/vehicle-card";
import apiCall from "@/lib/utils/api-call";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { routes } from "@/lib/utils/routes";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { filterBySearchTerm } from "@/lib/utils/filter-by-search";
import { VehicleApiResponseData } from "../types";
import { DashboardCard } from "@/lib/types/common";
import { getVehicleCardsInitialData } from "@/lib/services/vehicle-dashboard-card";
import { useTranslations } from "next-intl";

interface VehicleDashboardProps {
  vehicleData: VehicleApiResponseData[];
  monthly_expense: number;
  yearly_expense: number;
  yearly_expense_change: number;
  monthly_expense_change: number;
  isGarage?: boolean;
}

const Dashboard: React.FC<VehicleDashboardProps> = ({
  vehicleData,
  monthly_expense,
  yearly_expense,
  yearly_expense_change,
  monthly_expense_change,
  isGarage=false,
}) => {
  const [data, setData] = useState<VehicleApiResponseData[]>(vehicleData);
  const t = useTranslations('UserDashboard');
  const [cardsData, setCardsData] = useState<DashboardCard[]>(() =>
    getVehicleCardsInitialData(
      data.length,
      monthly_expense,
      yearly_expense,
      yearly_expense_change,
      monthly_expense_change,
      t
    )
  );
  const { searchRecord, setVehicleFilter } = useAppContext();
  const router = useRouter();
  const filteredVehicles = useMemo(
    () => filterBySearchTerm(data, searchRecord),
    [data, searchRecord]
  );

  const getVehicles = async () => {
    try {
      const response = await apiCall({
        path: routes.api.auth.vehicle,
        method: "GET",
        isProtected: true,
      });
      if (response.status === 200) {
        setData(response.data.vehicles);
        setCardsData(() =>
          getVehicleCardsInitialData(
            response.data.vehicles.length,
            response.data.monthly_expense,
            response.data.yearly_expense,
            response.data.yearly_expense_change,
            response.data.monthly_expense_change,
            t
          )
        );
      }
    } catch (error) {
      console.error("Vehicle fetch error", error);
    }
  };

  const handleViewVehicle = (vehicle: VehicleApiResponseData) => {
    setVehicleFilter({
      type: { value: String(vehicle?.type_details.id), label: vehicle.type_details.name },
      make: { value: String(vehicle?.make_details.id), label: vehicle.make_details.name },
      model: { value: String(vehicle?.model_details.id), label: vehicle.model_details.name },
      year: { value: String(vehicle.year), label: String(vehicle.year) },
    });
    router.push(routes.ui.root);
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-3 sm:gap-6 gap-2 mb-6">
        {cardsData.map((card) => (
          <div key={card.id} className="bg-white rounded-xl shadow sm:p-6 p-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 font-QuicksandBold sm:text-lg text-sm">{card.title}</p>
                <h3 className="sm:text-3xl text-xl font-bold">{card.value}</h3>
              </div>
              <div
                className={`${card.iconBgColor} sm:flex hidden p-2 rounded-full`}
              >
                <Image
                  src={`/assets/user/${card.icon}`}
                  alt=""
                  width={25}
                  height={25}
                />
              </div>
            </div>
            <p
              className={`${card?.subText?.textColor} sm:text-sm text-xs flex gap-1`}
            >
              {card?.subText?.prefixIcon && (
                <Image
                  src={`/assets/user/${card?.subText?.prefixIcon}`}
                  alt="icon"
                  width={15}
                  height={15}
                />
              )}
              {card.subText?.value} {card.subText?.text}
            </p>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <h2 className="lg:text-[32px] md:text-3xl text-2xl font-semibold ">
          {t('yourVehicles')}
        </h2>
        <Link
          href={isGarage ? routes.ui.garageVehicle : routes.ui.userVehicle}
          className="bg-primary text-white sm:px-4 px-2 py-2 rounded-lg bg-Primary transition flex items-center"
        >
          <Image
            src="/assets/user/activePlus.svg"
            alt=""
            width={20}
            height={40}
          />{" "}
          {t('addVehicle')}
        </Link>
      </div>
      <div className="grid gap-5 md:py-6 py-8">
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <VehicleCard
              isGarage={isGarage}
              key={vehicle?.id}
              id={vehicle?.id}
              type={vehicle?.type_details?.name}
              make={vehicle?.make_details?.name}
              model={vehicle?.model_details?.name}
              year={vehicle?.year}
              vin={vehicle?.vin}
              color={vehicle?.color}
              license_plate={vehicle?.license_plate}
              images_details={vehicle?.images_details}
              yearly_expense={vehicle.yearly_expense}
              monthly_expense={vehicle.monthly_expense}
              getVehicles={getVehicles}
              onView={() => handleViewVehicle(vehicle)}
            />
          ))
        ) : (
          <div className="h-full md:col-span-2 lg:col-span-3 text-center py-6 text-sm text-gray-500">
            {t('noResults')}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
