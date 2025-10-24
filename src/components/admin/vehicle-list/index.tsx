"use client";
import Table from "@/components/common/admin/table";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { TableColumn, User } from "@/lib/types/admin";
import { routes } from "@/lib/utils/routes";
import { filterBySearchTerm } from "@/lib/utils/filter-by-search";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { getCountryFlagIcon } from "@/lib/utils/country-flag";
import { Stats } from "../types";
import StatsCard from "@/components/common/stats-card";
import { useTranslations } from "next-intl";

interface VehicleListProps {
  vehicleData: VehiclesProps;
  stats: Stats;
}

interface VehiclesProps {
  stats: Stats;
  vehicles: Vehicle[];
}

export interface Vehicle {
  id: number;
  owner: User;
  type_details: TypeDetails;
  make_details: MakeDetails;
  model_details: ModelDetails;
  year: number;
  license_plate: string;
  vin: string;
  color: string;
  created_at: string;
  images_details: ImageDetail[];
}

export interface TypeDetails {
  id: number;
  name: string;
}

export interface MakeDetails {
  id: number;
  name: string;
}

export interface ModelDetails {
  id: number;
  make: string;
  name: string;
}

export interface ImageDetail {
  id: number;
  image: string;
  uploaded_at: string;
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicleData, stats }) => {
  const itemsPerPage = 10;
  const t = useTranslations('AdminVehicleList');
  const [currentPage, setCurrentPage] = useState(1);
  const [vehicles, setVehicles] = useState(vehicleData.vehicles);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [sortedBy, setSortedBy] = useState<"vin" | "make" | "type" | "model" | "year" | "license_plate" | "country">("vin");
  const { searchRecord } = useAppContext();
  const filteredVehicles = useMemo(
    () => filterBySearchTerm(vehicles, searchRecord),
    [vehicles, searchRecord]
  );
  const cardsData = getVehicleListCardsInitialData(stats.total_vehicles, t);

  useEffect(() => {
    setVehicles(vehicleData.vehicles);
  }, [vehicleData.vehicles]);

  const getSortableValue = (
    vehicle: Vehicle,
    field: typeof sortedBy
  ): string | number => {
    if (field === "make") {
      return vehicle.make_details.name || "";
    }
    if (field === "model") {
      return vehicle.model_details.name || "";
    }
    if (field === "type") {
      return vehicle.type_details.name || "";
    }
    if (field === "country") {
      return vehicle.owner?.country?.toLowerCase() || "";
    }

    return vehicle[field]?.toString().toLowerCase() || "";
  };

  const sortByField = (field: typeof sortedBy) => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";

    const sorted = [...vehicles].sort((a, b) => {
      const valA = getSortableValue(a, field);
      const valB = getSortableValue(b, field);

      if (typeof valA === "number" && typeof valB === "number") {
        return newOrder === "asc" ? valA - valB : valB - valA;
      }

      return newOrder === "asc"
        ? String(valA).localeCompare(String(valB))
        : String(valB).localeCompare(String(valA));
    });

    setVehicles(sorted);
    setSortOrder(newOrder);
    setSortedBy(field);
  };

  const onPageChange = (page: number) => {
    const totalPages = Math.ceil(vehicles.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const garageDisplayData = filteredVehicles.map((item) => ({
    id: item?.id,
    image: item?.images_details[0]?.image ?? "/assets/user/carplaceholder.jpg",
    vin: item?.vin,
    country: item?.owner?.country ?? "",
    type: item?.type_details?.name,
    make: item?.make_details?.name,
    model: item?.model_details?.name,
    year: item?.year,
    license_plate: item?.license_plate,
  }));

  const garageColumns: TableColumn<(typeof garageDisplayData)[0]>[] = [
    {
      header: t('car'),
      accessor: (vehicle) => (
        <div className="flex justify-center items-center gap-2">
          <Image
            src={vehicle.image}
            alt="Car image"
            width={40}
            height={40}
            className="h-7 rounded"
          />
        </div>
      ),
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-2 hover:cursor-pointer"
          onClick={() => sortByField("vin")}
        >
          <span className="truncate">{t('vin')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "vin" && sortOrder === "desc" ? "rotate-180" : ""
            }
          />
        </div>
      ),
      accessor: "vin",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-2 hover:cursor-pointer"
          onClick={() => sortByField("model")}
        >
          <span className="truncate">{t('model')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "model" && sortOrder === "desc" ? "rotate-180" : ""
            }
          />
        </div>
      ),
      accessor: "model",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-2 hover:cursor-pointer"
          onClick={() => sortByField("type")}
        >
          <span className="truncate">{t('type')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "type" && sortOrder === "desc" ? "rotate-180" : ""
            }
          />
        </div>
      ),
      accessor: "type",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-2 hover:cursor-pointer"
          onClick={() => sortByField("make")}
        >
          <span className="truncate">{t('make')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "make" && sortOrder === "desc" ? "rotate-180" : ""
            }
          />
        </div>
      ),
      accessor: "make",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-2 hover:cursor-pointer"
          onClick={() => sortByField("year")}
        >
          <span className="truncate">{t('year')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "year" && sortOrder === "desc" ? "rotate-180" : ""
            }
          />
        </div>
      ),
      accessor: "year",
    },

    {
      header: (
        <div
          className="flex justify-center items-center gap-1 hover:cursor-pointer"
          onClick={() => sortByField("license_plate")}
        >
          <span className="truncate">{t('licensePlate')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "license_plate" && sortOrder === "desc"
                ? "rotate-180"
                : ""
            }
          />
        </div>
      ),
      accessor: "license_plate",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-1"
          onClick={() => sortByField("country")}
        >
          <span className="truncate">{t('country')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === "country" && sortOrder === "desc" ? "rotate-180" : ""
            }
          />
        </div>
      ),
      accessor: (user) => (
        <div className="flex justify-center items-center gap-2">
          <Image
            src={getCountryFlagIcon(user.country)}
            alt={user.country}
            width={20}
            height={14}
            className="object-contain"
          />
        </div>
      ),
    },

    {
      header: t('action'),
      accessor: (vehicleData) => (
        <div className="flex justify-center items-center gap-2">
          <Link
            href={routes.ui.updateAdminVehicleForm(vehicleData.id)}
            aria-label={`${t('edit')} ${vehicleData.make}`}
            className="p-1 hover:bg-gray-100 hover:cursor-pointer rounded transition-colors"
          >
            <Image
              src="/assets/admin/dashboard/edit.svg"
              alt={t('edit')}
              width={16}
              height={16}
            />
          </Link>
          {/* <button aria-label={`Delete ${garage.name}`} className="p-1 hover:bg-gray-100 rounded transition-colors">
            <Image src="/assets/admin/dashboard/trash.svg" alt="Delete" width={16} height={16} />
          </button> */}
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:gap-6 gap-2 mb-6">
        {cardsData.map((card) => (
          <div key={card.id}>
            <StatsCard card={card} />
          </div>
        ))}
      </div>
      <Table<(typeof garageDisplayData)[0]>
        title={t('tableTitle')}
        data={garageDisplayData}
        columns={garageColumns}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={onPageChange}
        loading={false}
      />
    </div>
  );
};

export default VehicleList;

type TranslationFn = (key: string) => string;

export function getVehicleListCardsInitialData(
  totalRegisteredVehicles: number,
  t?: TranslationFn
) {
  return [
    {
      id: "totalVehicles",
      title: t ? t('cards.totalVehicles') : "Total Vehicles",
      value: totalRegisteredVehicles,
      icon: "car.svg",
      iconBgColor: "bg-Primary/20",
      subText: {
        // value: totalRegisteredUsers,
        prefixIcon: "",
        text: "",
        textColor: "text-Primary",
      },
    },
  ];
}
