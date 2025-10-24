import React from 'react';
import ImageGrid from './image-grid';
import GarageAbout from './about';
import Reviews from './reviews';
import GarageServies from './services';
import Map from './map'
import GarageNearby from './nearby-garage';
import { Workshop } from '@/lib/types/common';
import ScrollToTop from '../common/scroll-to-top';

interface GarageDetailPageProps {
  data: Workshop;
  id: string;
}

const GarageDetailPage: React.FC<GarageDetailPageProps> = ({ data, id }) => {
  return (
    <div>
      <ImageGrid 
        fav = {data?.is_favorite}
        images = { data?.images_details?.length ? data.images_details.map((img) => ({ id: img.id, url : img.image})) : 
        [{ url: "/assets/landing-page/garage.png", id: 1 }]}
      />
      <GarageServies services_details={data?.services} name={data?.name} is_open_now={data?.is_open_now} close_time={data?.close_time} type={data?.type}/>
      <GarageAbout id={data.id} is_favorite={data.is_favorite} description={data?.description} phone_number={data.phone_number} highlights={data?.highlights} location={data.location} email={data.email} whatsapp_number={data.whatsapp_number}/>
      <Map garage={data}/>
      <Reviews reviews={data?.reviews.reviews || []} rating={data?.reviews?.rating || 5}/>
      <GarageNearby lat={Number(data.location.latitude)} lng={Number(data.location.longitude)} id={id}/>
      <ScrollToTop/>
    </div>
  );
}

export default GarageDetailPage;
