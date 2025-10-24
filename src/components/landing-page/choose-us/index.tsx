import React from 'react';
import Image from 'next/image';
import { chooseUsItems } from '../constants';
import { useTranslations } from 'next-intl';

const ChooseUs:React.FC = () => {
  const t = useTranslations('LandingPage');

  return (
    <div className="bg-LavenderBlue">
      <h2 className="lg:pt-24 md:pt-16 pt-10 lg:pb-9 pb-5 font-bold lg:text-[40px] md:text-3xl text-2xl text-CharcoalBlue text-center w-full">{t('whyChooseUs.title')}</h2>
      <div className="px-6 sm:px-10 md:px-20 lg:px-36 flex flex-wrap gap-8 md:gap-11 lg:pb-24 md:pb-16 pb-10 justify-center">
        {chooseUsItems.map((item, index) => (
          <div
            key={index}
            className="flex-grow basis-[200px] max-w-[250px] flex-shrink-0 text-center"
          >
            <div className="relative w-12 mx-auto pb-4 h-12"> 
              <Image
                src={item.icon}
                alt={t(item.titleKey)}
                fill
              />
            </div>
            <p className="font-medium text-base text-CharcoalBlue font-QuicksandBold pb-2">
              {t(item.titleKey)}
            </p>
            <p className="font-normal text-xs text-CharcoalBlue font-DmSans">
              {t(item.descriptionKey)}
            </p>
          </div>
        ))}
      </div>



    </div>
  );
}

export default ChooseUs;
