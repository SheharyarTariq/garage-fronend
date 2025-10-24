import React from 'react'
import ServiceCard from '@/components/landing-page/our-services/service-card'
import { Workshop } from '@/lib/types/common';

const GarageServies:React.FC<Partial<Workshop>> = ({services_details, name, is_open_now}) => {
  return (
    <div className="lg:px-24 px-6 lg:pt-12 pt-7">
      <h2 className="font-semibold text-CharcoalBlue lg:text-[32px] text-2xl">{name}</h2>
      <p className="text-SlateGray font-normal lg:text-base text-sm lg:pb-9 pb-6"><span className="lg:text-sm text-xs font-normal">Hours:&nbsp;<span className="text-Primary font-semibold">{is_open_now ? "Open ." : "Close ."}</span></span></p>
      <ServiceCard services_details={services_details} garagePage={true}/>
    </div>
  )
}

export default GarageServies;
