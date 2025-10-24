import Header from '../../common/admin/header';
import Sidebar from '../../common/admin/sidebar';
import { AdminLayoutProps } from '@/lib/types/admin';

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="h-screen flex flex-col-reverse md:flex-row bg-GhostWhite overflow-hidden">
      <Sidebar />
      <main className="flex flex-col flex-grow overflow-auto md:pb-0 pb-12">
        <Header />
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
