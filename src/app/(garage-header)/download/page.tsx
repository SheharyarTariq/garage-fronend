'use client'

import React from 'react'
import Image from 'next/image'
import { Download } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function DownloadPage() {
  const t = useTranslations('LandingPage');

  return (
    <div className="bg-OffWhite min-h-screen w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] pb-12">
        <div className="w-full lg:pb-20 md:pb-10 pb-6">
          <div className="flex px-4 flex-col w-full justify-center text-center md:py-12 py-10 bg-LavenderBlue rounded-3xl">
            {/* Title */}
            <h2 className="text-CharcoalBlue lg:font-semibold lg:text-[40px] md:text-4xl text-3xl md:pb-6 pb-2">
              {t('getTheApp')}
            </h2>

            {/* Subtitle */}
            <p className="text-Gray lg:text-xl md:text-lg text-sm font-normal">
              {t('getTheAppSubtitle1')}
            </p>
            <p className="text-Gray lg:text-xl md:text-lg text-sm font-normal lg:pb-9 pb-6">
              {t('getTheAppSubtitle2')}
            </p>

            {/* Download APK button */}
            <div className="flex justify-center mb-6">
              <a
                href="https://drive.google.com/file/d/1z0NVp2yuuM13nxYjx61SrqwzpLfXGJqU/view"
                target="_blank"
                download
                className="flex rounded-[10px] text-base py-3 px-10 font-Urbanist font-medium hover:cursor-pointerflex items-center gap-2 bg-Primary text-white shadow hover:opacity-90 transition"
              >
              <Download className="w-5 h-5" />
                <span>{t('downloadApk')}</span>
              </a>
            </div>

            {/* App screenshots */}
            <div className="flex justify-center gap-6 flex-wrap w-full">
              <div className="relative w-[240px] h-[500px] rounded-t-2xl border border-Silver/10">
                <Image
                  src="/assets/landing-page/map.png"
                  alt="App Screenshot 1"
                  fill
                  className="rounded-t-2xl"
                />
              </div>
              <div className="relative w-[240px] h-[500px] rounded-t-2xl border border-Silver/10">
                <Image
                  src="/assets/landing-page/login.png"
                  alt="App Screenshot 2"
                  fill
                  className="rounded-t-2xl"
                />
              </div>
              <div className="relative w-[240px] h-[500px] rounded-t-2xl border border-Silver/10">
                <Image
                  src="/assets/landing-page/detailpage.png"
                  alt="App Screenshot 2"
                  fill
                  className="rounded-t-2xl"
                />
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}


