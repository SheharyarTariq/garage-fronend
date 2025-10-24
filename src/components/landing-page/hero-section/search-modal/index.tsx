'use client';
import React, { useEffect } from "react";
import Image from "next/image";
import Select from 'react-select';
import SearchSelect from "../search-select";
import Button from "@/components/common/user/button";
import { customSignupStyles, customFilterStyles } from "@/lib/utils/select-style";
import { routes } from "@/lib/utils/routes";
import { yearOptions } from "../../constants";
import { SearchModalProps } from "../../types";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { useTranslations } from "next-intl";
import { getServiceTranslationKey } from '@/lib/utils/service-translations';


const SearchModal:React.FC<SearchModalProps> = ({onClose, services, filterData, handleSearch, handleSelectChange, vin, setVin, selectedTypeId}) => {
  const {setMakeId, setServiceId} = useAppContext();
  const t = useTranslations('LandingPage');
  const tServices = useTranslations('Services');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0  bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative z-10 bg-OffWhite sm:rounded-2xl p-11 w-full sm:max-w-lg h-screen overflow-y-auto sm:h-auto mx-0 sm:mx-5">
        <button onClick={onClose} className="absolute top-14 right-[30px] text-gray-500 hover:text-gray-700 hover:cursor-pointer">
          <Image src="/assets/authentication/close.svg" alt="close icon" width={18} height={18}/>
        </button>
        <h2 className="text-DullBlack font-bold text-3xl text-center">{t('searchByFilter')}</h2>
        <form  className="flex flex-col">
          <label htmlFor="vin" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('vinChassisNumber')}</label>
          <input
            type="text"
            name="vin"
            value={vin}
            onChange={(e)=>setVin(e.target.value)}
            placeholder={t('enterYourVin')}
            className="border border-Silver mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
          />
          <div className="flex items-center justify-center pt-5">
            <p className=" bg-Primary text-white px-2 rounded-xl p-1">{t('or')}</p>
          </div>
          <label htmlFor="vehicle" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('vehicleType')}</label>
          <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
            <div className="w-full">
              <SearchSelect placeholder={t('vehicleTypePlaceholder')} path={routes.api.auth.vehicleTypes} value={filterData.type} onChange={(opt) => {handleSelectChange("type", opt)}} style={true}/>
            </div>
          </div>
          <label htmlFor="brand" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('brand')}</label>
          <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
            <div className="w-full">
              <SearchSelect placeholder={t('brandPlaceholder')} path={routes.api.auth.vehicleMake(selectedTypeId)} value={filterData.make} onChange={(opt) => {handleSelectChange("make", opt);setMakeId(String(opt?.value))}} style={true}/>
            </div>
          </div>
          <label htmlFor="modal" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('modelLabel')}</label>
          <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
            <div className="w-full">
              <SearchSelect placeholder={t('modelPlaceholder')} path={routes.api.auth.vehicleModels} value={filterData.model} onChange={(opt) => handleSelectChange("model", opt)} dependent={true} make={filterData.make?.label ?? null} style={true}/>
            </div>
          </div>
          <label htmlFor="year" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('modelYear')}</label>
          <div className="border mb-2 flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
            <div className="w-full">
              <Select
                options={yearOptions}
                styles={customSignupStyles}
                isSearchable
                placeholder={t('modelYearPlaceholder')}
                value={filterData.year}
                onChange={(opt) => handleSelectChange("year", opt)}
              />
            </div>
          </div>

          <label htmlFor="services" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('services')}</label>
          <div className="border mb-2 flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
            <div className="w-full">
              <Select
                options={services}
                getOptionValue={(option) => String(option.id)}
                getOptionLabel={(option) => tServices(getServiceTranslationKey(option.name))}
                styles={customFilterStyles}
                isSearchable
                placeholder={t('selectServices')}
                onChange={(opt) => {
                  if (opt) { setServiceId(String(opt.id)); document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); }
                }}
              />
            </div>
          </div>
          {/* <ServiceCard ref={carouselRef} services_details={services}/> */}
          <Button type="button" className="text-white mt-5" onClick={() => {onClose();handleSearch();document.getElementById("nearbyGarages")?.scrollIntoView({ behavior: "smooth" })}}>Apply</Button>
        </form>
      </div>
    </div>
  );
}
export default SearchModal;