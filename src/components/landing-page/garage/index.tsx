"use client";
import React from "react";
import GarageCard from "@/components/common/user/garage-card";
import Button from "@/components/common/user/button";
import Link from "next/link";
import apiCall from "@/lib/utils/api-call";
import Spinner from "@/components/common/user/spinner";
import { routes } from "@/lib/utils/routes";
import { toast } from "react-hot-toast";
import { LandingpageGarageProps } from "../types";
import { useTranslations } from "next-intl";

const Garage: React.FC<LandingpageGarageProps> = ({ garageData, fetchNearbyGarages, loading, children, setLimit, limit }) => {
  const t = useTranslations('LandingPage');

  const handleFav =async (id: number, is_favorite: boolean) => {
    try {
      const response = await apiCall({
        path: is_favorite ? routes.api.auth.removeFavouriteGarages(id) : routes.api.auth.addFavouriteGarages(id),
        method: is_favorite ? "DELETE" : "POST",
        isProtected: true,
      });

      if (response.status == 204 || response.status == 201 || response.status == 200) {
        const message = response.status == 204 ? "Remove from favourite garages" : "Garage added to favourites";
        toast.success(message);
        await fetchNearbyGarages();
      }
    } catch (error: unknown) {
      console.error("error", error);
    }
  }

  return (
    <div id="nearbyGarages" className="lg:px-24 px-6">
      <h2 className="flex text-CharcoalBlue font-semibold lg:text-4xl pt-5 md:text-3xl text-2xl justify-center lg:pb-11 pb-6">
        {t('nearByGarages')}
      </h2>
      {(
        <div>
          <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-7">
            {loading ? <div className="lg:col-span-4 sm:col-span-2 col-span-1 w-full flex justify-center items-center"><Spinner/></div> :   
            garageData?.slice(0, 4).map((garage) => {
              return (
                <Link
                  href={routes.ui.garageDetail(garage.id)}
                  key={garage.id}
                >
                  <GarageCard
                    garageId={garage.id}
                    handleFav={handleFav}
                    is_favorite={garage.is_favorite}
                    name={garage.name}
                    distance={garage.formatted_distance ? garage.formatted_distance : 10}
                    type={garage.type}
                    hours={{
                      open: garage.is_open_now,
                      closes: garage.close_time,
                    }}
                    rating={garage.reviews.rating || 5}
                    services={garage.services}
                    images={
                      garage.images_details && garage.images_details.length > 0
                        ? garage.images_details.map((img) => img.image)
                        : ["/assets/landing-page/garage.png"]
                    }
                  />
                </Link>
              );
            })}
            
            { !loading && (!garageData || garageData.length < 1) && (
              <>
                <div className="text-center w-full text-gray-500 lg:col-span-4 sm:col-span-2 col-span-1 py-7">
                  {t('noNearbyGarages')}
                </div>
              </>
            )}

            <div className="lg:col-span-4 sm:col-span-2 col-span-1">
              {children}  {/* Ad component */}
            </div>
            {(!loading && garageData.length > 4) &&
              garageData.slice(4, 8).map((garage) => {
                return (
                  <Link
                    href={routes.ui.garageDetail(garage.id)}
                    key={garage.id}
                  >
                    <GarageCard
                      garageId={garage.id}
                      handleFav={handleFav}
                      is_favorite={garage.is_favorite}
                      name={garage.name}
                      distance={garage.formatted_distance ? garage.formatted_distance : 10}
                      type={garage.type}
                      hours={{
                        open: garage.is_open_now,
                        closes: garage.close_time,
                      }}
                      services={garage.services}
                      rating={garage.reviews.rating || 5}
                      images={
                        garage.images_details &&
                        garage.images_details.length > 0
                          ? garage.images_details.map((img) => img.image)
                          : ["/assets/landing-page/garage.png"]
                      }
                    />
                  </Link>
                );
              })}
            {(!loading && garageData.length > 8) &&
              garageData.slice(8).map((garage) => {
                return (
                  <Link
                    href={routes.ui.garageDetail(garage.id)}
                    key={garage.id}
                  >
                    <GarageCard
                      garageId={garage.id}
                      handleFav={handleFav}
                      is_favorite={garage.is_favorite}
                      name={garage.name}
                      distance={garage.formatted_distance ? garage.formatted_distance : 10}
                      type={garage.type}
                      hours={{
                        open: garage.is_open_now,
                        closes: garage.close_time,
                      }}
                      services={garage.services}
                      rating={5}
                      images={
                        garage.images_details &&
                        garage.images_details.length > 0
                          ? garage.images_details.map((img) => img.image)
                          : ["/assets/landing-page/garage.png"]
                      }
                    />
                  </Link>
                );
            })}
          </div>
          <div className="flex justify-center">
            <Button
              disabled={
                loading ||
                limit > 23 ||
                (limit === 8 && garageData.length < 8) ||
                (limit === 16 && garageData.length < 16) ||
                (limit === 24 && garageData.length < 23)
              }
              className={`mx-auto lg:mt-11 mt-5 lg:mb-20 md:mb-12 sm:mb-10 mb-5 text-white flex gap-2 ${
                (loading ||
                  limit > 23 ||
                  (limit === 8 && garageData.length < 8) ||
                  (limit === 16 && garageData.length < 16) ||
                  (limit === 24 && garageData.length < 23)) &&
                "opacity-50"
              }`}
              onClick={() => setLimit(limit + 8)}
            >
              {t("loadMore")}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Garage;
