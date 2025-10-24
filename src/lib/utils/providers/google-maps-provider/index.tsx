'use client';
import React, { ReactNode } from 'react';
import { LoadScriptNext } from '@react-google-maps/api';
import { config } from '../../../../../config';

const GOOGLE_MAPS_API_KEY = config.apiGoogle;

interface GoogleMapsProviderProps {
  children: ReactNode;
}
const libraries: ('places' | 'geometry' | 'drawing')[] = ['places'];

const GoogleMapsProvider: React.FC<GoogleMapsProviderProps> = ({ children }) => {
  return (
    <LoadScriptNext googleMapsApiKey={GOOGLE_MAPS_API_KEY!} libraries={libraries}>
      <>{children}</>
    </LoadScriptNext>
  );
};

export default GoogleMapsProvider;
