import React from 'react'
import Profile from '@/components/common/profile';
import { routes } from '@/lib/utils/routes';
import { apiRequest } from '@/lib/utils/api-request';

type SearchParams = { [key: string]: string | string[] | undefined }

export default async function GarageUserProfile(props: { searchParams: Promise<SearchParams> }) {
  const searchParams = await props.searchParams
  const userId = searchParams.id;
  let data = null;
  if (userId) {
    data = await apiRequest({
      endpoint: routes.api.auth.adminUpdateUserProfile(Number(userId)),
      method: "GET",
      isProtected: true
    });
  }
  return <Profile user={data} profile="vehicle" id={data.id}/>
}
