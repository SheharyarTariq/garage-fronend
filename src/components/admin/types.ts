import { User } from "@/lib/types/admin";
import { Workshop } from "@/lib/types/common";

export interface Ad {
  id: number;
  workshop: {
    name: string
  }
  title: string
  name: string;
  image: string;
  views: number;
  timeline_days_left: number;
  duration_in_days: number;
  status: 'active' | 'inactive' | 'pending';
}

export interface AddProps {
  adToEdit?: {
    id: number;
    title: string;
    description: string;
    country: string;
    duration_in_days: number|string;
    image: string;
  };
}

export interface AdFormProps {
  title: string;
  duration_in_days: number|string;
  description: string;
  country: string,
  image: File | null;
}

export interface AdvertisingProps{
  ad: Ad[];
}

export interface DashboardProps{
  garage: Workshop[]
  stats: Stats
}

export interface Stats {
  total_users: number;
  total_garages: number;
  active_users: number;
  total_workshop_owners: number;
  active_workshop_owners: number;
  total_customers: number;
  active_customers: number;
  total_pending_workshops: number;
  total_rejected_workshops: number;
  total_vehicles: number;
}

export interface UserProps {
  garageUser: boolean;
  user: {
    workshop_owners:User[];
    customers:User[];
  }
  stats: Stats;
}
