'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Select, { SingleValue } from 'react-select';
import { useState, useEffect } from 'react';
import { customCountryStyles, customSignupStyles } from '@/lib/utils/select-style';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { CityOption, CountrySelectModalProps } from '../types';
import { citiesByCountry, countryOptions } from '../constants';

export default function CountrySelectModal({ onConfirm, closeIcon=false }: CountrySelectModalProps) {
  const [selectedCountry, setSelectedCountry] = useState<typeof countryOptions[0] | null>(null);
  const [cityOptions, setCityOptions] = useState<CityOption[]>([]);
  const [selectedCity, setSelectedCity] = useState<CityOption | null>(null);
  const { setLocation, setCountry } = useAppContext();
  const t = useTranslations('countrySelectModal');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      setCityOptions(citiesByCountry[selectedCountry.value] || []);
      setSelectedCity(null);
    } else {
      setCityOptions([]);
      setSelectedCity(null);
    }
  }, [selectedCountry]);

  const handleCityChange = (newValue: SingleValue<CityOption>) => {
    setSelectedCity(newValue);
  };

  const handleConfirm = () => {
    setCountry(selectedCountry?.value || "");
    if (selectedCity) {
      setLocation({ latitude: selectedCity.latitude, longitude: selectedCity.longitude });
      if (onConfirm) onConfirm();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={(e) => {
          if (closeIcon) onConfirm();
            e.stopPropagation();
          }
        }
      />
      <div className="relative z-10 bg-white sm:rounded-2xl pb-11 pt-0 sm:pt-11 w-full sm:max-w-lg h-screen sm:h-auto mx-0 sm:mx-5">
        {/* Mobile-only logo header */}
          <div className="sm:hidden px-6 py-4 bg-OffWhite pt-11 flex items-center justify-between">
              {/* <div className="relative w-32 h-8">
                <Image src="/assets/header/logo.svg" alt="logo" fill />
              </div> */}
            <div className="flex items-center">
              <div className="relative h-8 w-10 sm:h-12">
                <Image src="/assets/icon.svg" alt="logo" fill/>
              </div>
              <div className="md:text-3xl text-2xl font-QuicksandBold font-normal text-Primary">
                Mi Taller
              </div>
            </div>
            
            {closeIcon &&         
            <button onClick={onConfirm} className="text-gray-500 hover:text-gray-700 hover:cursor-pointer">
              <Image src="/assets/authentication/close.svg" alt="close icon" width={18} height={18}/>
            </button>}
          </div>
        {closeIcon &&         
          <button onClick={onConfirm} className="absolute top-7 right-[30px] hidden sm:flex text-gray-500 hover:text-gray-700 hover:cursor-pointer">
            <Image src="/assets/authentication/close.svg" alt="close icon" width={18} height={18}/>
          </button>}
        <div className="px-6 mt-2 bg-white">
        <h2 className="text-DullBlack font-bold text-3xl text-center">{t('title')}</h2>
        <p className="pt-2 font-normal text-DarkGray text-lg text-center">{t('subtitle')}</p>
        <p className="pt-2 font-normal text-DarkGray text-xs text-center">{t('enableLocationPrompt')}</p>
        <div className="border flex items-center w-full border-Silver mt-6 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
          <div className="w-full">
            <Select
              value={selectedCountry}
              onChange={setSelectedCountry}
              options={countryOptions}
              styles={customSignupStyles}
              placeholder={t('selectCountryPlaceholder')}
            />
          </div>
        </div>
        {selectedCountry && (
          <div className="border flex items-center w-full border-Silver mt-4 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
            <div className="w-full">
              <Select<CityOption>
                value={selectedCity}
                onChange={handleCityChange}
                options={cityOptions}
                styles={customCountryStyles}
                placeholder={t('selectCityPlaceholder')}
              />
            </div>
          </div>
        )}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={handleConfirm}
            disabled={!selectedCountry || !selectedCity}
            className="px-6 py-2 rounded-md bg-Primary text-white hover:bg-opacity-90 transition flex items-center gap-2"
          >
            {t('confirmButton')}
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
