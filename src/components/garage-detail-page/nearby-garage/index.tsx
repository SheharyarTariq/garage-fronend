"use client"
import GarageCard from '@/components/common/user/garage-card'
import Link from 'next/link';
import apiCall from '@/lib/utils/api-call';
import toast from 'react-hot-toast';
import React, { useEffect, useState } from 'react'
import { routes } from '@/lib/utils/routes';
import { Workshop } from '@/lib/types/common';
import { getTokens } from '@/lib/utils/auth-cookies';
import { NearbyWorkshopProps } from '../types';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { useTranslations } from 'next-intl';

const GarageNearby =({lat, lng, id}: NearbyWorkshopProps) => {
  const [data, setData] = useState<Workshop[]>([]);
  const {serviceId, makeId} = useAppContext();
  const t = useTranslations('GarageNearby');
  const getGarages =async () =>{
    const {role} = await getTokens();
    try {
      const response = await apiCall({
        path: routes.api.auth.garageNearby(lat, lng, 4,makeId, serviceId),
        method: "GET",
        isProtected: role === "customer" ? true : false,
      });

      if (response.status == 200) {
        setData(response.data);
        console.log("service data", response.data);
      }
    } catch (error: unknown) {
      console.error("error", error);
    }
  }
  
  useEffect(()=>{
    getGarages();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[])

  const handleFav =async (id: number, is_favorite: boolean) => {
    try {
      const response = await apiCall({
        path: is_favorite ? routes.api.auth.removeFavouriteGarages(id) : routes.api.auth.addFavouriteGarages(id),
        method: is_favorite ? "DELETE" : "POST",
        isProtected: true,
      });

      if (response.status == 204 || response.status == 201|| response.status == 200) {
        toast.success("Garage remove from favourites");
        await getGarages();
      }
    } catch (error: unknown) {
      console.error("error", error);
    }
  }

  return (
    <div className="lg:px-24 lg:pb-16 px-6 pb-8">
      <p className="text-LightBlueBharcoal font-QuicksandBold font-bold lg:text-[32px] text-2xl lg:not-odd:pt-16 pt-8 lg:pb-10 pb-5">{t('similarGaragesNearby')}</p>
      <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-7">
        {data.length > 1 ? data.filter((garage)=>garage.id !== Number(id))?.slice(0, 4).map((garage:Workshop) => {
          return  <Link href={routes.ui.garageDetail(garage.id)} key={garage.id}>
                    <GarageCard services={garage.services} garageId={garage.id} handleFav={handleFav} is_favorite={garage.is_favorite}name={garage.name} distance={garage.formatted_distance ? garage.formatted_distance :10} type={garage.type} hours={{open:garage.is_open_now,closes:garage.close_time}} rating={garage.reviews?.rating || 5} images={garage.images_details && garage.images_details.length > 0 ? garage.images_details.map((img) => img.image): ["/assets/landing-page/garage.png"]}/>
                  </Link>
            }
          ):
          <p className="text-DimGray font-Urbanist text-base pt-3">
            {t('noNearbyGarages')}
          </p>
        }
      </div>
    </div>
  )
}

export default GarageNearby;
