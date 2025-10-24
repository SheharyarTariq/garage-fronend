import React from "react";
import Image from "next/image";
import Link from "next/link";
import DeleteModal from "../../delete-modal";
import apiCall from "@/lib/utils/api-call";
import toast from "react-hot-toast";
import axios from "axios";
import { forwardRef, useEffect, useRef, useState } from "react";
import { Ad } from "@/components/admin/types";
import { routes } from "@/lib/utils/routes";
import { useTranslations } from "next-intl";

const AdvertisingCard: React.FC<{ ad: Ad, getAd: ()=>void }> = ({ ad, getAd }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = useTranslations('AdvertisingCard');
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownId(null);
      }
    }

    if (openDropdownId) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdownId]);

  const toggleDropdown = (id: number) => {
    setOpenDropdownId(prev => (prev === id ? null : id));
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      const response = await apiCall({
        path: routes.api.auth.updateAd(ad.id),
        method: "DELETE",
        isProtected: true,
      });

      if (response.status == 204) {
        setIsModalOpen(false);
        getAd();
        toast.success(t('deleted'));
      }
    } catch (error: unknown) {
      console.error("error", error);
    } finally {
      setDeleteLoading(false);
    }
  };

  const daysElapsed = ad.duration_in_days - ad.timeline_days_left;
  const progressPercentage = Math.min(
    Math.max((daysElapsed / ad.duration_in_days) * 100, 0),
    100
  );

    const handleStatusChange = async (ad: Ad, newStatus: string) => {
      let path=routes.api.auth.activeAd(ad.id);
      if (newStatus === "pause"){
        path = routes.api.auth.pauseAd(ad.id);
      }

      try {
        const response = await apiCall({
        path: path,
        method: "POST",
        isProtected: true,
        data: {status: newStatus}
      })
        if(response.status === 200){
          getAd();
          toast.success(response.data.detail || t('activated'));
        }
        
        setOpenDropdownId(null);
      } catch (error: unknown) {
        if (axios.isAxiosError(error) && error.response?.data) {
          const errorMessage = String(Object.values(error?.response?.data)[0]) || t('somethingWrong')
          toast.error(errorMessage);
        } else {
          toast.error(t('unexpectedError'));
          console.log("Unexpected error:", error);
        }
      }
    };

  return (
    <article className="relative flex items-center gap-3 bg-GhostWhite rounded-[0.875rem] p-4 outline-none" role="region" aria-labelledby={`user-title-${ad.id}`} tabIndex={0}>
      <div className="relative w-[130px] h-[130px]">
        <Image className="rounded-[0.625rem] object-cover flex-shrink-0" src={ad.image} alt={ad.title} fill/>
      </div>
      <div className="flex flex-col flex-grow gap-2">
        <h2 className="text-xl font-semibold text-DeepSpaceBlue" id={`user-title-${ad.id}`}>{ad.title}</h2>
        <div className="flex sm:flex-row flex-col sm:justify-between ">          
        <div className="flex items-center gap-2">
          <Image src="/assets/admin/dashboard/views.svg" alt="" aria-hidden="true" width={18} height={18} />
          <p className="flex items-center gap-1 text-DeepSpaceBlue text-sm font-bold">{ad.views}<span className='font-normal'>{t('views')}</span></p>
        </div>
        <div className="flex items-center gap-2 sm-pt-0 pt-1">
          <Link href={routes.ui.updateAd(ad.id)}>
            <Image src="/assets/user/edit.svg" alt="Edit" width={20} height={20} />
          </Link>
          <button onClick={() => setIsModalOpen(true)}>
            <Image src="/assets/common/trash.svg" alt="Trash" width={20} height={20} className="hover:cursor-pointer"/>
          </button>
        </div></div>
        <div className='flex flex-col gap-1'>
          <p className="text-DeepSpaceBlue text-sm font-normal">
            {t('timeline')}: {ad.timeline_days_left } {t('daysLeft')}
          </p>
          <div
            className="w-full bg-JetGray/10 rounded-full h-3"
            aria-label={`Progress: ${progressPercentage.toFixed(0)} percent completed`}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercentage}
          >
            <div style={{ width: `${progressPercentage}%` }} className="bg-Primary rounded-full h-3" />
          </div>
        </div>
      </div>
      <button type="button"  ref={buttonRef}
        onClick={() => ad.id && toggleDropdown(ad.id)} 
        className={`absolute sm:flex hidden top-4 right-4 justify-center items-center  px-4 py-1 rounded border
          focus:outline-none  hover:cursor-pointer ${ad.status === 'active' ? 'border-Primary' : ad.status === 'pending' ? 'border-LimeGreen': 'border-FieryRose'}`}
          aria-label={`Ad status: ${ad.status}`}
          title={ad.status === "inactive" ? t('statusInactive') : t('statusActive')}>
        <span className={`font-medium text-xs ${ad.status === 'active' ? 'text-Primary' : ad.status === 'pending' ? 'text-LimeGreen' : 'text-FieryRose'}`}>{capitalizeFirstLetter(ad.status)}</span>
      </button>
      {openDropdownId === ad.id && (<DropdownMenu user={ad} onStatusChange={handleStatusChange} ref={dropdownRef}/>)}
      {isModalOpen && (
        <DeleteModal
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleDelete}
          loading={deleteLoading}
        />
      )}
    </article>
  );
};
const STATUS_OPTIONS = ["active","pause"] as const;
const DropdownMenu = forwardRef<HTMLDivElement, { user: Ad; onStatusChange: (user: Ad, status: string) => void }>(
  ({ user, onStatusChange }, ref) => (
    <div
      ref={ref}
      className="dropdown-menu absolute right-20 top-7 bg-white border border-gray-200 rounded shadow z-20"
    >
      {STATUS_OPTIONS.map((status) => (
        <button
          key={status}
          onClick={() => onStatusChange(user, status)}
          className="block w-full px-4 py-2 text-sm hover:bg-gray-100 text-left"
        >
          Set as {capitalizeFirstLetter(status)}
        </button>
      ))}
    </div>
  )
);
DropdownMenu.displayName = "DropdownMenu";

const capitalizeFirstLetter = (string: string) => string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
export default AdvertisingCard;
