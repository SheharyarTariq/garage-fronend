import AdminLayout from "@/components/layouts/admin"

export default function AdminPages({
  children
}: {
  children: React.ReactNode
}) {
  return <AdminLayout>{children}</ AdminLayout>
}
