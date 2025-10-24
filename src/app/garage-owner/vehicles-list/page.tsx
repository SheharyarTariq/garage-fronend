import Dashboard from "@/components/user/dashboard";
import { apiRequest } from "@/lib/utils/api-request";
import { routes } from "@/lib/utils/routes";

export default async function DashboardPage() {
    const vehicleData =await apiRequest({
      endpoint: routes.api.auth.vehicle,
      method: "GET",
      isProtected: true
    });
    
  return <Dashboard isGarage={true} vehicleData={vehicleData.vehicles} monthly_expense={vehicleData.monthly_expense} yearly_expense={vehicleData.yearly_expense} yearly_expense_change={vehicleData.yearly_expense_change} monthly_expense_change={vehicleData.monthly_expense_change}/>;
}

