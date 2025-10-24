'use client'
import React from 'react';
import GoogleMapComponent from "@/components/common/user/google-map";
import { MapProps } from '../types';
import { useTranslations } from 'next-intl';

const Map:React.FC<MapProps> = ({location, garages}) => {
  const t = useTranslations('LandingPage');

  return (
    <div className="px-6 lg:px-24">
      <h2 className="font-semibold lg:text-4xl md:text-3xl text-2xl text-center pb-6 lg:pb-9">{t('nearByGarages')}</h2>
      <GoogleMapComponent latitude={location?.latitude} longitude={location?.longitude} garages={garages}/>
    </div>
  );
}

export default Map;
