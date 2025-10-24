import Header from '@/components/common/header';
import Sidebar from '@/components/common/sidebar';
import { DashboardLayoutProps } from '@/lib/types/common';

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <div className="h-screen flex flex-col-reverse md:flex-row bg-OffWhite overflow-hidden">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="flex flex-col flex-grow overflow-auto pb-12">
        <Header />
        {children}
      </main>
      <div className="block md:hidden fixed bottom-0 left-0 right-0 z-50">
        <Sidebar />
      </div>
    </div>
  );
};

export default DashboardLayout;
