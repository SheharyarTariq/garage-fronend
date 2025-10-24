import apiCall from '@/lib/utils/api-call';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react'
import { customSignupStyles } from '@/lib/utils/select-style'
import { FilterOptionType } from '@/components/common/types';

const Select = dynamic(() => import('react-select'), {
  ssr: false,
}) as React.ComponentType<import('react-select').Props<FilterOptionType, false>>;

interface SeacrchSelectProps{
  placeholder: string;
  path: string;
  value: FilterOptionType | null;
  onChange: (option: FilterOptionType | null) => void;
  workshop?: boolean;
}

const SelectVehicleWorkshop:React.FC<SeacrchSelectProps> = ({placeholder, path, value, onChange, workshop=false}) => {
  const [options, setOptions] = useState<FilterOptionType[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await apiCall({
          path,
          method: "GET",
          isProtected: true,
        })
        
        if (response.status == 200) {
          let formattedOptions;
          if (workshop) {
            formattedOptions = response.data.map((item: {id: number; license_plate?: string; name?: string}) => ({
              value: item.id,
              label: item.name 
            }));
          }else{
            formattedOptions = response.data.vehicles.map((item: {id: number; license_plate?: string; name?: string}) => ({
              value: item.id,
              label: item.license_plate,
            }));
          }
          setOptions(formattedOptions);
        }
      } catch (error: unknown) {
          console.error("error",error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [path]);

  return (
    <Select
      options={ options }
      styles={customSignupStyles}
      isSearchable
      placeholder={loading ? "Loading..." : placeholder}
      isLoading={loading}
      value={value}
      onChange={onChange}
    />
  )
}

export default SelectVehicleWorkshop;
