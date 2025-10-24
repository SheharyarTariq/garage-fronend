import { Review, Workshop } from "@/lib/types/common";

interface ImageItem {
  id: string | number;
  url: string;
}

export interface ImageGridProps {
  images: ImageItem[];
  fav: boolean;
}

export interface GarageDetailMapProps{
  garage: Workshop | null
}

export interface NearbyWorkshopProps {
  lat: number;
  lng: number;
  id: string;
}

export interface ReviewProps {
  reviews: Review[];
  rating: number
}