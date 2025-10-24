"use client";
import React, { useState } from "react";
import Select from 'react-select';
import Pagination from "@/components/common/admin/pagination";
import Image from "next/image";
import Spinner from "../../user/spinner";
import { TableProps } from "@/lib/types/admin";
import { routes } from "@/lib/utils/routes";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { usePathname, useRouter } from "next/navigation";
import { allCountryOptions } from "../../constants";
import { customSignupStyles } from "@/lib/utils/select-style";
import { OptionType } from "../../types";

const Table = <T extends Record<string, unknown>>({
  data,
  columns,
  itemsPerPage = 10,
  currentPage,
  onPageChange,
  title,
  loading,
}: TableProps<T>) => {
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage);
  const { searchRecord, setSearchRecord } = useAppContext();
  const pathname = usePathname();
  const [country, setCountry] = useState<string>('');
  const router = useRouter();
  
  const gridColumnStyle = {
    gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
  };

  const handleCountryChange = (option: OptionType | null) => {
    setCountry(option?.value || "");
    if (pathname === routes.ui.adminDashboard){
      router.push(routes.ui.adminDashboardCountryBased(option?.value || ''))
    } else if (pathname === routes.ui.adminGarageUsers){
      router.push(routes.ui.adminGarageUsersCountryBased(option?.value || ''))
    } else if (pathname === routes.ui.adminVehicleUsers){
      router.push(routes.ui.adminVehicleUsersCountryBased(option?.value || ''))
    }else if (pathname === routes.ui.adminVehicleList){
      router.push(routes.ui.adminVehicleListCountryBased(option?.value || ''))
    }
  };

  return (
    <div className="flex flex-col gap-6 bg-white rounded-2xl p-8">
      <div className="flex sm:flex-row flex-col md:gap-5 gap-2">
        {title && (
          <h1 className="text-JetGray font-semibold text-2xl">{title}</h1>
        )}
        {(pathname === routes.ui.adminGarageUsers || pathname === routes.ui.adminDashboard || pathname === routes.ui.adminVehicleUsers || pathname === routes.ui.adminVehicleList) && 
          <>
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 w-full font-Urbanist placeholder:text-Silve rounded-[10px] border border-Silver outline-none"
                value={searchRecord}
                onChange={(e) => setSearchRecord(e.target.value)}
              />
              <Image className="absolute left-3 top-2.5" src="/assets/common/search.svg" alt="" width={20} height={20} />
            </div>
            {/* Filter */}
            <div className="relative border flex py-2 items-center w-full border-Silver h-[42px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
              <div className="w-full">
                <Select
                  value={allCountryOptions.find((opt) => opt.value === country) || null}
                  onChange={handleCountryChange}
                  options={allCountryOptions}
                  styles={customSignupStyles}
                  placeholder="Select Country"
                />
              </div>
            </div>
          </>
        }
      </div>
      <div className="overflow-x-auto xl:overflow-visible">
        <div className="min-w-[800px]">
          <div
            className="grid gap-6 text-CharcoalBlack font-QuicksandBold font-medium text-sm text-center select-none"
            style={gridColumnStyle}
          >
            {columns.map((column, index) => (
              <div
                key={index}
                className={`whitespace-nowrap truncate ${
                  column.className || ""
                }`}
                title={
                  typeof column.header === "string" ? column.header : undefined
                }
              >
                {column.header}
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            {currentItems.map((item, itemIdx) => (
              <div
                key={itemIdx}
                className="grid gap-6 text-sm text-center text-LavenderGray border-t border-PlatinumGray py-4"
                style={gridColumnStyle}
              >
                {columns.map((column, colIdx) => (
                  <div
                    key={colIdx}
                    className="relative"
                    title={
                      typeof column.accessor === "string" &&
                      typeof item[column.accessor as keyof T] === "string"
                        ? (item[column.accessor as keyof T] as string)
                        : undefined
                    }
                  >
                    <div className="truncate">
                      {typeof column.accessor === "function"
                        ? column.accessor(item)
                        : String(item[column.accessor as keyof T])}
                    </div>
                  </div>
                ))}
              </div>
            ))}
            {loading && (
              <div className="text-center text-LavenderGray py-4">
                <Spinner />
              </div>
            )}
            {data.length === 0 && !loading && (
              <div className="text-center text-LavenderGray py-4">
                No data available.
              </div>
            )}

            <div className="flex justify-end items-center">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;
