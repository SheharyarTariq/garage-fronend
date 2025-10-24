'use client';

import React, { useEffect, useState } from 'react';
import Map from "@/components/landing-page/map";
import Garage from "@/components/landing-page/garage";
import apiCall from '@/lib/utils/api-call';
import { routes } from '@/lib/utils/routes';
import { Workshop } from '@/lib/types/common';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { MapGarageProps } from '../types';
import { getTokens } from '@/lib/utils/auth-cookies';

const MapAndGarage:React.FC<MapGarageProps> = ({ children }) => {
  const [data, setData] = useState<Workshop[]>([]);
  const [limit, setLimit] = useState<number>(8);
  const [loading, setLoading] = useState<boolean>(false);

  const {location, makeId, serviceId} = useAppContext();
  
  const fetchNearbyGarages = async () => {
    const {role} = await getTokens();
    const res = await apiCall({
      path: routes.api.auth.garageNearby(location.latitude, location.longitude, limit, makeId, serviceId),
      method: 'GET',
      isProtected:  role === "customer" ? true : false,
    });

    if (res.status === 200) {
      if (res.status === 200 && res.data.length > 0) {
        setData(res.data);
      }
    }
  };

  useEffect(()=>{
  const loadData = async () => {
    setLoading(true);
    await fetchNearbyGarages();
    setLoading(false);
  };

  loadData();
  },[location, makeId, serviceId])

  useEffect(()=>{
    fetchNearbyGarages();
  },[limit])


//   useEffect(() => {
//   const loadData = async () => {
//     setLoading(true);
//     await fetchNearbyGarages();
//     setLoading(false);
//   };

//   loadData();
// }, [location, makeId, serviceId, limit]);


  return (
    <>
      <Map location={location} garages={data} />
      <Garage garageData={data} loading={loading} fetchNearbyGarages={fetchNearbyGarages} limit={limit} setLimit={setLimit}>
        {children}
      </Garage>
    </>
  );
};

export default MapAndGarage;
