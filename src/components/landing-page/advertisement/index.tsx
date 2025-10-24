'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { routes } from '@/lib/utils/routes';
import apiCall from '@/lib/utils/api-call';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { AdResponse } from '../types';

const AdvertisementComponent: React.FC = () => {
  const [ad, setAd] = useState<AdResponse | null>(null);
  const [hasViewed, setHasViewed] = useState(false);
  const { country } = useAppContext();
  // const [loading, setLoading] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  useEffect(() => {
    if (!country) return;
    const fetchAdvertisment = async () => {
      const response = await apiCall({
        path: routes.api.auth.getActiveAd(country),
        method: 'GET',
        isProtected: false,
      });

      if (response.status === 200) {
        setAd(response.data);
      }
    };

    fetchAdvertisment();
  }, [country]);

  // const fetchAdvertisment = useCallback(async () => {
  //   if (loading) return; 
  //   setLoading(true);
  //   try {
  //     const response = await apiCall({
  //       path: routes.api.auth.getActiveAd(country),
  //       method: 'GET',
  //       isProtected: false,
  //     });

  //     if (response.status === 200) {
  //       setAd(response.data);
  //     }
  //   } catch (error) {
  //     console.error('Failed to fetch ad:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [country]);

  // useEffect(() => {
  //   fetchAdvertisment();
  // }, [fetchAdvertisment]);

  useEffect(() => {
    const markAdAsViewed = async () => {
      if (ad?.id && inView && !hasViewed) {
        try {
          const response = await apiCall({
            path: routes.api.auth.view(ad.id),
            method: 'POST',
            isProtected: false,
          });
          if (response.status === 201) {
            setHasViewed(true);
          }
        } catch (error) {
          console.error('Failed to mark ad as viewed:', error);
        }
      }
    };

    markAdAsViewed();
  }, [inView, ad, hasViewed]);

  return (
    <div className="lg:py-11 w-full" ref={ref}>
      {ad?.image && (
        <div className="relative w-full aspect-[16/9] sm:aspect-[5/2] lg:aspect-[21/9]">
          <Image
            src={ad.image}
            alt="Ad"
            fill
            className="rounded-xl shadow-xl"
            priority
          />
        </div>
      )}
    </div>
  );
};

AdvertisementComponent.displayName = 'Advertisement';

// ✅ Memoized export to prevent unnecessary re-renders
const Advertisement = React.memo(AdvertisementComponent);
export default Advertisement;
