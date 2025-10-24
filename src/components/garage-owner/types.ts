import { Workshop } from "@/lib/types/common";

export interface DashoardProps{
  garage:Workshop[]
}

export interface GaragesProps {
  isAdmin?: boolean;
  garageToEdit?: Workshop;
}
