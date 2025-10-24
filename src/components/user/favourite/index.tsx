'use client'
import React, { useEffect, useState } from 'react'
import GarageCard from '@/components/common/user/garage-card';
import apiCall from '@/lib/utils/api-call';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { routes } from '@/lib/utils/routes';
import { FavouriteGarageData } from "../types";
import { useAppContext } from '@/lib/utils/providers/app-context';
import { useTranslations } from 'next-intl';

export default function FavouriteGarages() {
  const [data, setData] = useState<FavouriteGarageData[]>([]);
  const {location} = useAppContext();
  const t = useTranslations('FavouritePage');
  
  const handleFav =async (id: number, is_favorite: boolean) => {
    try {
      const response = await apiCall({
        path: is_favorite ? routes.api.auth.removeFavouriteGarages(id) : routes.api.auth.addFavouriteGarages(id),
        method: is_favorite ? "DELETE" : "POST",
        isProtected: true,
      });

      if (response.status == 204 || response.status == 201) {
        await getFavouriteGarages();
        toast.success(t('garageRemovedFromFavourites'));
      }
    } catch (error: unknown) {
      console.error("error", error);
    }
  }

  const getFavouriteGarages = async () => {
    try {
      const response = await apiCall({
        path: routes.api.auth.favouriteGarages(location.latitude, location.longitude),
        method: "GET",
        isProtected: true,
      });
      if (response.status == 200) {
        setData(response.data as FavouriteGarageData[]);
      }
    } catch (error: unknown) {
      console.error("error", error);
    }
  };

  useEffect(() => {
    getFavouriteGarages();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div>
      <div className="flex justify-between items-center p-6">
        <h2 className="lg:text-[32px] md:text-3xl text-2xl font-semibold ">{t('yourFavouriteGarages')}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 px-6 py-6">
        {data.length > 0 ? (
          data.map(garage => {
            return <Link
                  href={routes.ui.garageDetail(garage.workshop.id)}
                  key={garage.id}
                >
                  <GarageCard
                    services={garage.workshop.services}
                    garageId={garage.workshop.id}
                    handleFav={handleFav}
                    is_favorite={garage.workshop.is_favorite}
                    name={garage.workshop.name}
                    distance={garage.workshop.formatted_distance ? garage.workshop.formatted_distance : 10}
                    type={garage.workshop.type}
                    hours={{
                      open: garage.workshop.is_open_now,
                      closes: garage.workshop.close_time,
                    }}
                    rating={garage?.workshop.reviews?.rating || 5}
                    images={
                      garage.workshop.images_details && garage.workshop.images_details.length > 0
                        ? garage.workshop.images_details.map((img) => img.image)
                        : ["/assets/landing-page/garage.png"]
                    }
                  />
                </Link>
          })
        ) : (
          <div className="h-full md:col-span-2 lg:col-span-3 text-center py-6 text-sm text-gray-500">{t('noResultsFound')}</div>
        )}
      </div>
    </div>
  )
}
