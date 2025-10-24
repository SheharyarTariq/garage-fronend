import Activate from "@/components/activate";
import { apiRequest } from "@/lib/utils/api-request";
import { routes } from "@/lib/utils/routes";

type Params = Promise<{ id: string, token: string  }>

export default async function Page(props: {
  params: Params
}){
  const params = await props.params;
  const id = params.id;
  const token = params.token;

  await apiRequest({
    endpoint: routes.api.auth.activateUser(id, token),
    method: "GET",
  });

  return <Activate/>;
}

