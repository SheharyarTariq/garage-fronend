import PostGarage from "@/components/common/post-garage";
import { routes } from '@/lib/utils/routes';
import { apiRequest } from "@/lib/utils/api-request";

type SearchParams = { [key: string]: string | string[] | undefined }

export default async function PostGaragePage(props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams
  const garageId = searchParams.id;
  let data = null;

  if (garageId) {
    data = await apiRequest({
      endpoint: routes.api.auth.singleGarage(Number(garageId)),
      method: "GET",
      isProtected: true
    });
  }

  return <PostGarage garageToEdit={data} isAdmin={true}/>;
}
