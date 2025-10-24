import { routes } from "@/lib/utils/routes";
import { useTranslations } from "next-intl";

export const useGarageRoutes = () => {
  const t = useTranslations("Sidebar");
  return [
    { href: routes.ui.garageDashboard, src: '/assets/user/sidebar/dashboard.svg', activeSrc: '/assets/user/sidebar/activeDashboard.svg', title: t('dashboard') },
    { href: routes.ui.garageForm, src: '/assets/common/garage.svg', activeSrc: '/assets/common/activeGarage.svg', title: t('addGarage') },
    { href: routes.ui.garageVehicleList, src: '/assets/common/vehicle.svg', activeSrc: '/assets/common/activeVehicle.svg', title: t('vehicleList') },
    { href: routes.ui.garageVehicle, src: '/assets/common/steering.png', activeSrc: '/assets/common/activeSteering.png', title: 'Add Vehicle' },
    { href: routes.ui.garageBilling, src: '/assets/user/billingBlack.svg', activeSrc: '/assets/user/billingBlue.svg', title: t('billingDetail') },
    { href: routes.ui.garageManageBill, src: '/assets/user/sidebar/manageExpense.svg', activeSrc: '/assets/user/sidebar/activeManageExpense.svg', title: t('manageBill') },
    { href: routes.ui.garageProfile, src: '/assets/common/profile.svg', activeSrc: '/assets/common/profileBlue.svg', title: t('profile') },
  ];
};

export const useUserRoutes = () => {
  const t = useTranslations("Sidebar");
  return [
    { href: routes.ui.userDashboard, src: '/assets/user/sidebar/dashboard.svg', activeSrc: '/assets/user/sidebar/activeDashboard.svg', title: t('dashboard') },
    { href: routes.ui.userVehicle, src: '/assets/common/vehicle.svg', activeSrc: '/assets//common/activeVehicle.svg', title: t('addVehicle') },
    { href: routes.ui.favouriteGarages, src: '/assets/user/favourite.svg', activeSrc: '/assets/user/favouriteBlue.svg', title: t('favourite') },
    { href: routes.ui.userBilling, src: '/assets/user/billingBlack.svg', activeSrc: '/assets/user/billingBlue.svg', title: t('billingDetail') },
    { href: routes.ui.userManageBill, src: '/assets/user/sidebar/manageExpense.svg', activeSrc: '/assets/user/sidebar/activeManageExpense.svg', title: t('manageBill') },
    { href: routes.ui.userProfile, src: '/assets/common/profile.svg', activeSrc: '/assets/common/profileBlue.svg', title: t('profile') },
  ];
};






// export const garageRoutes = [
//   { href: routes.ui.garageDashboard, src: '/assets/user/sidebar/dashboard.svg', activeSrc: '/assets/user/sidebar/activeDashboard.svg', title: 'Dashboard' },
//   { href: routes.ui.garageForm, src: '/assets/common/garage.svg', activeSrc: '/assets/common/activeGarage.svg', title: 'Add Garage' },
//   // { href: routes.ui.garageVehicle, src: '/assets/common/vehicle.svg', activeSrc: '/assets//common/activeVehicle.svg', title: 'Add Vehicle' },
//   { href: routes.ui.garageProfile, src: '/assets/common/profile.svg', activeSrc: '/assets/common/profileBlue.svg', title: 'Profile' },
// ];

// export const userRoutes = [
//   { href: routes.ui.userDashboard, src: '/assets/user/sidebar/dashboard.svg', activeSrc: '/assets/user/sidebar/activeDashboard.svg', title: 'Dashboard' },
//   { href: routes.ui.userVehicle, src: '/assets/common/vehicle.svg', activeSrc: '/assets//common/activeVehicle.svg', title: 'Add Vehicle' },
//   { href: routes.ui.favouriteGarages, src: '/assets/user/favourite.svg', activeSrc: '/assets/user/favouriteBlue.svg', title: 'Favourite' },
//   { href: routes.ui.userBilling, src: '/assets/user/billingBlack.svg', activeSrc: '/assets/user/billingBlue.svg', title: 'Billing Detail' },
//   { href: routes.ui.userManageBill, src: '/assets/user/sidebar/manageExpense.svg', activeSrc: '/assets/user/sidebar/activeManageExpense.svg', title: 'Manage Bill' },
//   { href: routes.ui.userProfile, src: '/assets/common/profile.svg', activeSrc: '/assets/common/profileBlue.svg', title: 'Profile' },
// ];
