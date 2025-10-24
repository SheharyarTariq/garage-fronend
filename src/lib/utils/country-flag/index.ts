export  const getCountryFlagIcon = (country: string) => {
  const flagPathMap: Record<string, string> = {
    UK: "/assets/admin/dashboard/uk.svg",
    Pakistan: "/assets/admin/dashboard/pak.svg",
    US: "/assets/admin/dashboard/usa.svg",
    BE: "/assets/admin/dashboard/belgium.svg",
    ES: "/assets/admin/dashboard/spain.svg",
    MX: "/assets/admin/dashboard/mexico.png",
    CO: "/assets/admin/dashboard/colombia.png",
  };

  return flagPathMap[country] || "/assets/admin/dashboard/spain.svg";
};