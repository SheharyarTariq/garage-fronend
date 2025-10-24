import Image from 'next/image';
import React from 'react';
import { useTranslations } from 'next-intl';

const DownloadApp:React.FC = () => {
  const t = useTranslations('LandingPage');

  return (
    <div className="lg:px-40 px-6 lg:pb-20 md:pb-10 pb-6">
      <div className="flex flex-col px-4 justify-center text-center lg:py-24 md:py-16 py-10 bg-LavenderBlue rounded-3xl">
        <h2 className="text-CharcoalBlue lg:font-semibold lg:text-[40px] md:text-4xl text-3xl lg:pb-9 md:pb-6 pb-2">{t('getTheApp')}</h2>
        <p className="text-Gray lg:text-xl md:text-lg text-sm font-normal">{t('getTheAppSubtitle1')}</p>
        <p className="text-Gray lg:text-xl md:text-lg text-sm font-normal lg:pb-9 pb-6">{t('getTheAppSubtitle2')}</p>
        <div className="flex justify-center lg:gap-9 gap-4 flex-wrap">
          <div className="relative lg:w-[277px] lg:h-[93px] w-36 h-14">
            <Image src="/assets/landing-page/googlePlay.svg" alt="Play Store icon" className="rounded-2xl" fill/>
          </div>
          <div className="relative lg:w-[277px] lg:h-[93px] w-36 h-14">
            <Image src="/assets/landing-page/appleStore.svg" alt="Apple Store icon" fill/>
          </div>
          <div className="relative lg:w-[277px] lg:h-[93px] w-36 h-14">
            <Image src="/assets/landing-page/appStore.svg" alt="Apple Store icon" fill/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DownloadApp;
