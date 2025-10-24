'use client'
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { adminRoutes } from "@/lib/constants/admin";
import Image from "next/image";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { logout } from "@/lib/services/logout";
import { routes } from "@/lib/utils/routes";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";

const Sidebar: React.FC = () => {
  const pathName = usePathname();
  const router = useRouter();
  const { setCurrentUser } = useAppContext();
  const t = useTranslations('AdminSidebar');

  const handleLogout = async () => {
    await logout(router, setCurrentUser);
  };

  return (
    <aside aria-label="Sidebar" className="flex flex-col md:relative fixed justify-between w-full md:h-screen md:max-w-60 md:min-w-60 bg-Primary bottom-0 z-10 md:overflow-hidden">
      <div className="flex md:block w-full md:w-auto">
        <Link href={routes.ui.root} className="hidden md:flex justify-center items-center py-4">
          <div className="relative h-8 w-10 sm:h-12">
            <Image src="/assets/iconWhite.svg" alt="logo" fill/>
          </div>
          <div className="md:text-3xl text-2xl font-QuicksandBold font-normal text-white">
            Mi Taller
          </div>
        </Link>
        <nav className="flex flex-row justify-between md:flex-col flex-1 gap-2 overflow-x-auto md:overflow-visible px-2 py-2">
          {adminRoutes.map((data, index) => {
            const isActive = data.href === pathName || (data.href === "/admin/dashboard" && pathName === "/admin/dashboard/garage-update") || (data.href === "/admin/garage-owner-users" && pathName === "/admin/garage-owner-users/profile-update") || (data.href === "/admin/vehicle-owner-users" && pathName === "/admin/vehicle-owner-users/profile-update") || (data.href === "/admin/vehicle-list" && pathName === "/admin/vehicle-list/vehicle-update")
            return (
              <div key={index}>
                <Link href={data.href} className={`flex items-center gap-2 md:px-2 p-2  md:py-3 rounded-lg ${isActive ? "bg-white" : "text-white"}`}>
                  <Image src={isActive ? data.activeSrc : data.src} alt={`${data.title} icon`} width={20} height={20} />
                  <span className={`${isActive ? "text-Primary font-bold" : "font-semibold"} text-sm font-QuicksandBold whitespace-nowrap md:whitespace-normal hidden md:inline-block`}>{t(data.translationKey)}</span>
                </Link>
              </div>
            )
          })}
          <div className="flex md:hidden justify-center items-center ">
            <button onClick={handleLogout} className="flex md:gap-2 text-white md:pr-4">
              <LogOut className="w-5 h-5"/>
              <span className="md:flex font-QuicksandBold hidden font-medium text-sm ">{t('logout')}</span>
            </button>
          </div>
        </nav>
      </div>
      <div className="hidden md:block p-6">
        <button onClick={handleLogout} className="w-full flex justify-center items-center gap-2 h-[3.375rem] hover:cursor-pointer border border-white rounded-[0.625rem]">
          <Image src="/assets/admin/sidebar/logout.svg" alt="" width={20} height={20} />
          <span className="text-white font-QuicksandBold font-medium text-sm ">{t('logout')}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
