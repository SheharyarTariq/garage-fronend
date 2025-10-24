import apiCall from '@/lib/utils/api-call';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react'
import { customSignupStyles, customStyles } from '@/lib/utils/select-style'
import { FilterOptionType } from '@/components/common/types';
import { SeacrchSelectProps, ServiceType } from '../../types';

const Select = dynamic(() => import('react-select'), {
	ssr: false,
}) as React.ComponentType<import('react-select').Props<FilterOptionType, false>>;

const SearchSelect:React.FC<SeacrchSelectProps> = ({placeholder, path, value, onChange, dependent, make, style}) => {
	const [options, setOptions] = useState<FilterOptionType[]>([]);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
    const fetchVehicleTypes = async () => {
			setLoading(true);
			try {
     		const response = await apiCall({
					path,
					method: "GET",
					isProtected: false,
     		})
        
				if (response.status == 200) {
					const formattedOptions = response.data?.map((item: ServiceType) => ({
						value: item.id,
						label: item.name,
						make: item?.make
					}));

					setOptions(formattedOptions);
				}
			} catch (error: unknown) {
					console.error("error",error);
			} finally {
				setLoading(false);
			}
    };

    fetchVehicleTypes();
  }, [path]);

  return (
		<Select
			options={(!dependent) ? options : options.filter((opt)=>opt?.make === make)}
			styles={style ? customSignupStyles : customStyles}
			isSearchable
			placeholder={loading ? "Loading..." : placeholder}
      isLoading={loading}
      value={value}
      onChange={onChange}
		/>
  )
}

export default SearchSelect;
