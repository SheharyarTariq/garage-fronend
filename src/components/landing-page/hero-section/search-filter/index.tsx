'use client'
import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import {customStyles} from "@/lib/utils/select-style";
import Image from 'next/image';
import { FilterData, OptionType } from '@/components/common/types';
import { routes } from '@/lib/utils/routes';
import SearchSelect from '../search-select';
import { yearOptions } from '../../constants';
import SearchModal from '../search-modal';
import apiCall from '@/lib/utils/api-call';
import { config } from '../../../../../config';
import { useAppContext } from '@/lib/utils/providers/app-context';
import { ServiceDetail } from '@/lib/types/common';

const Select = dynamic(() => import('react-select'), {
  ssr: false,
}) as React.ComponentType<import('react-select').Props<OptionType, false>>;

interface SearchFilterProps {
  services: ServiceDetail[];
}

const SearchFilter:React.FC<SearchFilterProps> = ({ services }) => {
  const t = useTranslations('LandingPage');
  const [filterForm, setFilterForm] = useState(false);
  const [selectedTypeId, setSelectedTypeId] = useState<string>("");
  const [vin, setVin] = useState("");
  const [filterData, setFilterData] = useState<FilterData>({
    type: null,
    make: null,
    model: null,
    year: null
  });
  const {setMakeId, vehicleFilter, setVehicleFilter} = useAppContext();

  useEffect(() => {
    if (vehicleFilter) {
      setFilterData({
        type: vehicleFilter.type,
        make: vehicleFilter.make,
        model: vehicleFilter.model,
        year: vehicleFilter.year,
      });
      if (vehicleFilter.make?.value) {
        setMakeId(String(vehicleFilter.make.value));
      }
      setVehicleFilter(null);
    }
  }, [vehicleFilter, setVehicleFilter, setMakeId]);

  const handleSelectChange = (
    field: keyof FilterData,
    option: OptionType | null
  ) => {
    if(field === "type" && option?.value){
      setSelectedTypeId(String(option?.value))
    }
    setFilterData(prev => ({
      ...prev,
      [field]: option,
      ...(field === "make" ? { model: null } : {}),
    }));
  };

  const handleSearch = async (scroll:boolean=false) => {
    if(vin) {
      const response = await apiCall({
        path: routes.api.lovable.vinDecode(vin),
        method: 'GET',
        base: false,
        isProtected: false,
        headers: {"x-api-key": config.vinSecretKey ?? ""},
      });

      if (response.status === 200) {
        setFilterData({
          type: {value:response.data.data.vehicleType,label:response.data.data.vehicleType},
          make: {value:response.data.data.make,label:response.data.data.make},
          model:{value:response.data.data.model || response.data.data.model_code,label:response.data.data.model||response.data.data.model_code},
          year: {value:response.data.data.year,label:response.data.data.year},
        })
      }
    };
    if(scroll) document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="flex w-full justify-center ">
      <div className="lg:flex hidden max-w-mi items-center bg-white py-5 px-7 rounded-[20px] shadow-dropdownCustom my-9">
        <div className="flex">
          <div className="xl:pr-16 pr-4 flex flex-col">
            <label htmlFor="" className="text-Indigo font-medium text-lg leading-8">{t('vinChassisNumber')}</label>
            <input type="text" value={vin} onChange={(e)=>setVin(e.target.value)}
              className="placeholder:text-LightGray placeholder:font-normal placeholder:text-base focus:outline-none leading-7"
              placeholder={t('enterYourVin')}/>
          </div>
          <div className="flex items-center justify-center">
            <p className=" bg-Primary text-white px-2 rounded-xl p-1">{t('or')}</p>
          </div>
          <div className="flex flex-col mx-auto xl:px-7 px-5">
            <label htmlFor="" className="text-Indigo font-medium text-center text-lg leading-8">{t('vehicleType')}</label>
            <div className="min-w-32">
              <SearchSelect placeholder={t('vehicleTypePlaceholder')} path={routes.api.auth.vehicleTypes} value={filterData.type} onChange={(opt) => {handleSelectChange("type", opt); }}/>
            </div>
          </div>
          <div className="flex">
            <div className="border-l-2 border-Border mt-2 mb-1"/>
          </div>
          <div className="flex flex-col mx-auto xl:px-7 px-5">
            <label htmlFor="" className="text-Indigo font-medium text-center text-lg leading-8">{t('brand')}</label>
            <div className="min-w-40">
              <SearchSelect placeholder={t('brandPlaceholder')} path={routes.api.auth.vehicleMake(selectedTypeId)} value={filterData.make} onChange={(opt) => {handleSelectChange("make", opt);setMakeId(String(opt?.value))}}/>
            </div>
          </div>
          <div className="flex">
            <div className="border-l-2 border-Border mt-2 mb-1"/>
          </div>
          <div className="flex flex-col mx-auto xl:px-7 px-5">
            <label htmlFor="" className="text-Indigo font-medium text-center text-lg leading-8">{t('modelLabel')}</label>
            <div className="min-w-32">
              <SearchSelect placeholder={t('modelPlaceholder')} path={routes.api.auth.vehicleModels} value={filterData.model} onChange={(opt) => handleSelectChange("model", opt)} dependent={true} make={filterData.make?.label ?? null}/>
            </div>
          </div>
          <div className="flex">
            <div className="border-l-2 border-Border mt-2 mb-1"/>
          </div>
          <div className="flex flex-col mx-auto xl:px-7 px-5">
            <label htmlFor="" className="text-Indigo font-medium text-center text-lg leading-8">{t('modelYear')}</label>
            <div className="min-w-32">
              <Select
                options={yearOptions}
                styles={customStyles}
                isSearchable
                placeholder={t('modelYearPlaceholder')}
                value={filterData.year}
                onChange={(opt) => handleSelectChange("year", opt)}
              />
            </div>
          </div>
        </div>
        <button className="flex items-center justify-center rounded-2xl bg-Primary w-[54px] h-[54px] hover:cursor-pointer" 
          onClick={() => 
          handleSearch(true)
        }>
          <Image src="/assets/common/searchIcon.svg" alt="search icon" width={17} height={17} />
        </button>
      </div>
      <div className="flex lg:hidden md:px-24 justify-center pt-6 w-full">
      <div className="relative w-full">
        <input
          type="text"
          className="w-full p-4 pr-12 pl-12 bg-white rounded-xl outline-none"
          placeholder={t('searchByVinNumber')}
        />
        <Image
          src="/assets/landing-page/search.svg"
          alt="search filter"
          className="absolute left-4 top-4 my-auto"
          width={24}
          height={24}
        />
        <Image
          src="/assets/landing-page/filter.svg"
          alt="search filter"
          className="absolute right-4 top-4 my-auto" onClick={()=>setFilterForm(true)}
          width={22}
          height={22}
        />
      </div>
    </div>
    {filterForm && <SearchModal services={services} onClose={()=>setFilterForm(false)} filterData={filterData} handleSelectChange={handleSelectChange} handleSearch={handleSearch} vin={vin} setVin={setVin} selectedTypeId={selectedTypeId}/>}
    </div>);
}

export default SearchFilter;
