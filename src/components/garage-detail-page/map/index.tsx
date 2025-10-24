import React from 'react'
import GoogleMapComponent from '@/components/common/user/google-map'
import { GarageDetailMapProps } from '../types';

const Map:React.FC<GarageDetailMapProps> = ({garage}) => {
  return (
    <div className="lg:px-24 px-6 lg:pt-16 pt-8">
      <GoogleMapComponent hideCurrentLocation={true} latitude={Number(garage?.location.latitude)} longitude={Number(garage?.location.longitude)} garages={garage ? [garage] : []}/>
    </div>
  )
}

export default Map;
