'use client';
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { logout } from "@/lib/services/logout";
import { useRouter } from "next/navigation";
import { switchLanguage } from "@/lib/utils/locale";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { MenuProps } from "../types";
import { globalMenuItems, roleMenuItems, variants } from "../constants";
import Modal from "../Modal";
import { useTranslations } from "next-intl";

export default function HeaderMenu({ onClose, onLogin, buttonRef }: MenuProps & { buttonRef: React.RefObject<HTMLDivElement | null> }) {
  const router = useRouter();
  const { setCurrentUser } = useAppContext();
  const [locationModal, setLocationModal] = useState(false);
  const { currentUser } = useAppContext();
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const t = useTranslations('Menu');

  const role = currentUser?.role || "";
  const menuItems = [...globalMenuItems, ...(roleMenuItems[role] || [])];


  const handleLogout = async () => {
    await logout(router, setCurrentUser);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        (!buttonRef?.current || !buttonRef.current.contains(target))
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, buttonRef]);

    
  return (
    <>
    <AnimatePresence>
      <motion.div
        ref={menuRef}
        key="dropdown-menu"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={variants}
        className="absolute top-full z-40 left-0 w-full sm:hidden bg-OffWhite shadow-md px-6 pt-4 pb-6"
      >
        <nav className="flex flex-col gap-4">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="text-lg font-medium text-DullBlack hover:text-Primary"
            >
              {t(item.label)}
            </Link>
          ))}
          <button className="text-left text-lg font-medium text-DullBlack hover:text-Primary" onClick={()=>{ setLocationModal(true);}}>
            {t('changeLocation')}
          </button>
          <button
            onClick={() => setShowLanguageMenu((prev) => !prev)}
            className="flex items-center justify-between text-lg font-medium text-DullBlack hover:text-Primary"
          >
            <span>{t('language')}</span>
            {showLanguageMenu ? (
              <ChevronUp className="w-5 h-5 ml-2" />
            ) : (
              <ChevronDown className="w-5 h-5 ml-2" />
            )}
          </button>

          {showLanguageMenu && (
            <motion.div
              key="dropdown-menu"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={variants}
              className="ml-4 flex flex-col gap-2">
              <button
                onClick={() => switchLanguage('en')}
                className="text-left text-base text-DullBlack hover:text-Primary"
              >
                {t('english')}
              </button>
              <button
                onClick={() => switchLanguage('es')}
                className="text-left text-base text-DullBlack hover:text-Primary"
              >
                {t('spanish')}
              </button>
            </motion.div>
          )}
          {currentUser ?
            <button
              onClick={() => {
                handleLogout();
                onClose(); 
              }}
              className="text-left text-lg font-medium text-DullBlack hover:text-Primary"
            >
              {t('logout')}
            </button> :
            <button
              key="signin"
              onClick={() => {
                onLogin(); 
              }}
              className="text-left text-lg font-medium text-DullBlack hover:text-Primary"
            >
              {t('login')}
            </button> 
          }
        </nav>
      </motion.div>
    </AnimatePresence>
    {locationModal && <Modal closeIcon={true} onConfirm={()=>{setLocationModal(false); onClose()}} />}  
    </>
  );
}
