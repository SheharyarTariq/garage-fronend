import apiCall from "@/lib/utils/api-call";
import { routes } from "@/lib/utils/routes";
import axios from "axios";
import toast from "react-hot-toast";

  export const getStats = async () => {
    try {
      const response = await apiCall({
      path: routes.api.auth.stats(),
      method: "GET",
      isProtected: true,
    })
      if (response.status == 200) {
        return response.data;
      } 
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || "Something went wrong"
        toast.error(errorMessage);
      } else {
        toast.error("An unexpected error occurred.");
        console.log("Unexpected error:", error);
      }
    }
  };