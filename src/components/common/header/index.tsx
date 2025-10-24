'use client'
import Image from "next/image";
import Link from "next/link";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { getGreeting } from "@/lib/services/greeting";
import { routes } from "@/lib/utils/routes";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/lib/services/logout";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import LanguageDropdown from "../language-dropdown";

const Header: React.FC = () => {
  const { searchRecord, setSearchRecord, headerTitle, currentUser, setCurrentUser } = useAppContext();
  const t = useTranslations('Header');
  const c = useTranslations('Common');
  const greeting = getGreeting();
  const [profileDropdown, setProfileDropdown] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10 sticky top-0">
      <div className="flex items-center gap-2">
        <Link href={routes.ui.root} className="flex md:hidden">
          <Image src="/assets/icon.svg" alt="logo" height={32} width={32}/>
        </Link>
        <h2 className="flex md:text-lg text-Primary underline md:font-semibold text-base font-medium">{t(greeting)}&nbsp;<span className="sm:flex hidden">{currentUser?.first_name || currentUser?.username}&nbsp;👋🏼</span></h2>
      </div>
      <div className="flex items-center sm:space-x-4 space-x-2">
        {headerTitle === "Dashboard" && 
        <div className="relative">
          <input
            type="search"
            placeholder={t('searchPlaceholder')}
            className="pl-10 pr-4 py-2 sm:flex hidden lg:w-40 w-32 font-Urbanist placeholder:text-LightGray rounded-[10px] border border-Silver focus:outline-none focus:border-Primary focus:ring focus:ring-Primary"
            value={searchRecord}
            onChange={(e) => setSearchRecord(e.target.value)}
          />
          <Image className="absolute left-3 top-2.5" src="/assets/common/search.svg" alt="search icon" width={20} height={20} />
        </div>}
        <LanguageDropdown buttonClassName="relative flex h-10 md:w-12 w-10">
          <Image src="/assets/header/language.svg" alt="language icon" fill />
        </LanguageDropdown>
        <div ref={profileRef} className="flex relative items-center py-2">
          <Image
            onClick={() => setProfileDropdown((prev) => !prev)}
            src="/assets/user/header/avatar.svg"
            alt="Profile"
            className="rounded-full relative mr-2 hover:cursor-pointer"
            width={32}
            height={32}
          />
          {profileDropdown && (
            <div className="absolute top-full right-0 mt-2 border bg-white rounded border-Border shadow py-2 z-10 min-w-24">
              <Link
                href={routes.ui.root}
                onClick={() => setProfileDropdown(false)}
                className="block px-4 py-2 hover:bg-LavenderBlue w-full text-left hover:cursor-pointer"
              >
                {t('home')}
              </Link>
              {currentUser && (
                <Link
                  href={
                    currentUser?.role === "workshop_owner"
                      ? routes.ui.garageProfile
                      : currentUser?.role === "customer"
                      ? routes.ui.userProfile
                      : routes.ui.root
                  }
                  onClick={() => setProfileDropdown(false)}
                  className="block px-4 py-2 hover:bg-LavenderBlue w-full text-left hover:cursor-pointer"
                >
                  {t('profile')}
                </Link>
              )}

              <button
                onClick={()=>{setProfileDropdown(false);logout(router, setCurrentUser);}}
                className="block px-4 py-2 hover:bg-gray-100 w-full text-left hover:cursor-pointer whitespace-nowrap"
              >
                {c('logout')}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
