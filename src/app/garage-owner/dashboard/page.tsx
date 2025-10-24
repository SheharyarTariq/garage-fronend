import Dashboard from "@/components/garage-owner/dashboard";
import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";

export default async function DashboardPage(){

  const garage = await apiRequest({
      endpoint: routes.api.auth.ownerGaragesList,
      method: "GET",
      isProtected: true
    });
  return <Dashboard garage={garage}/>;
}
