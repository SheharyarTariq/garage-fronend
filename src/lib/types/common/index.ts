import { OpeningHour } from "@/components/common/types";
import { ReactNode } from "react";

export interface DashboardLayoutProps {
  children: ReactNode;
}

export interface Location {
    id?: number;
    address: string;
    city: string;
    state: string;
    postal_code: string;
    latitude: number | string ;
    longitude: number | string ;
    place_id?: string;
}

export interface ServiceDetail {
    id: number;
    name: string;
    description: string;
    base_price: string;
    image: string;
    is_highlight: boolean;
    service_id: number;
}

interface Owner {
    id: number;
    email: string;
    username: string;
    first_name: string;
    has_paid_for_multiple_workshops: string;
    last_name: string;
    is_admin: boolean;
    role: string;
    status: string;
    country: string;
    signup_ip: string;
}

interface ImageDetail {
    id: number;
    image: string;
}  

export interface Review {
  author_name: string;
  author_url: string;
  profile_photo_url: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
  translated: boolean;
}

export interface Workshop {
    id: number;
    is_favorite: boolean;
    description: string;
    highlights: string;
    name: string;
    phone_number: string;
    whatsapp_number: string;
    email: string;
    tax_number: string;
    location: Location;
    services_details: ServiceDetail[];
    services: ServiceDetail[];
    type: string;
    status: string;
    is_active: boolean;
    open_time: string;
    opening_hours:OpeningHour[]
    close_time:string;
    is_open_now:boolean;
    created_at: string;
    owner: Owner;
    images_details: ImageDetail[];
    is_universal: boolean;
    vehicle_makes: number[];
    distance?: number;
    formatted_distance?: string;
    reviews: {
      reviews: Review[];
      rating: number;
      name: string;
    };
    getGarages?: () => void;
    garagePage?: boolean;
}

export interface DashboardCard {
  id: string;
  title: string;
  value: number;
  icon: string;
  iconBgColor: string;
  subText: {
    value?: number;
    prefixIcon?: string;
    text: string;
    textColor: string;
  };
}
