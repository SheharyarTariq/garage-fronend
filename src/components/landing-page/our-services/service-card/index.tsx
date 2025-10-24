'use client';
import React, { forwardRef } from 'react'
import Image from 'next/image'
import Carousel from 'react-multi-carousel';
import { Workshop } from '@/lib/types/common'
import { responsive } from '../../constants';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { useTranslations } from 'next-intl';
import { getServiceTranslationKey } from '@/lib/utils/service-translations';

const ServiceCard = forwardRef<Carousel, Partial<Workshop>>(({ services_details, garagePage=false }, ref) => {
  const { setServiceId, serviceId } = useAppContext();
  const t = useTranslations('Services');
  if (!services_details || services_details.length === 0) return null;

  return (
    <Carousel
      ssr={true}
      responsive={responsive}
      swipeable={true}
      draggable={true}
      infinite={false}
      keyBoardControl
      transitionDuration={100}
      partialVisible={false}
      shouldResetAutoplay={false}
      itemClass="px-2"
      containerClass="py-2"
      arrows={false}
      ref={ref}
      beforeChange={() => document.body.style.overflow = "hidden"}
      afterChange={() => document.body.style.overflow = "auto"}
    > 
      {services_details?.map((service) => (
        // <div
        //   key={service.id}
        //   onClick={() => { setServiceId(String(service.id)); document.getElementById("nearbyGarages")?.scrollIntoView({ behavior: "smooth" }) }}
        //   className={`hover:cursor-pointer bg-white flex flex-col items-center justify-start pt-2 rounded-[14px] xl:h-24 h-[70px] xl:w-28 w-20 shadow-sm border-2 ${
        //     serviceId === String(service.id) ? 'border-Primary' : 'border-transparent'
        //   }`}
        // >
        <div
          key={service.id}
          onClick={ !garagePage ? () => {
                  setServiceId(String(service.id));
                  document.getElementById("nearbyGarages")?.scrollIntoView({ behavior: "smooth" });
                }
              : undefined
          }
          className={`bg-white flex flex-col items-center justify-start pt-2 rounded-[14px] xl:h-24 h-[70px] xl:w-28 w-20 shadow-sm border-2
            ${ !garagePage ? 'hover:cursor-pointer' : 'cursor-default opacity-70'}
            ${ serviceId === String(service.id) && !garagePage ? 'border-Primary' : 'border-transparent' }`}
        >
          <div className="relative xl:w-10 xl:h-10 w-7 h-7">
            <Image src={service.image || "/assets/landing-page/battery.svg"} alt={service.name} fill className="object-contain"/>
          </div>
          <p className="text-SlateGray font-medium xl:text-sm text-[10px] pt-1 text-center break-words">
            {t(getServiceTranslationKey(service.name))}
          </p>
        </div>
      ))}
    </Carousel>
  )
})

ServiceCard.displayName = "ServiceCard";

export default ServiceCard;
