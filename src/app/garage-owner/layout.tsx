import DashboardLayout from "@/components/layouts/user"

export default function GaragePages({
  children
}: {
  children: React.ReactNode
}) {
  return <DashboardLayout>{children}</ DashboardLayout>
}
