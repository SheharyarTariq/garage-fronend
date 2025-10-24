'use client'
import React from 'react';
import Image from 'next/image'
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Link from 'next/link';
import { routes } from '@/lib/utils/routes';
import { useTranslations } from 'next-intl';

const Footer:React.FC = () => {
  const t = useTranslations('Footer');
  const getInstagramLink = () => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      if (hostname.includes(".mx")) {
        return 'https://instagram.com/mitaller.mx';
      }else{
        return 'https://instagram.com/mitaller_co';
      }
    }
    return 'https://instagram.com/mitaller_co';
  };

  return (
    <div className="bg-LavenderBlue">
      <div className="lg:px-24 px-6 sm:pt-16 pt-8 ">
        <div className="grid grid-cols-4 pb-7">
          <div className="lg:col-span-1 sm:col-span-2 col-span-4">
            <Link href={routes.ui.root} className="flex items-center">
              <div className="relative h-8 w-10 sm:h-12">
                <Image src="/assets/icon.svg" alt="logo" fill/>
              </div>
              <div className="md:text-3xl text-2xl font-QuicksandBold font-normal text-Primary">
                Mi Taller
              </div>
            </Link>
            <p className="text-LightGray text-sm font-normal pr-5 sm:pt-4 pt-4">{t('description')}</p>
          </div>
          <div className="flex sm:justify-center sm:mx-auto w-full sm:col-span-1 col-span-2">
            <div>
              <h2 className="text-Indigo font-semibold sm:text-xl text-base sm:pb-9 pb-4 sm:pt-0 pt-4">{t('takeTour')}</h2>
              <ul>
                <li className="font-normal text-Indigo sm:text-lg text-sm pb-5">{t('features')}</li>
                <li className="font-normal text-Indigo sm:text-lg text-sm pb-5">{t('partner')}</li>
                <li className="font-normal text-Indigo sm:text-lg text-sm pb-5">{t('product')}</li>
                <Link href={routes.ui.download} className="hover:cursor-pointer"><li className="font-normal text-Indigo sm:text-lg text-sm  pb-5">{t('download')}</li></Link>

              </ul>
            </div>
          </div>
          <div className="flex sm:justify-center sm:mx-auto w-full sm:col-span-1 col-span-2 sm:pt-0 pt-4">
            <div>
              <h2 className="text-Indigo font-semibold sm:text-xl text-base sm:pb-9 pb-4">{t('ourCompany')}</h2>
              <ul>
                <li className="font-normal text-Indigo sm:text-lg text-sm  pb-5">{t('aboutUs')}</li>
                <li className="font-normal text-Indigo sm:text-lg text-sm  pb-5">{t('blog')}</li>
                <li className="font-normal text-Indigo sm:text-lg text-sm  pb-5">{t('contactUs')}</li>
                <Link href={routes.ui.disclaimer} className="hover:cursor-pointer"><li className="font-normal text-Indigo sm:text-lg text-sm  pb-5">{t('disclaimer')}</li></Link>
                <Link href={routes.ui.termsConditions} className="hover:cursor-pointer"><li className="font-normal text-Indigo sm:text-lg text-sm  pb-5">{t('termsConditions')}</li></Link>

              </ul>
            </div>
          </div>
          <div className="flex lg:justify-center lg:mx-auto w-full sm:col-span-1 col-span-4 sm:pt-0 pt-4">
            <div>
              <h2 className="text-Indigo font-semibold sm:text-xl text-base sm:pb-9 pb-4">{t('followUs')}</h2>
              <div className="flex gap-3">
                <a 
                  href="https://www.facebook.com/profile.php?id=61582208537348" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <Facebook className="w-8 h-8 text-Primary hover:opacity-80 transition-opacity" />
                </a>
                <a 
                  href="https://x.com/MiTaller_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <Twitter className="w-8 h-8 text-Primary hover:opacity-80 transition-opacity" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/108839133" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-8 h-8 text-Primary hover:opacity-80 transition-opacity" />
                </a>
                <a 
                  href={getInstagramLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-8 h-8 text-Primary hover:opacity-80 transition-opacity" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-Border w-full text-center">
          <p className="text-LightGray font-normal sm:text-base text-xs sm:pt-6 pt-4 sm:pb-11 pb-6">{t('copyright')}</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
