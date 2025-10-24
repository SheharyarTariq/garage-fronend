'use client'
import Image from "next/image";
import Link from "next/link";
import { logout } from "@/lib/services/logout";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { routes } from "@/lib/utils/routes";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LanguageDropdown from "../../language-dropdown";

const Header: React.FC = () => {
  const { setCurrentUser } = useAppContext();
  const [profileDropdown, setProfileDropdown] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const t = useTranslations('Header');
  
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
    <header className="flex justify-between items-center bg-Primary text-white lg:px-10 px-6 py-3 md:px-6 md:py-4 sticky top-0 z-10">
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <Link href={routes.ui.root} className="flex md:hidden">
              <Image src="/assets/header/whiteLogo.svg" alt="logo" height={40} width={40}/>
          </Link>
          <h2 className="font-medium text-2xl flex">Admin <span className="hidden md:flex">👋🏼,</span></h2>
        </div>
        <p className="font-normal text-sm lg:flex hidden">{t('manageDashboard')}</p>
      </div>
      <div className="flex items-center gap-4">
        <LanguageDropdown buttonClassName="relative py-1 items-center gap-2 border border-gray-300 rounded-lg sm:px-3 px-1 text-sm flex">
          <Image src="/assets/admin/header/flagUs.svg" alt="" width={22} height={22} />
          <span className="flex">En / Es</span>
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
            <div className="absolute top-full right-0 mt-2 bg-white rounded border-Border shadow py-2 z-10 min-w-24">
                <Link
                  href={routes.ui.root}
                  onClick={() => setProfileDropdown(false)}
                  className="block px-4 py-2 text-black hover:bg-LavenderBlue w-full text-left hover:cursor-pointer"
                >
                  Home
                </Link>
                <Link
                  href={routes.ui.adminProfile}
                  onClick={() => setProfileDropdown(false)}
                  className="block px-4 py-2 text-black hover:bg-LavenderBlue w-full text-left hover:cursor-pointer"
                >
                  Profile
                </Link>
              <button
                onClick={()=>{setProfileDropdown(false);logout(router, setCurrentUser);}}
                className="block px-4 py-2 text-black hover:bg-gray-100 w-full text-left hover:cursor-pointer"
              >
                logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
export default Header;
