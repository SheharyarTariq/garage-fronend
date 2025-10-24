import toast from "react-hot-toast";
import { routes } from "@/lib/utils/routes";
import { config } from "../../../../config";
import { useRouter } from "next/navigation";
import { UserType } from "@/components/common/types";
import { getTokens, removeTokens } from "@/lib/utils/auth-cookies";

type RouterType = ReturnType<typeof useRouter>;

export async function logout(router: RouterType, setCurrentUser: (value: UserType | null) => void) {
  const { accessToken, refreshToken } = await getTokens();

  try {
    if (refreshToken) {
      const response = await fetch(`${config.apiUrl}${routes.api.auth.logout}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ refresh: refreshToken }),
      });
      const parsedData = await response.json();
      await removeTokens();
      setCurrentUser(null);
      if (response.status == 200) {
        toast.success(parsedData.detail)
      }
      router.push(routes.ui.root);
    }

  } catch (error) {
    console.error("Logout error:", error);
  }
}
