import Profile from '@/components/common/profile'
import React from 'react'
import { routes } from '@/lib/utils/routes';
import { apiRequest } from '@/lib/utils/api-request';

export default async function UserProfile() {

  const user = await apiRequest({
    endpoint: routes.api.auth.profile,
    method: "GET",
    isProtected: true
  });
  
  return <Profile user={user}/>
}
