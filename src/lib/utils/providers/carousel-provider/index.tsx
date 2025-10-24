'use client';
import React, { ReactNode } from 'react';
import Carousel from 'react-multi-carousel';

interface CarouselProviderProps {
  children: ReactNode;
  arrows?: boolean;
}

const responsive = {
  all: {
    breakpoint: { max: 4000, min: 0 },
    items: 1,
  },
};

export default function CarouselProvider({ children, arrows=false }: CarouselProviderProps) {
  return (
    <Carousel
      responsive={responsive}
      showDots
      arrows={arrows}
      infinite
      autoPlay
      autoPlaySpeed={4000}
      dotListClass="custom-dot-list-style"
    >
      {children}
    </Carousel>
  );
}
