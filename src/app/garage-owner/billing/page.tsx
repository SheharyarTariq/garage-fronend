import React from 'react'
import { apiRequest } from '@/lib/utils/api-request';
import { routes } from '@/lib/utils/routes';
import Billing from '@/components/user/billing';

export default async function Page({ searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const param = await searchParams;
  const id = param.id; 
  let response;
  if (id) {
    response = await apiRequest({
      endpoint: routes.api.auth.vehicleExpense(Number(id)),
      isProtected: true,
      method: 'GET',
    });
  } 
  else {
    response = await apiRequest({
      endpoint: routes.api.auth.userExpense, 
      isProtected: true,
      method: 'GET',
    });
  }
  
  return <Billing isGarage={true} bill={response} id={id}/>
}
