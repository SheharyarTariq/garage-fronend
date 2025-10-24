'use client';
import { useEffect, useRef, useState, ReactNode } from "react";
import { switchLanguage } from "@/lib/utils/locale";

interface LanguageDropdownProps {
  buttonClassName?: string;
  children: ReactNode; // button text, icon, or image
  dropdownClassName?: string; // optional extra styling for dropdown
}

const LanguageDropdown: React.FC<LanguageDropdownProps> = ({
  buttonClassName = "",
  children,
  dropdownClassName = ""
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`hover:cursor-pointer ${buttonClassName}`}
      >
        {children}
      </button>

      {isOpen && (
        <div
          className={`absolute mt-2 bg-white -right-6 rounded border border-Border shadow py-2 z-10 min-w-24 ${dropdownClassName}`}
        >
          <button
            onClick={() => switchLanguage("en")}
            className="block px-4 py-2 text-CharcoalBlack hover:bg-LavenderBlue w-full text-left"
          >
            English
          </button>
          <button
            onClick={() => switchLanguage("es")}
            className="block px-4 py-2 text-CharcoalBlack hover:bg-LavenderBlue w-full text-left"
          >
            Español
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;
