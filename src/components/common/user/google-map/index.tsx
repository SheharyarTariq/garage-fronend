'use client';
import { useState } from 'react';
import GoogleMapsProvider from '@/lib/utils/providers/google-maps-provider';
import { GoogleMap, InfoWindow, Marker } from '@react-google-maps/api';
import { Workshop } from '@/lib/types/common';
import Button from '../button';
import { GoogleMapProps } from '../../types';

const containerStyle = { width: '100%', height: '600px' };

const GoogleMapComponent:React.FC<GoogleMapProps> = ({latitude=25.7, longitude=64, garages = [], hideCurrentLocation}) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [selectedGarage, setSelectedGarage] = useState<Workshop | null>(null);
  const center = {
    lat: Number(latitude),
    lng: Number(longitude),
  };

  return (
    <GoogleMapsProvider>
      <GoogleMap
        onLoad={() => setMapLoaded(true)}
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
          options={{
          styles: [
            {
              featureType: 'poi',
              elementType: 'all',
              stylers: [{ visibility: 'off' }],
            },
            {
              featureType: 'transit',
              elementType: 'all',
              stylers: [{ visibility: 'off' }],
            },
          ],
        }}
      >
        {hideCurrentLocation ? null :<Marker position={center} />  }      
        {(mapLoaded && garages.length > 0) && garages.map((garage) => (
          <Marker
            key={garage.id}
            position={{ lat: Number(garage.location.latitude), lng: Number(garage.location.longitude) }}
            icon={{
              url: '/assets/common/garageLocationIcon.svg',
              scaledSize: new window.google.maps.Size(50, 50),
            }}
            title={garage.name}
            onClick={() => {
              setSelectedGarage(garage);
            }}
          />
        ))}
        {selectedGarage && (
          <InfoWindow
            position={{
              lat: Number(selectedGarage.location.latitude),
              lng: Number(selectedGarage.location.longitude),
            }}
            onCloseClick={() => setSelectedGarage(null)}
          >
            <div className="min-w-48">
              <div className="text-base font-semibold flex flex-col items-center">
              <h1 className="sm:text-2xl ml-2 text-center">{selectedGarage.name || 'Garage'}</h1>

              <div className="pt-2 flex flex-col gap-2 w-full">
                <div className="grid grid-cols-3">
                  <span className="sm:text-base text-xs">Contact:</span>
                  <span className="sm:text-base text-xs text-Primary ml-2 col-span-2">{selectedGarage.phone_number}</span>
                </div>

                {selectedGarage.reviews.rating && (
                  <div className="grid grid-cols-3">
                    <span className="sm:text-base text-xs">Rating:</span>
                    <span className="sm:text-base text-xs text-Primary ml-2 col-span-2">{selectedGarage.reviews.rating}</span>
                  </div>
                )}

                <div className="grid grid-cols-3">
                  <span className="sm:text-base text-xs">Garage:</span>
                  <span className="sm:text-base text-xs text-Primary ml-2 col-span-2">
                    {selectedGarage.is_open_now ? "Currently Open" : "Currently Close"}
                  </span>
                </div>

                <div className="grid grid-cols-3">
                  <span className="sm:text-base text-xs">Route:</span>
                  <Button onClick={() => {
                      const destination = `${selectedGarage.location.latitude},${selectedGarage.location.longitude}`;
                      window.open(`https://www.google.com/maps/dir/?api=1&destination=${destination}`, '_blank');
                    }} className="sm:text-base text-xs py-1 px-1 sm:px-2 ml-2 col-span-2 hover:cursor-pointer outline-none text-white">Get Route</Button>
                </div>
              </div>
            </div>

            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </GoogleMapsProvider>
  );
};

export default GoogleMapComponent;
