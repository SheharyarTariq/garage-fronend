'use client'
import React, { useEffect, useState } from 'react'
import Button from '@/components/common/user/button';
import Image from 'next/image'
import { Workshop } from '@/lib/types/common';
import BookServiceButton from './book-service-button';
import apiCall from '@/lib/utils/api-call';
import { routes } from '@/lib/utils/routes';
import toast from 'react-hot-toast';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { useTranslations } from 'next-intl';

const GarageAbout:React.FC<Partial<Workshop>> = ({id, is_favorite, phone_number, description, highlights, location, email, whatsapp_number}) => {
  const [fav, setFav] = useState(is_favorite);
  console.log("fav", is_favorite);
  const {currentUser} = useAppContext();
  const t = useTranslations('GarageAbout');

  useEffect(() =>{
    setFav(is_favorite)
  },[is_favorite])
  
  const handleFav =async () => {
    try {
      const response = await apiCall({
        path: fav ? routes.api.auth.removeFavouriteGarages(Number(id)) : routes.api.auth.addFavouriteGarages(Number(id)),
        method: fav ? "DELETE" : "POST",
        isProtected: true,
      });

      if (response.status == 204 ) {
        toast.success(t('garageRemovedFromFavourites')); 
        setFav(false);

      } else {
        toast.success(t('garageAddedToFavourites'));
        setFav(true);
      }

    } catch (error: unknown) {
      console.error("error", error);
    }
  }

  return (
    <div className="lg:px-24 px-6 pt-8">
      <div className="grid grid-cols-3 gap-5">
        <div className="bg-white md:col-span-2 col-span-3 rounded-xl">
          <div className="lg:py-12 py-7 lg:px-7 px-5">
            <h2 className="text-LightBlueBharcoal font-semibold lg:text-[32px] text-2xl">
              {t('aboutTheGarage')}
            </h2>
            <div className="lg:pt-7 pt-4">
              <div dangerouslySetInnerHTML={{ __html: description || ""}} />
            </div>
          </div>                                                             
        </div>
        <div className="md:col-span-1 col-span-3"> 
          <div className="bg-white rounded-xl px-5 lg:py-10 py-6">
            <h2 className="font-bold lg:text-2xl text-xl text-LightBlueBharcoal">🚘 {t('garageHighlights')}</h2>
            <div className="lg:py-6 py-4">
              <div dangerouslySetInnerHTML={{ __html: highlights || "" }} />
            </div>
            <BookServiceButton type="tel:" placeholder={t('phoneNumber')}>{phone_number}</BookServiceButton>
            {currentUser?.role === 'customer' && <Button className="text-Primary lg:text-base text-xs border bg-transparent border-Primary w-full mt-4"
              onClick={handleFav}>
                      {fav ? t('removeFromFavourite') : t('addToFavourite')}
            </Button>}
            {whatsapp_number && <BookServiceButton type='https://wa.me/' className="border lg:text-base text-xs border-Primary bg-transparent w-full flex justify-center mt-4 text-Primary" placeholder={
              <div className="flex items-center gap-2">
                <div className="relative lg:w-6 lg:h-6 w-4 h-4">
                  <Image src="/assets/garage-detail/whatsappicon.svg" alt="Whatsapp icon" fill />
                </div>
                {t('whatsapp')}
              </div>
            }>{whatsapp_number?.replace(/^\+/, '')}</BookServiceButton>}
            <BookServiceButton type="mailto:" placeholder={t('email')} className="text-Primary lg:text-base text-xs border bg-transparent border-Primary w-full mt-4">{email}</BookServiceButton>
            <Button className="text-Primary lg:text-base text-xs border bg-transparent border-Primary w-full mt-4"
              onClick={() => {
                      const destination = `${location?.latitude},${location?.longitude}`;
                      window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}`, '_blank');
                    }} 
                    >
                      {t('getRoute')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GarageAbout;
