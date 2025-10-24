import React from 'react';
import HeroSection from "@/components/landing-page/hero-section";
import OurServices from "@/components/landing-page/our-services";
import ChooseUS from "@/components/landing-page/choose-us";
import BlogPost from "@/components/landing-page/blog-post";
import DownloadApp from "@/components/landing-page/download-app";
import ScrollToTop from '../common/scroll-to-top';
import dynamic from 'next/dynamic';
import { LandingPageProps } from './types';
import Advertisement from './advertisement';

const MapAndGarage = dynamic(() => import("./map-garage-wrapper"));

const LandingPage = ({ services }: LandingPageProps) => {

  return (
    <main>
      <HeroSection services={services}/>
      <OurServices services={services} />
      <MapAndGarage>
        <Advertisement />
      </MapAndGarage>
      <ChooseUS/>
      <BlogPost/>
      <DownloadApp/>
      <ScrollToTop/>
    </main>
  );
}

export default LandingPage;
