import React from "react";
import GarageDetailPage from "@/components/garage-detail-page";
import { routes } from "@/lib/utils/routes";
import { apiRequest } from "@/lib/utils/api-request";
import { cookies } from "next/headers";

export default async function Page({ params } : { params: Promise<{ id: string }>}) {
  const { id } = await params;
  
  const cookieStore = await cookies();
  const userRole = cookieStore.get('role')?.value;
  const isCustomer = userRole === 'customer';

  const data = await apiRequest({
    endpoint: routes.api.auth.garageDetail(Number(id)),
    isProtected: isCustomer,
    method: "GET",
  });

  return <GarageDetailPage data={data} id={id} />;
}
