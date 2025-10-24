import { routes } from "@/lib/utils/routes";
//TODO use server actions instead so that no need of next apis will be there
export const getTokens = async () => {
  const res = await fetch(routes.api.next.getTokens, {
    method: "GET",
    credentials: "include",
  });

  const data = await res.json();
  return data;
};

export async function removeTokens() {
  await fetch(routes.api.next.logout, {
    method: 'POST',
    credentials: 'include',
  });
}

export async function setTokens(access: string, refresh: string, role: string, remember: boolean = false){
  await fetch(routes.api.next.login, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      access: access,
      refresh: refresh,
      role: role,
      remember: remember,
    }),
  });
}