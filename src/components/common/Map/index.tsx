'use client';
import React, { useEffect, useState } from 'react';
import { GoogleMap, Marker, Autocomplete } from '@react-google-maps/api';
import toast from 'react-hot-toast';
import Input from '../Input';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { MapProps } from '../types';
import { containerStyle } from '../constants';
import { useTranslations } from 'next-intl';

const extractAddressComponents = (
  components: google.maps.GeocoderAddressComponent[] | undefined
) => {
  let newCity = '';
  let newState = '';
  let newPostalCode = '';

  if (components) {
    components.forEach((component) => {
      const type = component.types[0];
      if (type === 'locality' || type === 'sublocality') newCity = component.long_name;
      if (type === 'administrative_area_level_1') newState = component.long_name;
      if (type === 'postal_code') newPostalCode = component.long_name;
    });
  }

  return { newCity, newState, newPostalCode };
};

const Map: React.FC<MapProps> = ({ onLocationChange, initialLocation, fieldErrors, setValidationErrors }) => {
  const {location} = useAppContext();
  const t = useTranslations('Map');
  const [mapCenter, setMapCenter] = useState({lat: location.latitude, lng: location.longitude});
  const [marker, setMarker] = useState({lat: location.latitude, lng: location.longitude});
  const [autocompleteInput, setAutocompleteInput] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [placeId, setPlaceId] = useState('');

  const setLatLng = (lat: number, lng: number) => {
    setLatitude(lat.toFixed(14));
    setLongitude(lng.toFixed(14));
  };

  useEffect(() => {
    if (location) {
      setMapCenter({lat: location.latitude, lng: location.longitude});
      setMarker({lat: location.latitude, lng: location.longitude});
    }
  }, [location]);


  useEffect(() => {
    if (initialLocation) {
      const lat = Number(initialLocation.latitude);
      const lng = Number(initialLocation.longitude);

      const location = { lat, lng };
      setMapCenter(location);
      setMarker(location);
      setAutocompleteInput(initialLocation?.address || '');
      setCity(initialLocation?.city || '');
      setState(initialLocation?.state || '');
      setPostalCode(initialLocation?.postal_code || '');
      setLatLng(lat, lng);
      setPlaceId(initialLocation.place_id || '');

      if (!window.google) return;

      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location }, (results, status) => {
        if (status === 'OK' && results && results.length > 0) {
          const result = results[0];
          const { newCity, newState, newPostalCode } = extractAddressComponents(result.address_components);
          setPlaceId(result.place_id || '');

          onLocationChange({
            address: result.formatted_address || '',
            city: newCity,
            state: newState,
            postal_code: newPostalCode,
            latitude: lat,
            longitude: lng,
            place_id: result.place_id || '',
          });
        }
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLocation]);

  const onPlaceChanged = (autocomplete: google.maps.places.Autocomplete) => {
    const place = autocomplete.getPlace();
    if (place.geometry && place.geometry.location) {
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const location = { lat, lng };

      setMapCenter(location);
      setMarker(location);
      setLatLng(lat, lng);

      const formattedAddress = place.formatted_address || '';
      const { newCity, newState, newPostalCode } = extractAddressComponents(place.address_components);

      setAutocompleteInput(formattedAddress);
      setCity(newCity);
      setState(newState);
      setPostalCode(newPostalCode);
      setPlaceId(place.place_id || '');
      onLocationChange({
        address: formattedAddress,
        city: newCity,
        state: newState,
        postal_code: newPostalCode,
        latitude: lat,
        longitude: lng,
        place_id: place.place_id || '',
      });
    }
    setValidationErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[city];
      return updatedErrors;
    });
  };

  const handleMapClick = async (event: google.maps.MapMouseEvent) => {
    const lat = event.latLng?.lat();
    const lng = event.latLng?.lng();
    if (lat && lng) {
      const location = { lat, lng };
      setMapCenter(location);
      setMarker(location);
      setLatLng(lat, lng);

      if (!window.google) return;

      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location }, (results, status) => {
        if (status === 'OK' && results && results.length > 0) {
          const result = results[0];
          const formattedAddress = result.formatted_address || '';
          const { newCity, newState, newPostalCode } = extractAddressComponents(result.address_components);

          setAutocompleteInput(formattedAddress);
          setCity(newCity);
          setState(newState);
          setPostalCode(newPostalCode);
          setPlaceId(result.place_id || '');

          onLocationChange({
            address: formattedAddress,
            city: newCity,
            state: newState,
            postal_code: newPostalCode,
            latitude: lat,
            longitude: lng,
            place_id: result.place_id || '',
          });
        } else {
          console.error('Geocoder failed due to: ' + status);
          toast.error(t('geocodeError'));
        }
      });
    }
  };

  useEffect(() => {
    if (
      !latitude ||
      !longitude ||
      !(autocompleteInput || '').trim() ||
      !(city || '').trim() ||
      !(state || '').trim() ||
      !(postalCode || '').trim()
    ) return;

    onLocationChange({
      address: autocompleteInput,
      city,
      state,
      postal_code: postalCode,
      latitude: Number(latitude),
      longitude: Number(longitude),
      place_id: placeId,
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, state, postalCode, autocompleteInput,]);

  return (
    <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('title')}</h2>
      <Autocomplete
        onLoad={(autocomplete) => {
          autocomplete.setFields(['address_components', 'geometry', 'formatted_address', 'place_id']);
          autocomplete.addListener('place_changed', () => onPlaceChanged(autocomplete));
        }}
      >
        <div className="flex flex-col">
          <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('searchLabel')}</label>
          <Input
            name="address"
            value={autocompleteInput}
            onChange={(e) => {setAutocompleteInput(e.target.value)}}
            placeholder={t('searchPlaceholder')}
          /> 
          {fieldErrors?.address && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.address}</p>
          )}
        </div>
      </Autocomplete>

      <GoogleMap mapContainerStyle={containerStyle} onClick={handleMapClick} center={mapCenter} zoom={15}>
        <Marker position={marker} />
      </GoogleMap>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('latitude')}</label>
          <Input
            name="latitude"
            value={latitude}
            placeholder={t('latitudePlaceholder')}
            required={true}
            readOnly={true}
          />
          {fieldErrors?.latitude && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.latitude}</p>
          )}
        </div>
        <div className="flex flex-col gap-">
          <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('longitude')}</label>
          <Input
            name="longitude"
            value={longitude}
            placeholder={t('longitudePlaceholder')}
            required={true}
            readOnly={true}
          />
          {fieldErrors?.longitude && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.longitude}</p>
          )} 
        </div>
        <div className="flex flex-col">
          <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('city')}</label>
          <Input
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t('cityPlaceholder')}
          />
          {fieldErrors?.city && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.city}</p>
          )}  
        </div>
        <div className="flex flex-col">
          <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('state')}</label>
          <Input
            name="state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder={t('statePlaceholder')}
          />
          {fieldErrors?.state && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.state}</p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('postalCode')}</label>
          <Input
            name="postal_code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
            placeholder={t('postalCodePlaceholder')}
          />
          {fieldErrors?.postal_code && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.postal_code}</p>
          )} 
        </div>
      </div>
    </div>
  );
};

export default Map;
