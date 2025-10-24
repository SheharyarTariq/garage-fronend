
import Dashboard from "@/components/admin/dashboard";
import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";

type SearchParams = { [key: string]: string | undefined }

export default async function DashboardPage(props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams
  const country = searchParams.country || '';
  
  const garages = await apiRequest({
    endpoint: routes.api.auth.garageListCountryBased(country),
    method: "GET",
    isProtected: true
  });
  const stats = await apiRequest({
    endpoint: routes.api.auth.stats(country),
    method: "GET",
    isProtected: true
  });
  return <Dashboard garage={garages} stats={stats}/>
}
