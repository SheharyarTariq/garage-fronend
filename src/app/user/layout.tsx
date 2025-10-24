import DashboardLayout from "@/components/layouts/user"

export default function UserPages({
  children
}: {
  children: React.ReactNode
}) {
  return <DashboardLayout>{children}</DashboardLayout>
}
