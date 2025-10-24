'use client'
import "react-multi-carousel/lib/styles.css";
import Carousel from "react-multi-carousel";
import Image from "next/image";
import CarouselProvider from "@/lib/utils/providers/carousel-provider";
import React, { useEffect, useRef, useState } from "react";
import { ImageGridProps } from "../types";
import { useScreenWidth } from "@/lib/hooks/screen-size";

const ImageGrid: React.FC<ImageGridProps> = ({ images }) => {
  const count = images.length;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const screenWidth = useScreenWidth();
  const isMobile = screenWidth !== null && screenWidth < 768;

  const carouselRef = useRef<Carousel>(null);

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex !== null && carouselRef.current) {
      setTimeout(() => {
        carouselRef.current?.goToSlide(selectedIndex);
      }, 0);
    }
  }, [selectedIndex]);

  
  const renderImages = () => {
    if(isMobile){
      return (
        <CarouselProvider>
          <div className="md:hidden flex w-full relative aspect-[16/9] hover:cursor-pointer rounded-xl overflow-hidden">
            <Image
              src={images[0].url}
              alt={`Image ${images[0].id}`}
              fill
              className="object-cover"
            />
          </div>
        </CarouselProvider>) 
    }
    if (count === 1 ) {
      return (
        <div className="md:flex hidden w-full relative aspect-[16/9] sm:aspect-[4/3] md:aspect-[3/2] lg:w-full hover:cursor-pointer lg:h-[588px] rounded-xl overflow-hidden" onClick={() => setSelectedIndex(0)}>
          <Image
            src={images[0].url}
            alt={`Image ${images[0].id}`}
            fill
            className="object-cover"
          />
        </div>
      );
    }

    if (count === 2) {
      return (
        <div className="md:flex hidden w-full aspect-[2/1] sm:aspect-[3/2] md:aspect-[4/2] lg:aspect-[5/2] xl:aspect-[6/2]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full">
            {images.slice(0, 2).map((image, index) => (
              <div key={image.id} className="relative w-full h-full hover:cursor-pointer" onClick={() => setSelectedIndex(index)}>
                <Image
                  src={image.url}
                  fill
                  className="object-cover rounded-xl"
                  alt={`Image ${image.id}`}
                />
              </div>
            ))}
          </div>
        </div>

      );
    }

    if (count === 3) {
      return (
        <div className="md:grid hidden grid-cols-1 md:grid-cols-2 gap-4 md:h-[588px]">
          <div className="grid grid-rows-2 gap-4 md:h-[588px]">
            {images.slice(0, 2).map((image, index) => (
              <div key={image.id} className="relative w-full hover:cursor-pointer aspect-[3/2] md:aspect-auto md:h-full" onClick={() => setSelectedIndex(index)}>
                <Image
                  src={image.url}
                  alt={`Image ${image.id}`}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            ))}
          </div>

          <div className="relative w-full hover:cursor-pointer aspect-[3/2] md:aspect-auto md:h-full" onClick={() => setSelectedIndex(2)}>
            <Image
              key={images[2].id}
              src={images[2].url}
              alt={`Image ${images[2].id}`}
              fill
              className="object-cover rounded-xl"
            />
          </div>
        </div>
      );
    }

    if (count > 3) {
      return (
        <div className="md:grid hidden grid-cols-1 md:grid-cols-2 gap-4 md:h-[588px]">
          {/* Left Column with 2 stacked images */}
          <div className="grid grid-rows-2 gap-4 md:h-full">
            {images.slice(0, 2).map((image, index) => (
              <div
                key={image.id}
                className="relative w-full hover:cursor-pointer aspect-[3/2] md:aspect-auto md:h-full" onClick={() => setSelectedIndex(index)}
              >
                <Image
                  src={image.url}
                  alt={`Image ${image.id}`}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>
            ))}
          </div>
         {/* Right Column with 1 big image + buttons */}
          <div className="relative w-full hover:cursor-pointer aspect-[3/2] md:aspect-auto md:h-full"  onClick={() => setSelectedIndex(2)}>
            <Image
              key={images[2].id}
              src={images[2].url}
              alt={`Image ${images[2].id}`}
              fill
              className="object-cover rounded-xl"
            />

            {/* Top-right Button */}
            <div className="absolute top-3 right-3 bg-white rounded-[5px] flex justify-center items-center shadow-md">
              <button className="text-Primary p-1 hover:cursor-pointer">
                <Image
                  src="/assets/garage-detail/fav.svg"
                  alt="favourite icon"
                  width={24}
                  height={20}
                />
              </button>
            </div>

            {/* Bottom-right Button */}
            <div className="absolute bottom-3 right-3">
              <button className="bg-white text-Primary text-sm px-5 py-2 rounded-[10px] hover:cursor-pointer shadow-md" onClick={()=>setSelectedIndex(0)}>
                View All Photos
              </button>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="w-full px-6 lg:px-24">{renderImages()}
{selectedIndex !== null && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm touch-none">
    <div className="relative w-full max-w-5xl h-[90vh] px-4">
      {/* Close button */}
      <button
        onClick={() => setSelectedIndex(null)}
        className="absolute top-4 right-4 text-white hover:text-gray-300 z-50 hover:cursor-pointer"
        aria-label="Close image"
      >
        <Image src="/assets/authentication/close.svg" alt="close icon" width={24} height={24} />
      </button>

      <Carousel
        additionalTransfrom={2}
        ref={carouselRef}
        arrows
        autoPlay={false}
        centerMode={false}
        className="carousel-container"
        containerClass="carousel-container"
        draggable
        keyBoardControl
        minimumTouchDrag={80}
        renderButtonGroupOutside={false}
        renderDotsOutside={false}
        responsive={{
          all: {
            breakpoint: { max: 4000, min: 0 },
            items: 1
          }
        }}
        showDots={false}
        sliderClass=""
        slidesToSlide={1}
        swipeable
        customTransition="all 0.3s"
        transitionDuration={300}
        partialVisible={false}
        itemClass="carousel-item-padding-40-px"
        customLeftArrow={null}
        customRightArrow={null}
      >
        {images.map((img) => (
          <div key={img.id} className="relative w-full h-[90vh]">
            <Image
              src={img.url}
              alt={`Image ${img.id}`}
              fill
              className="object-contain"
            />
          </div>
        ))}
      </Carousel>
    </div>
  </div>
)}

    </div>);
};

export default ImageGrid;
