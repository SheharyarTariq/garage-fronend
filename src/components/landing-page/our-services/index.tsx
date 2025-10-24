'use client'
import React, { useRef } from 'react';
import ServiceCard from './service-card';
import Image from 'next/image';
import Carousel from 'react-multi-carousel';
import { OurServicesProps } from '../types';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { useTranslations } from 'next-intl';

const OurServices: React.FC<OurServicesProps> = ({ services }) => {
  const carouselRef = useRef<Carousel>(null);
  const { setServiceId, setMakeId, serviceId, makeId } = useAppContext();
  const t = useTranslations('LandingPage');
  const handleClearFilter = () => {
    setServiceId('');
    setMakeId('');
  };
  const isFilterApplied = !!serviceId || !!makeId;

  return (
    <section id="services" className="bg-OffWhite pb-10 lg:pb-20">
      <div className="lg:px-24 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:pt-20 pt-10 lg:pb-12 pb-7 items-center">
          <div className="hidden md:block" />
            <h2 className="flex text-CharcoalBlue font-semibold lg:text-[40px] md:text-4xl text-3xl justify-center whitespace-nowrap">{t('ourServices')}</h2>
          <div className="flex gap-4 items-center justify-center md:justify-end mt-4 md:mt-0">
            {isFilterApplied && (
              <button className="py-2 px-5 bg-Primary text-white rounded-full hover:cursor-pointer text-sm font-medium" onClick={handleClearFilter}>
                {t('clearFilter')}
              </button>
            )}
            <button className="py-3 px-6 bg-white rounded-full hover:cursor-pointer" onClick={() => carouselRef.current?.previous(3)}>
              <Image src="/assets/landing-page/backIcon.svg" alt="back icon" width={8} height={12}/>
            </button>
            <button className="py-3 px-6 bg-white rounded-full hover:cursor-pointer" onClick={() => carouselRef.current?.next(3)}>
              <Image src="/assets/landing-page/nextIcon.svg" alt="back icon" width={8} height={12}/>
            </button>
          </div>
        </div>
        <div className="overflow-hidden [touch-action:pan-y]">
          <ServiceCard ref={carouselRef} services_details={services}/>
        </div>
      </div>
    </section>
  );
}

export default OurServices;