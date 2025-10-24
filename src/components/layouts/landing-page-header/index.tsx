'use client';
import React, {useEffect, useRef, useState} from "react";
import LoginModal from "@/components/authentication/login";
import Link from "next/link";
import Image from "next/image";
import SignupModal from "@/components/authentication/signup";
import HeaderMenu from "../../common/menu";
// import { switchLanguage } from "@/lib/utils/locale";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/services/logout";
import { routes } from "@/lib/utils/routes";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { Menu } from 'lucide-react';
import { getGreeting } from "@/lib/services/greeting";
import Modal from "@/components/common/Modal";
import ForgetPass from "@/components/authentication/forget-password";
import LanguageDropdown from "@/components/common/language-dropdown";

const Header:React.FC = () => {
  const [profileDropdown, setProfileDropdown] = useState<boolean>(false)
  const [isLoginPage, setIsLoginPage] = useState(false);
  const [isForgetPassPage, setIsForgetPassPage] = useState(false);
  const [isSignupPage, setIsSignupPage] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [locationModal, setLocationModal] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { currentUser, setCurrentUser } =  useAppContext();
  const greeting = getGreeting();
  const t = useTranslations("Header");
  const c = useTranslations("Common");
  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileDropdown(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAuth = () => {
    setProfileDropdown(false)
    if(currentUser){
      logout(router, setCurrentUser);
    }else {
      setIsLoginPage(true)
    }
  }

  return (
    <header>
      <div className="flex lg:px-24 px-6 lg:py-7 py-3 justify-between items-center z-60">
        <div className="flex gap-x-5 items-center">
          <Link href={routes.ui.root} className="flex items-center">
            <div className="relative h-8 w-10 sm:h-12">
              <Image src="/assets/icon.svg" alt="logo" fill priority/>
            </div>
            <div className="md:text-3xl text-2xl font-QuicksandBold font-semibold text-Primary">
              Mi Taller
              {/* <Image src="/assets/header/MITaller.svg" alt="logo Text" priority fill /> */}
            </div>
          </Link>
          <p className="sm:flex hidden md:text-xl md:font-semibold underline font-QuicksandBold text-Primary text-base font-medium">{t(greeting)}&nbsp;{currentUser?.first_name || currentUser?.username}&nbsp;👋🏼</p>
        </div>
        <div className="flex items-center sm:gap-2.5">
          {!currentUser &&
            <button className="rounded-xl sm:text-base text-[10px] text-Primary font-bold bg-Secondary lg:px-5 py-3 px-3 hover:cursor-pointer" onClick={()=>setIsSignupPage(true)}>
            {t("register")}
          </button>}
          <button className="rounded-xl hidden sm:flex sm:text-base text-[10px] text-Primary font-bold bg-Secondary lg:px-5 py-3 px-3 hover:cursor-pointer" onClick={()=>setLocationModal(true)}>
            {t("location")}
          </button>
          <LanguageDropdown buttonClassName="relative sm:flex hidden md:h-12 h-10 md:w-12 w-10">
            <Image src="/assets/header/language.svg" alt="language icon" fill />
          </LanguageDropdown>

          <div className="relative" ref={profileRef}>
            <button onClick={()=>setProfileDropdown(prevState => !prevState)} className="relative sm:flex hidden md:h-12 h-10 md:w-12 w-10 hover:cursor-pointer">
              <Image src="/assets/header/profile.svg" alt="profile icon" priority fill/>
            </button>
            {profileDropdown && (
              <div className="absolute mt-2 sm:block hidden bg-white rounded border-Border shadow py-2 -right-4 z-10 min-w-24">
                {currentUser &&
                <Link href={currentUser?.role == "admin" ? routes.ui.adminDashboard : currentUser?.role == "workshop_owner" ? routes.ui.garageDashboard : currentUser?.role == "customer" ? routes.ui.userDashboard : routes.ui.root} onClick={() => setProfileDropdown(false)}
                  className="block px-4 py-2 hover:bg-LavenderBlue w-full text-left hover:cursor-pointer"
                >
                  {c('dashboard')}
                </Link>}
                <button
                  onClick={handleAuth}
                  className="block px-4 py-2 hover:bg-gray-100 w-full text-left hover:cursor-pointer"
                >
                  {currentUser ? c('logout') : c('login')}
                </button>
              </div>
            )}
          </div>
          <div ref={menuButtonRef} className="border sm:hidden block ml-2.5 p-1 border-Primary hover:cursor-pointer rounded-lg" onClick={()=>setIsMenuOpen(prev=>!prev)}>
            <Menu className="sm:hidden block text-Primary hover:cursor-pointer thin-icon "/>
          </div>
        </div>
      </div>
      {isSignupPage && <SignupModal onClose={() => {setIsLoginPage(false);setIsSignupPage(false);setIsMenuOpen(false)}} onLogin={() => { setIsSignupPage(false); setIsLoginPage(true); setIsMenuOpen(false) }}/>}
      {isLoginPage && <LoginModal onClose={() => {setIsLoginPage(false);setIsSignupPage(false);setIsForgetPassPage(false)}} onSignup={() => { setIsSignupPage(true); setIsLoginPage(false); setIsMenuOpen(false) }}
        onForgetPass={() => { setIsSignupPage(false); setIsForgetPassPage(true); setIsLoginPage(false); setIsMenuOpen(false) }}/>}
      {isForgetPassPage && <ForgetPass onClose={() => {setIsLoginPage(false);setIsSignupPage(false);setIsForgetPassPage(false)}} onSignup={() => { setIsSignupPage(true); setIsLoginPage(false); setIsForgetPassPage(false); setIsMenuOpen(false) }}/>}
      <div className="relative z-40">
        {isMenuOpen && <HeaderMenu buttonRef={menuButtonRef} onClose={() => setIsMenuOpen(false)} onLogin={() => {setIsSignupPage(false); setIsLoginPage(true); setIsForgetPassPage(false); setIsMenuOpen(false)}} />}
      </div>
      {locationModal && <Modal closeIcon={true} onConfirm={()=>{setLocationModal(false)}} />}  
    </header>
  );
}

export default Header;
