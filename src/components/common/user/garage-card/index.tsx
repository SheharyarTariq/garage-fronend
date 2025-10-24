import React from 'react';
import Image from 'next/image';
import CarouselProvider from '@/lib/utils/providers/carousel-provider';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { GarageCardProps } from '../../types';
import { useTranslations } from 'next-intl';
import { getServiceTranslationKey } from '@/lib/utils/service-translations';

const GarageCard: React.FC<GarageCardProps> = ({name, garageId=0, handleFav, is_favorite=false, distance, hours, rating, images, services}) => {
  const { currentUser } = useAppContext();
  const t = useTranslations('GarageCard');
  const tServices = useTranslations('Services');

  const highlighted = services?.filter(s => s.is_highlight) || [];
  const nonHighlighted = services?.filter(s => !s.is_highlight) || [];
  const displayServices = [...highlighted, ...nonHighlighted].slice(0, 4);

  return (
    <div className="w-full relative rounded-t-lg overflow-hidden shadow-lg">
      <CarouselProvider>
        {images?.map((src, index) => (
          <div key={index} className="w-full h-48 relative">
            <Image
              src={src}
              fill
              alt={`garage-${index}`}
              className="object-cover"
            />
          </div>
        ))}
      </CarouselProvider>
      {currentUser?.role === "customer" && <div className="absolute right-1 top-1" onClick={(e)=>{e.preventDefault();e.stopPropagation();handleFav(garageId, is_favorite)}}><Image src={is_favorite?"/assets/user/favouriteBlue.svg":"/assets/user/favouriteWhite.svg"} alt="favourite" height={20} width={20}/></div>}
      <div className="bg-white p-4 w-full h-52">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-CharcoalBlack font-semibold text-xl truncate" title={name}>{name}</h2>
          <p className="text-SlateGray text-xs font-normal whitespace-nowrap">{distance} {t('away')}</p>
        </div>
      {/* services */}
      <div className="min-h-[80px] space-y-1">
        {displayServices.map(service => (
          <div
            key={service.service_id}
            className="text-SlateGray whitespace-nowrap flex-1/2 text-sm font-normal truncate flex items-center gap-2"
          >
            <p className="truncate">
            {tServices(getServiceTranslationKey(service.name))}
            </p>
            {service.is_highlight && (
              <span className="px-1 py-0.5 text-[10px] bg-Primary text-white rounded-full">
                {t('highlight')}
              </span>
            )}

          </div>
        ))}
      </div>
        <div className="text-SlateGray font-normal text-sm truncate">
          {t('hours')}:{" "}
          <span className="font-bold text-Primary">
            {hours.open ? `${t('open')} .` : `${t('closed')} ·`}
          </span>
          {/* &nbsp;{t('closes')} {formatTime(hours.closes)} */}
        </div>
        <div className="mt-3 flex items-center justify-center gap-1 rounded bg-LavenderBlue py-1 text-LightBlueCharcoal text-sm font-medium">
          <div className="flex y-1">
            <Image src="/assets/landing-page/star.svg" alt="rating" width={12} height={11} className="w-4"/>
            <span className="-mb-[0.5px] font-Urbanist">&nbsp;{rating}</span>
          </div>
        </div>
      </div>
    </div>
  )
};

export default GarageCard;
