import React, { useEffect, useRef, useState } from "react";
import { routes } from "@/lib/utils/routes";
import { Workshop } from "@/lib/types/common";
import Link from "next/link";
import Image from "next/image";
import apiCall from "@/lib/utils/api-call";
import toast from "react-hot-toast";
import CarouselProvider from "@/lib/utils/providers/carousel-provider";
import axios, { AxiosError } from "axios";
import { useTranslations } from "next-intl";

const GarageCard: React.FC<Workshop> = ({
  name,
  location,
  phone_number,
  status,
  images_details,
  reviews,
  getGarages,
  ...garage
}) => {
  const statusColor = status === "APPROVED" ? "bg-Primary" : status === "PENDING" ? "bg-LimeGreen" : "bg-FieryRose";
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
  const images = images_details?.map((img)=>img.image) || ["/assets/garage-detail/car1.svg"];
  const dropdownRef = useRef<HTMLDivElement>(null); 
  const t = useTranslations("Garage");

    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (id: number) => {
    setOpenDropdownId(prev => (prev === id ? null : id));
  };

  const handleToggleStatus = async (status: string) => {
    try {
      const response = await apiCall({
        path: routes.api.auth.garageStatusUpdate(garage.id),
        method: "PUT",
        isProtected: true,
        data: {status: status}
      });

      if (response.status == 200) {
        if(getGarages) getGarages();
        toast.success(t("garageInactive"));
      }
    } catch (err: unknown) {        
      const error = err as AxiosError;
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || "Something went wrong";
        toast.error(errorMessage);
      } else {
        toast.error("An unexpected error occurred.");
        console.error("Unexpected error:", error);
      }
    }
  };

  return (
    <div className="w-full rounded-t-lg overflow-hidden shadow-lg">
      <div className="w-full relative overflow-hidden">
        <CarouselProvider>
          {images.length > 0 ? images?.map((src, index) => (
            <div key={index} className="w-full h-[193px] relative">
              <Image
                src={src}
                fill
                alt={`vehicle-${index}`}
                className="object-cover"
              />
            </div>
          )) :
        <div className="w-full h-[193px] relative">
          <Image
            src={"/assets/common/placeholder.jpg"}
            fill
            alt={`vehicle-placholder`}
            className="object-cover"
          />
        </div>}
        </CarouselProvider>
        <span ref={dropdownRef} className={`absolute hover:cursor-pointer top-2 right-2 text-white text-xs px-2 py-1 rounded-full ${statusColor}`}>
          <div className="relative" onClick={() => toggleDropdown(garage.id)}>
            {status}
          </div>
          {status === 'APPROVED' && openDropdownId === garage.id && <div className="dropdown-menu absolute right-2 top-7 bg-white border border-gray-200 rounded shadow z-20">
            <div>
              <button
                onClick={()=>{handleToggleStatus('INACTIVE');setOpenDropdownId(null)}}
                className="block w-full px-4 py-2 text-sm text-black hover:bg-LavenderBlue text-left"
                aria-label={`Set status to ${status}`}
              >
                {t("inactive")}
              </button>
            </div>
          </div>}
        </span>
      </div>
      <div className="flex flex-col gap-1 p-4 bg-white">
        <div className="flex justify-between items-centert">
          <h3 className="text-lg font-semibold">{name}</h3>
          <div className="flex items-center gap-2">
            <Link href={routes.ui.editGarageForm(garage.id)}>
              <Image src="/assets/user/edit.svg" alt="Edit" width={20} height={20} />
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-600 text-sm">
          <Image src="/assets/user/location.svg" alt="Trash" width={15} height={15} />
          <p className="truncate w-68">{location?.address}</p>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <Image src="/assets/user/phone.svg" alt="Trash" width={14} height={14} />
          {phone_number}
        </div>
        <div className="flex justify-center items-center bg-LavenderBlue rounded-sm py-1">
          <span className="flex *:text-LightBlueBharcoal font-medium text-sm">
            <Image src="/assets/landing-page/star.svg" alt="rating" width={12} height={11} className="w-4"/>
            <span className="-mb-[0.5px] font-Urbanist">&nbsp;{reviews.rating || 5.0 }</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default GarageCard;
