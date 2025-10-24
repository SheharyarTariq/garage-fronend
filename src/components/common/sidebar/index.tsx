'use client'
import Link from "next/link";
import Image from "next/image";
import { routes } from "@/lib/utils/routes";
import { usePathname, useRouter } from "next/navigation";
import { useGarageRoutes, useUserRoutes } from "@/lib/constants/user";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { logout } from "@/lib/services/logout";
import { LogOut } from 'lucide-react';
import { useTranslations } from "next-intl";

const Sidebar: React.FC = () => {
  const c = useTranslations('Common');

  const pathName = usePathname();
  const garageRoutes = useGarageRoutes();
  const userRoutes = useUserRoutes(); 
  const isGarageOwnerRoute = pathName.startsWith('/garage') || pathName.startsWith('/admin');
  const routesToRender = isGarageOwnerRoute ? garageRoutes : userRoutes;
  const router = useRouter();
  const { setCurrentUser } = useAppContext();

  const handleLogout = async () => {
    await logout(router, setCurrentUser);
  };
  
  return (
    <aside aria-label="Sidebar" className="flex flex-col justify-between w-full md:h-screen md:min-w-60 md:max-w-60 md:border-r border-GhostWhite bg-white text-black md:overflow-hidden">
      <div className="flex md:block w-full md:w-auto">
        {/* <Link href={routes.ui.root} className="hidden md:flex justify-center items-center p-4 border-b border-GhostWhite">
          <Image alt="MiTaller logo" src="/assets/user/sidebar/logo.svg" width={180} height={50} />
        </Link> */}
        <Link href={routes.ui.root} className="hidden md:flex justify-center items-center p-4 border-b border-GhostWhite">
          <div className="relative h-8 w-10 sm:h-12">
            <Image src="/assets/icon.svg" alt="logo" fill/>
          </div>
            <div className="md:text-3xl text-2xl font-QuicksandBold font-normal text-Primary">
              Mi Taller
            </div>
        </Link>
        <nav className="flex flex-row justify-between md:flex-col flex-1 gap-2 overflow-x-auto md:overflow-visible px-2 py-2">
          {routesToRender.map((data, index) => {
            const isActive = data.href === pathName
            return (
              <div key={index}>
                <Link href={data.href} className={`flex items-center gap-2 px-2 py-2 md:px-5 md:py-4 rounded-lg ${isActive ? "bg-Primary/10" : "text-black hover:bg-black/10"}`}>
                  <Image src={isActive ? data.activeSrc : data.src} alt={`${data.title} icon`} width={20} height={20} />
                  <span className={`${isActive ? "text-Primary font-bold" : "font-semibold"} text-sm font-QuicksandBold whitespace-nowrap md:whitespace-normal hidden md:inline-block`}>{data.title}</span>
                </Link>
              </div>
            )
          })}
          <div className="flex md:hidden justify-center items-center p-2 border-b border-GhostWhite">
            <button onClick={handleLogout} className="flex gap-2">
              <LogOut className="w-5 h-5"/>
              <span className="md:flex hidden font-medium font-QuicksandBold text-sm ">{c("logout")}</span>
            </button>
          </div>
        </nav>
      </div>
      <div className="hidden md:block p-6">
        <button onClick={handleLogout} className="w-full flex justify-center items-center gap-2 h-[3.375rem] hover:cursor-pointer border border-Primary rounded-[0.625rem]">
          <LogOut className="w-5 h-5 text-Primary"/>
          <span className="text-Primary font-medium font-QuicksandBold text-sm ">{c("logout")}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
