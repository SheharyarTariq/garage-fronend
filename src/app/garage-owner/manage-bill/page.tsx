import ManageBill from '@/components/user/manage-bill'
import { apiRequest } from '@/lib/utils/api-request';
import { routes } from '@/lib/utils/routes';
import React from 'react'

type SearchParams = { [key: string]: string }

export default async function Page (props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams
  const expenseId = searchParams.id;
  let data = null;

  if (expenseId) {
    data = await apiRequest({
      endpoint: routes.api.auth.manageSingleVehicleExpense(Number(expenseId)),
      method: "GET",
      isProtected: true
    });
  }

  return <ManageBill isGarage={true} data={data} expenseId={expenseId}/>
}
