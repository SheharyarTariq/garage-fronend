import { Workshop } from "@/lib/types/common";

export interface VehicleApiResponseData {
  id: number;
  type_details: { id: number; name: string };
  make_details: { id: number; name: string };
  model_details: { id: number; name: string; make: { id: number; name: string } };
  year: number;
  vin: string;
  color: string;
  license_plate: string;
  yearly_expense: number,
  monthly_expense: number,
  images_details: { id: number; image: string }[];
}

export interface VehicleCardData {
  id: number;
  type: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  color: string;
  license_plate: string;
  yearly_expense: number,
  monthly_expense: number,
  images_details: { id: number; image: string }[];
}

export interface FavouriteGarageData {
  id: number;
  workshop: Workshop;
}
