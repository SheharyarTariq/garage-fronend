import { User } from "@/lib/types/admin";
import { ServiceDetail, Workshop } from "@/lib/types/common";

export interface OptionType {
  value: string;
  label: string;
};
// export interface OptionTypes {
//   name: string;
//   id: string;
// };

export interface UserType {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  is_admin: boolean;
  role: string;
  status?: string;
  country: string,
  phone: string
  has_paid_for_multiple_workshops: boolean;
}

export interface FilterData {
  type: FilterOptionType | null;
  make: FilterOptionType | null;
  model: FilterOptionType | null;
  year: FilterOptionType | null;
}

export interface FilterOptionType {
  value: string;
  label: string;
  make?: string;
};

export interface Location {
    id?: number;
    address: string;
    city: string;
    state: string;
    postal_code: string;
    latitude: number ;
    longitude: number ;
    place_id?: string;
}

export interface CityOption {
  value: string;
  label: string;
  latitude: number;
  longitude: number;
}

export interface GarageCardProps {
  is_favorite?: boolean;
  handleFav: (id:number, is_favorite: boolean)=> void;
  garageId?: number;
  name: string;
  distance: string|number;
  type: string;
  hours: {
    open: boolean;
    closes: string;
  };
  services: ServiceDetail[]
  rating: number;
  images: string[];
}

export interface ProfileFormData {
  first_name?: string;
  last_name?: string;
  username: string;
  email: string;
  phone?: string;
  country: string;
}

export interface PostGarageProps {
  isAdmin?: boolean;
  garageToEdit?: Workshop;
}

export interface OpeningHour {
  day_of_week: number | null;
  start_time: string;
  end_time: string;
};

export interface PostGarageFormProps{
  name: string;
  type: string;
  phone_number: string;
  whatsapp_number: string;
  email: string;
  tax_number: string;
  location: {
    id?: number;
    address: string;
    city: string;
    state: string;
    postal_code: string;
    latitude: number ;
    longitude: number;
    place_id?: string;
}
  open_time?: string;
  opening_hours:OpeningHour[];
  close_time?: string;
  description: string;
  highlights: string;
  is_universal: boolean;
  vehicle_makes: number[];
  services: { service: number; is_highlight: boolean }[];
  images: File[];
}

export interface DeleteModalProps {
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  loading?: boolean;
}
export interface InputProps {
  name: string;
  type?: string;
  value: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  readOnly?: boolean;
  className?: string;
  min?: number;
  icon?: React.ReactNode;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface MapProps {
  onLocationChange: (location: Location) => void;
  initialLocation?: Location;
  error?: string;
  fieldErrors?: {
    city?: string;
    state?: string;
    postal_code?: string;
    latitude?: string;
    longitude?: string;
    address?: string;
  };
  setValidationErrors: React.Dispatch<React.SetStateAction<ValidationErrors>>;
}

export interface MenuItem {
  label: string;
  href: string;
}

export interface MenuProps {
  onClose: () => void;
  onLogin: () => void;
}

export interface CountrySelectModalProps {
  onConfirm: () => void;
  closeIcon?: boolean;
}

export interface ProfileProps{
  user: ProfileFormData;
  profile?: string;
  id?: string;
}

export interface TinyEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export interface ButtonProps {
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
  type?: "submit"|"button"
  disabled?: boolean;
}

export interface GoogleMapProps extends Partial<Location> {
  garages?: Workshop[];
  latitude: number;
  longitude: number;
  hideCurrentLocation?: boolean;
}

export interface PhoneNumberInputProps {
  phoneNumber?: string;
  className?: string;
  onChange?: (value: string) => void;
}

export interface ProgressBarProps {
  progress : number;
}

export interface VehicleCardProps {
  id: number
  vin: string;
  make: string;
  model: string;
  year: number;
  type: string;
  color: string;
  license_plate: string;
  images_details: { id: number; image: string }[];
  getVehicles: () => void;
  yearly_expense: number;
  monthly_expense: number;
  isGarage?: boolean;
}

export interface VehicleProps {
  id: number;
  license_plate: string;
  vin: string;
  year: number;
  color: string;
  created_at: string;
  energy_kw: number | string;
  cylinder_capacity: number | string;
  images_details: {
    id: number;
    image: string;
    uploaded_at: string;
  }[];
  make_details: {
    id: number;
    name: string;
  };
  model_details: {
    id: number;
    make: string;
    name: string;
  };
  type_details: {
    id: number;
    name: string;
  };
  owner: User
  
}