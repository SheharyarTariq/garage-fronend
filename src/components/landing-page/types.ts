import { ServiceDetail, Workshop } from "@/lib/types/common";
import { FilterData, FilterOptionType } from "../common/types";
import { Dispatch, SetStateAction } from "react";

export interface LocationType {
  latitude: number;
  longitude: number;
}

export interface AdResponse {
  id: number;
  image: string;
}

export interface AdvertisementProps{
  advertisement: AdResponse;
}

export interface LandingpageGarageProps {
  loading: boolean;
  limit: number;
  setLimit: Dispatch<SetStateAction<number>>
  garageData: Workshop[]
  fetchNearbyGarages: () => void;
  children?: React.ReactNode;
}

export interface SearchModalProps{
  onClose: ()=>void;
  filterData: FilterData;
  handleSearch: () => void;
  handleSelectChange: (
    field: keyof FilterData,
    option: FilterOptionType | null
  ) => void;
  vin: string;
  setVin: React.Dispatch<React.SetStateAction<string>>;
  services: ServiceDetail[];
  selectedTypeId: string
}

export interface SeacrchSelectProps{
  placeholder: string;
  path: string;
  value: FilterOptionType | null;
  onChange: (option: FilterOptionType | null) => void;
  dependent?: boolean;
  make?: string | null;
  style?: boolean;
}

export interface ServiceType {
  id: number;
  name: string;
  make?: string | null;
}

export interface MapProps {
  location: LocationType,
  garages: Workshop[]
}

export interface MapGarageProps {
  // defaultData: Workshop[];
  children: React.ReactNode;
}

export interface OurServicesProps {
  services: ServiceDetail[];
}

export interface LandingPageProps {
  services: ServiceDetail[];
  // advertisement: AdResponse;
}
