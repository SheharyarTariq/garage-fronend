import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";
import VehicleList from "@/components/admin/vehicle-list";

type SearchParams = { [key: string]: string | undefined }

export default async function Page(props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams
  const country = searchParams.country || '';

  const vehicleData = await apiRequest({
    endpoint: routes.api.auth.vehicleCountryBased(country),
    method: "GET",
    isProtected: true
  });

  const stats = await apiRequest({
    endpoint: routes.api.auth.stats(country),
    method: "GET",
    isProtected: true
  });

  return <VehicleList vehicleData={vehicleData} stats={stats}/>;
}
