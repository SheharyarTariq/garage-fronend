import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DeleteModal from '../../delete-modal';
import apiCall from '@/lib/utils/api-call';
import toast from 'react-hot-toast';
import CarouselProvider from '@/lib/utils/providers/carousel-provider';
import Button from '../button';
import { routes } from '@/lib/utils/routes';
import { VehicleCardProps } from '../../types';
import { useTranslations } from 'next-intl';

const VehicleCard: React.FC<VehicleCardProps & { onView: () => void }> = ({
  id,
  vin,
  make,
  model,
  year,
  type,
  color,
  license_plate,
  images_details,
  yearly_expense,
  monthly_expense,
  getVehicles,
  onView,
  isGarage = false,
}) => {
  const t = useTranslations('VehicleCard');
  const images = images_details?.map((img) => img.image) || ["/assets/garage-detail/car1.svg"];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      const response = await apiCall({
        path: routes.api.auth.deleteVehicle(id),
        method: "DELETE",
        isProtected: true,
      });

      if (response.status == 200) {
        setIsModalOpen(false);
        getVehicles();
        toast.success(t('deletedSuccessfully'));
      }
    } catch (error: unknown) {
      console.error("error", error);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="w-full rounded-lg overflow-hidden shadow-lg bg-white text-[12px] sm:text-[15px]">
      {/* main wrapper - flex for md+, column for <550px */}
      <div className="flex flex-col sm:flex-row">
        {/* IMAGE SECTION */}
        <div className="w-full sm:w-1/3 h-52 sm:h-56 relative">
          <CarouselProvider arrows={true}>
            {images && images.length > 0 ? (
              images.map((src, index) => (
                <div key={index} className="w-full h-52 sm:h-56 relative">
                  <Image
                    src={src}
                    fill
                    alt={`vehicle-${index}`}
                    className="object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="w-full h-52 sm:h-56 relative">
                <Image
                  src="/assets/common/placeholder.jpg"
                  fill
                  alt="vehicle-placeholder"
                  className="object-cover"
                />
              </div>
            )}
          </CarouselProvider>
        </div>

        {/* CONTENT */}
        <div className="w-full md:p-4 p-3">
          <div className="flex justify-between gap-1 flex-row">
            {/* Vehicle Info */}
            <div className="">
              <h2
                className="text-CharcoalBlack font-semibold sm:text-xl lg:w-56 text-base whitespace-break-words"
                title={`${make} ${model}`}
              >
                {make} {model} ({year})
              </h2>
              <div className="sm:text-base text-xs">
                <p className="text-SlateGray text-sm font-normal">{t('type')}: {type}</p>
                <p className="text-SlateGray text-sm font-normal">{t('vin')}: {vin}</p>
                <p className="text-SlateGray text-sm font-normal">{t('color')}: {color || "--"}</p>
                <p className="text-SlateGray text-sm font-normal">{t('plate')}: {license_plate}</p>
              </div>
            </div>

            {/* Billing Info */}
            <div className="flex flex-col items-start sm:mt-0 sm:px-4">
              <h2 className="text-CharcoalBlack font-semibold sm:text-xl text-base truncate">{t('billSummary')}</h2>
              <div className="mt-1 text-sm">
                <p className="text-SlateGray">{t('monthlyExpense')}: {monthly_expense}</p>
                <p className="text-SlateGray">{t('yearlyExpense')}: {yearly_expense}</p>
              </div>
              <Link
                href={isGarage ? routes.ui.updateGarageBilling(id) : routes.ui.vehicleBilling(id)}
                className="border lg:flex hidden border-Silver bg-transparent text-SlateGray px-2 py-1 w-full text-xs rounded-md items-center justify-center"
              >
                {t('billing')}
              </Link>
            </div>

            {/* Desktop-only buttons */}
            <div className="items-center gap-2 lg:flex lg:flex-col hidden">
              <div className="flex gap-x-2 items-center">
                <Link href={isGarage ? routes.ui.updateGarageVehicle(id) : routes.ui.updateVehicle(id)}>
                  <Image src='/assets/common/edit.svg' alt='Edit' width={20} height={20} />
                </Link>
                <button className="cursor-pointer" onClick={() => setIsModalOpen(true)}>
                  <Image src='/assets/common/trash.svg' alt='Trash' width={20} height={20} />
                </button>
              </div>
              <div className="flex gap-x-2 md:flex-col">
                <Button
                  onClick={onView}
                  className="border border-Silver bg-transparent text-SlateGray px-2 py-1 w-full text-xs rounded-md flex items-center whitespace-nowrap justify-center"
                >
                  {t('search')}
                </Button>
              </div>
            </div>
          </div>

          {/* ✅ MOBILE ACTION BAR (<550px) */}
          <div className="flex lg:hidden items-center gap-2 mt-3 border-t border-gray-200 pt-2">
            <Button
              onClick={onView}
              className="border border-Silver bg-transparent text-SlateGray px-2 py-1 text-xs w-full whitespace-nowrap rounded-md"
            >
              {t('search')}
            </Button>

            <Link
              href={isGarage ? routes.ui.updateGarageBilling(id) : routes.ui.vehicleBilling(id)}
              className="border border-Silver bg-transparent text-SlateGray px-2 py-1 w-full text-xs rounded-md flex items-center justify-center"
            >
              {t('billing')}
            </Link>

            <Link href={isGarage ? routes.ui.updateGarageVehicle(id) : routes.ui.updateVehicle(id)} className="flex-shrink-0 h-full">
              <Image src='/assets/common/edit.svg' alt='Edit' width={18} height={18} />
            </Link>

            <button onClick={() => setIsModalOpen(true)} className="h-full flex-shrink-0">
              <Image src='/assets/common/trash.svg' alt='Trash' width={18} height={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      {isModalOpen && (
        <DeleteModal
          onClose={() => setIsModalOpen(false)}
          onConfirm={handleDelete}
          loading={deleteLoading}
        />
      )}
    </div>
  );
};

export default VehicleCard;
