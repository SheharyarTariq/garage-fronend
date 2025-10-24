'use client'
import { useState } from 'react';
import AdvertisingCard from '@/components/common/admin/advertising-card';
import apiCall from '@/lib/utils/api-call';
import Link from 'next/link';
import Image from 'next/image';
import { routes } from '@/lib/utils/routes';
import { Ad, AdvertisingProps } from '../types';
import { useTranslations } from 'next-intl';

const Advertising:React.FC<AdvertisingProps> = ({ad}) => {
  const [ads, setAds] = useState<Ad[]>(ad);
  const t = useTranslations('AdminAdvertising');
  const getAd = async () => {
    const response = await apiCall({
      path: routes.api.auth.ad,
      method: 'GET',
      isProtected: true,
    });

    if (response.status === 200) {
      setAds(response.data);
    }
  };

  return (
    <div className="p-6">
      <main className="flex flex-col gap-4 bg-white rounded-2xl p-8" role="main" aria-label={t('aria')} >
        <div className="flex justify-between">
          <h1 className="text-JetGray font-semibold text-2xl">{t('title')}</h1>
          <Link href={routes.ui.ad} className="bg-primary text-white px-4 py-2 rounded-lg bg-Primary transition flex items-center">
            <Image src="/assets/user/activePlus.svg" alt="" width={20} height={20}/> {t('create')}
          </Link>
        </div>
        <div className='flex flex-col gap-8'>
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
          {ads?.map((ad:Ad) => (
            <AdvertisingCard key={ad.id} ad={ad} getAd={getAd}/>
          ))}
        </section>
        </div>
      </main>
    </div>
  );
};

export default Advertising;
