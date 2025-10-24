import { routes } from '@/lib/utils/routes';
import { apiRequest } from "@/lib/utils/api-request";
import VehicleUpdate from "@/components/admin/vehicle-list/vehicle-update";

type SearchParams = { [key: string]: string | string[] | undefined }

export default async function Page(props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams
  const vehicleId = searchParams.id;
  let data = null;

  if (vehicleId) {
    data = await apiRequest({
      endpoint: routes.api.auth.singleVehicle(Number(vehicleId)),
      method: "GET",
      isProtected: true
    });
  }
  return <VehicleUpdate vehicleData={data}/>;
}
