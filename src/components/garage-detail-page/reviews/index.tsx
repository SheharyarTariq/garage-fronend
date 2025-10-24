'use client'
import ProgressBar from "../../common/user/progress-bar";
import Image from "next/image";
import Button from "@/components/common/user/button";
import React, { useState } from "react";
import { ReviewProps } from "../types";
import { useTranslations } from 'next-intl';

const Reviews: React.FC<ReviewProps> = ({ rating, reviews }) => {
  const STAR_ICON = "/assets/garage-detail/star.svg";
  const [showAll, setShowAll] = useState<boolean>(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 4);
  const t = useTranslations('Reviews');

  return (
    <div className="lg:px-24 px-6 lg:pt-12 pt-6">
      <h2 className="text-LightBlueBharcoal font-semibold lg:text-[32px] text-2xl">
        {t('ratingsAndReviews')}
      </h2>
      {reviews.length ? (
        <>
          <div className="text-LightBlueBharcoal font-medu=ium font-Urbanist lg:text-[40px] text-3xl flex items-center">
            <p>{rating || 4.0}&nbsp;</p>
            <Image
              src="/assets/garage-detail/rating.svg"
              alt="rating icon"
              width={35}
              height={35}
              className="pb-2"
            />
          </div>
          <p className="text-xl text-Primary font-Urbanist font-normal pt-1">
            ({reviews.length}&nbsp;{t('ratings')})
          </p>
          <div className="grid grid-cols-12 lg:space-x-20 lg:pt-7 pt-4 ">
            <p className="md:col-span-2 col-span-12 font-medium text-DimGray font-Urbanist text-lg ">
              {t('condition')}
            </p>
            <div className="w-full items-center flex md:col-span-10 col-span-12 md:pt-0 pt-2">
              <ProgressBar progress={20} />
            </div>
            <p className="md:col-span-2 col-span-12 font-medium text-DimGray font-Urbanist text-lg md:pt-12 pt-4">
              {t('price')}
            </p>
            <div className="w-full items-center flex md:col-span-10 col-span-12 md:pt-12 pt-2">
              <ProgressBar progress={20} />
            </div>
          </div>
          <div className="pt-20">
            <h2 className="text-LightBlueBharcoal font-semibold text-[32px]">
              {t('reviews')}
            </h2>
            <div className="grid md:grid-cols-2 lg:gap-x-20 gap-x-10 ">
              {displayedReviews?.map((review, index) => (
                <div
                  key={index}
                  className="flex items-start border-b border-Lavender pb-5 lg:gap-5 gap-2 pt-7"
                >
                  <div className="relative lg:min-w-28 lg:min-h-28 md:min-w-20 md:min-h-20 min-w-16 min-h-16">
                    <Image
                      src={review.profile_photo_url}
                      alt={`${review.author_name} photo`}
                      fill
                      className="rounded-full"
                    />
                  </div>
                  <div>
                    <div>
                      <div className="flex w-full">
                        {[...Array(review.rating)].map((_, i) => (
                          <div
                            key={i}
                            className="relative w-4 h-4 lg:w-5 lg:h-5"
                          >
                            <Image src={STAR_ICON} alt="star icon" fill />
                          </div>
                        ))}
                      </div>
                      <div className="pt-4 flex items-center">
                        <p className="font-Urbanist text-LightBlueBharcoal lg:text-[22px] md:text:xl text-lg font-medium pr-[6px]">
                          {review.author_name}
                        </p>
                        <p className="font-normal text-DimGray font-Urbanist lg:text-base md:text-sm text-xs">
                          {new Date(review.time * 1000).toLocaleString()}
                        </p>
                      </div>
                      <p className="font-Urbanist font-normal lg:text-lg md:text-base text-sm pt-3 text-DimGray">
                        {review.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {displayedReviews.length > 3 &&
            <Button
              className={`${
                showAll && "opacity-50"
              } bg-Primary text-white px-12 mt-8`}
              onClick={() => setShowAll(true)}
            >
              {t('seeMore')}
            </Button>}
          </div>
        </>
      ) : (
        <p className="text-DimGray font-Urbanist text-base pt-6">
          {t('noReviewsFound')}
        </p>
      )}
    </div>
  );
};

export default Reviews;
