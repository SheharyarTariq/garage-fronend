"use client"
import Ad from '@/components/admin/ad';
import apiCall from '@/lib/utils/api-call';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { routes } from '@/lib/utils/routes';

const AdPage: React.FC = () => {
  const searchParams = useSearchParams();
  const adId = searchParams.get('id');
  const [adToEdit, setAdToEdit] = useState();

  useEffect(() => {
    const fetchGarage = async () => {
      if (!adId) return;

      const response = await apiCall({
        path: `${routes.api.auth.updateAd(Number(adId))}`,
        method: 'GET',
        isProtected: true,
      });

      if (response.status === 200) {
        setAdToEdit(response.data);
      }
    };

    fetchGarage();
  }, [adId]);

  return <Ad adToEdit={adToEdit} />;
}

export default AdPage;
