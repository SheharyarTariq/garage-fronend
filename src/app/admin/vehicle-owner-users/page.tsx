import Users from "@/components/admin/garage-vehicle-users";
import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";

type SearchParams = { [key: string]: string | undefined }

export default async function UsersPage(props: { searchParams: Promise<SearchParams> }) {

  const searchParams = await props.searchParams
  const country = searchParams.country || '';
  const user = await apiRequest({
    endpoint: routes.api.auth.adminUsersCountryBased(country),
    method: "GET",
    isProtected: true
  });
  const stats = await apiRequest({
    endpoint: routes.api.auth.stats(country),
    method: "GET",
    isProtected: true
  });

  return <Users user={user} garageUser={false} stats={stats}/>;
}
