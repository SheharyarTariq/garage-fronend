import Advertising from "@/components/admin/advertising";
import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";

export default async function AdvertisingPage(){

  const ad = await apiRequest({
    endpoint: routes.api.auth.ad,
    method: "GET",
    isProtected: true
  });

  return <Advertising ad={ad}/>
}

