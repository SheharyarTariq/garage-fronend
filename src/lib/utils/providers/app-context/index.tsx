'use client'
import Modal from "@/components/common/Modal";
import apiCall from "../../api-call";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from "react";
import { routes } from "@/lib/utils/routes";
import { FilterData, UserType } from "@/components/common/types";
import { getTokens, removeTokens } from "../../auth-cookies";
import { getCountryFromLatLng } from "@/lib/services/get-country";

export type VehicleFilterData = FilterData;

export interface AppContextType {
  currentUser: UserType | null;
  setCurrentUser: (value: UserType | null) => void;
  isAuthLoading: boolean;
  searchRecord: string;
  setSearchRecord: (value: string) => void;
  headerTitle: string;
  setHeaderTitle: (title: string) => void;
  location: { latitude: number; longitude: number };
  setLocation: (value: { latitude: number; longitude: number }) => void;
  locationModal: boolean;
  setLocationModal: (value: boolean) => void;
  country: string;
  setCountry: Dispatch<SetStateAction<string>>;
  makeId: string;
  setMakeId: (value: string) => void;
  serviceId: string;
  setServiceId: (value: string) => void;
  vehicleFilter: VehicleFilterData | null;
  setVehicleFilter: Dispatch<SetStateAction<VehicleFilterData | null>>;
}

export interface AppProviderProps {
  children: ReactNode;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider = ({ children }: AppProviderProps) => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [searchRecord, setSearchRecord] = useState<string>("");
  const [headerTitle, setHeaderTitle] = useState<string>("");
  const [location, setLocation] = useState({latitude:40.416729 ,longitude:-3.703339})
  const [country, setCountry] = useState<string>('');  
  const [locationModal, setLocationModal] = useState(false);
  const [makeId, setMakeId] = useState<string>('');  
  const [serviceId, setServiceId] = useState<string>('');  
  const [vehicleFilter, setVehicleFilter] = useState<VehicleFilterData | null>(null);

  useEffect(() => {
    const initAuth = async () => {
      const { accessToken, refreshToken } = await getTokens();

      if (accessToken && refreshToken) {
        try {
          const response = await apiCall({
            path: routes.api.auth.profile,
            method: "GET",
            isProtected: true,
          });

          if (response.status === 200) {
            setCurrentUser(response.data as UserType);
          } else {
            setCurrentUser(null);
            await removeTokens();
          }
        } catch {
          setCurrentUser(null);
          await removeTokens();
        }
      } else {
        setCurrentUser(null);
        await removeTokens();
      }
      setIsAuthLoading(false);
    };

    initAuth();
  }, []);

    useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const coords = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          setLocation(coords);
            const userCountry = await getCountryFromLatLng(pos.coords.latitude, pos.coords.longitude);
            setCountry(userCountry);
        },
        () => {
          setLocationModal(true);
          console.warn('Location denied');
        }
      );
    }
  }, []);

  return (
    <AppContext.Provider value={{ setLocationModal, makeId, setMakeId, serviceId, setServiceId, locationModal, country, setCountry, currentUser,location, setLocation, setCurrentUser, isAuthLoading, searchRecord, setSearchRecord, headerTitle, setHeaderTitle, vehicleFilter, setVehicleFilter }}>
      {children}
      {locationModal && <Modal onConfirm={()=>{setLocationModal(false)}} />}  
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
