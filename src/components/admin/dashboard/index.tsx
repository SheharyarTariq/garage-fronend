'use client';
import Table from "@/components/common/admin/table";
import Image from "next/image";
import toast from "react-hot-toast";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { TableColumn } from "@/lib/types/admin";
import { Workshop } from "@/lib/types/common";
import { routes } from "@/lib/utils/routes";
import { filterBySearchTerm } from "@/lib/utils/filter-by-search";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { getCountryFlagIcon } from "@/lib/utils/country-flag";
import { DashboardProps } from "../types";
import StatsCard from "@/components/common/stats-card";
import { useTranslations } from 'next-intl';
import { getServiceTranslationKey } from '@/lib/utils/service-translations';

const STATUS_OPTIONS = ["Approved", "Pending", "Rejected"] as const;

const Dashboard: React.FC<DashboardProps> = ({garage, stats}) => {
  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [garages, setGarages] = useState<Workshop[]>(garage);
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [sortedBy, setSortedBy] = useState<'status'| 'services' | 'type' | 'name' | 'owner' | 'created' | 'country' | 'signup_ip' >('name');
  const { searchRecord } = useAppContext();
  const tServices = useTranslations('Services');
  const t = useTranslations('AdminDashboard');
  const filteredGarages = useMemo(() => filterBySearchTerm(garages, searchRecord), [garages, searchRecord]);
  const cardsData = getDashboardCardsInitialData(stats.total_users,stats.total_garages, stats.active_users, t);
  
  useEffect(()=>{
    setGarages(garage);
  },[garage])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const dropdowns = document.querySelectorAll(".dropdown-menu");
      const clickedInside = Array.from(dropdowns).some(dropdown => dropdown.contains(event.target as Node));
      if (!clickedInside) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // TODO -- use switch case
  const getSortableValue = (garage: Workshop, field: typeof sortedBy): string | number => {
    if (field === 'owner') {
      return garage.owner?.username || `${garage.owner?.first_name} ${garage.owner?.last_name}`.trim() || '';
    }
    if (field === 'services') {
      return garage?.services?.map(s => s.name.trim()).join(', ').toLowerCase() || '';
    }
    if (field === 'created') {
      return new Date(garage.created_at).getTime();
    }
      if (field === 'country') {
      return garage.owner?.country?.toLowerCase() || '';
    }

    if (field === 'signup_ip') {
      return garage.owner?.signup_ip?.toLowerCase() || '';
    }

    return garage[field]?.toString().toLowerCase() || '';
  };

  const sortByField = (field: typeof sortedBy) => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';

    const sorted = [...garages].sort((a, b) => {
      const valA = getSortableValue(a, field);
      const valB = getSortableValue(b, field);

      if (typeof valA === 'number' && typeof valB === 'number') {
        return newOrder === 'asc' ? valA - valB : valB - valA;
      }

      return newOrder === 'asc'? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
    });

    setGarages(sorted);
    setSortOrder(newOrder);
    setSortedBy(field);
  };

  const onPageChange = (page: number) => {
    const totalPages = Math.ceil(garages.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleStatusChange = async (garage: Workshop, newStatus: string) => {
    try {
      const response = await apiCall({
      path: routes.api.auth.garageStatusUpdate(garage.id),
      method: "PUT",
      isProtected: true,
      data: {status: newStatus}
    })
      if (response.status == 200) {
        setGarages(prev => prev.map(g => g.id === garage.id ? { ...g, status: newStatus.toLowerCase() } : g));
        toast.success(t('statusUpdated'));
        setOpenDropdownId(null);
      } 
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || t('somethingWrong')
        toast.error(errorMessage);
      } else {
        toast.error(t('unexpectedError'));
        console.log("Unexpected error:", error);
      }
    }
  };

  const toggleDropdown = (id: number) => {
    setOpenDropdownId(prev => (prev === id ? null : id));
  };

  const garageDisplayData = filteredGarages.map((item) => ({
    id: item.id,
    name: item.name,
    owner: item.owner?.username || `${item?.owner?.first_name} ${item?.owner?.last_name}`.trim() || 'N/A',
    signup_ip: item.owner?.signup_ip || 'N/A',
    type: item?.type?.replaceAll('_', ' ').toLowerCase().replace(/(^|\\s)\\S/g, l => l.toUpperCase()),
    services: item?.services?.map(service => tServices(getServiceTranslationKey(service.name.trim()))).join(', ') || 'N/A',
    country: item.owner.country,
    status: capitalizeFirstLetter(item.status),
    created: item.created_at.split('T')[0],
    fullWorkshop: item,
  }));

  const garageColumns: TableColumn<typeof garageDisplayData[0]>[] = [
    { header:  (
      <div className="flex justify-center font-QuicksandBold items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('name')}>
        <span>{t('garage')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg"
          alt={t('sort')}
          width={12}
          height={12}
          className={sortedBy === 'name' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), accessor: "name" },
    { header:  (
      <div className="flex justify-center font-QuicksandBold items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('owner')}>
        <span>{t('owner')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg"
          alt={t('sort')}
          width={12}
          height={12}
          className={sortedBy === 'owner' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), accessor: "owner" },
    // { header:  (
    //   <div className="flex justify-center items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('type')}>
    //     <span>{t('type')}</span>
    //     <Image
    //       src="/assets/admin/dashboard/sortIcon.svg"
    //       alt={t('sort')}
    //       width={12}
    //       height={12}
    //       className={sortedBy === 'type' && sortOrder === 'desc' ? "rotate-180" : ""}
    //     />
    //   </div>), accessor: "type" },
    { header: (
      <div className="flex justify-center font-QuicksandBold items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('services')}>
        <span>{t('services')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg"
          alt={t('sort')}
          width={12}
          height={12}
          className={sortedBy === 'services' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), accessor: "services" },
    { header: (
      <div className="flex justify-center font-QuicksandBold items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('created')}>
        <span>{t('created')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg"
          alt={t('sort')}
          width={12}
          height={12}
          className={sortedBy === 'created' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), accessor: "created" },
    { header:  (
      <div className="flex justify-center font-QuicksandBold items-center gap-1" onClick={() => sortByField('country')}>
        <span>{t('country')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg" 
          alt={t('sort')}
          width={12}
          height={12}
        className={sortedBy === 'country' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), 
      accessor: (user) => (
      <div className="flex justify-center items-center gap-2">
        <Image
          src={getCountryFlagIcon(user.country)}
          alt={user.country}
          width={20}
          height={14}
          className="object-contain"
        />
      </div>),
    },
    { header:  (
      <div className="flex justify-center font-QuicksandBold items-center gap-1" onClick={() => sortByField('signup_ip')}>
        <span>{t('ipAddress')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg" 
          alt={t('sort')}
          width={12}
          height={12}
        className={sortedBy === 'signup_ip' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), 
      accessor: "signup_ip"
    },
    {
      header: (
      <div className="flex justify-center font-QuicksandBold items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('status')}>
        <span>{t('status')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg"
          alt={t('sort')}
          width={12}
          height={12}
          className={sortedBy === 'status' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>)
    , accessor: garage => (
        <div className="flex dropdown-menu justify-center items-center" onClick={() => toggleDropdown(garage.id)}>
          <span className={`flex justify-center items-center w-20 h-6 border hover:cursor-pointer rounded cursor-default select-none text-xs font-medium ${getStatusClass(garage.status)}`}>{garage.status}</span>
          {openDropdownId === garage.id && (
            <DropdownMenu garage={garage.fullWorkshop} onStatusChange={handleStatusChange} />
          )}
        </div>
      )
    },
    {
      header: t('action'), accessor: garage => (
        <div className="flex justify-center font-QuicksandBold items-center gap-2">
          <Link href={routes.ui.updateAdminGarageForm(garage.id)} aria-label={`${t('edit')} ${garage.name}`} className="p-1 hover:bg-gray-100 hover:cursor-pointer rounded transition-colors">
            <Image src="/assets/admin/dashboard/edit.svg" alt={t('edit')} width={16} height={16} />
          </Link>
          {/* <button aria-label={`Delete ${garage.name}`} className="p-1 hover:bg-gray-100 rounded transition-colors">
            <Image src="/assets/admin/dashboard/trash.svg" alt="Delete" width={16} height={16} />
          </button> */}
        </div>
      )
    }
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-3 sm:gap-6 gap-2 mb-6">
        {cardsData.map((card) => (
          <div
            key={card.id}>
            <StatsCard card={card}/>
          </div>
        ))}
      </div>
      <Table<typeof garageDisplayData[0]>
        title={t('tableTitle')}
        data={garageDisplayData}
        columns={garageColumns}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={onPageChange}
        loading={false}
      />
    </div>
  );
};

const DropdownMenu: React.FC<{ garage: Workshop; onStatusChange: (garage: Workshop, status: string) => void }> = ({ garage, onStatusChange }) => (
  <div className="dropdown-menu absolute right-20 top-7 bg-white border border-gray-200 rounded shadow z-20">
    {STATUS_OPTIONS.map(status => (
      <button
        key={status}
        onClick={() => onStatusChange(garage, status.toUpperCase())}
        className="block w-full px-4 py-2 text-sm hover:bg-gray-100 text-left"
        aria-label={`Set status to ${status}`}
      >
        Set as {capitalizeFirstLetter(status)}
      </button>
    ))}
  </div>
);


const capitalizeFirstLetter = (string: string) => string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();

const getStatusClass = (status: string) => {
  switch (status.toLowerCase()) {
    case 'approved':
      return 'border-Primary text-Primary';
    case 'pending':
      return 'border-LimeGreen text-LimeGreen';
    case 'rejected':
      return 'border-FieryRose text-FieryRose';
    default:
      return '';
  }
};

export default Dashboard;

type TranslationFn = (key: string) => string;

export function getDashboardCardsInitialData( totalRegisteredUsers:number, totalGarages:number, totalActiveUsers:number, t?: TranslationFn) {

  return [
    {
      id: 'totalUsers',
      title: t ? t('cards.totalUsers') : 'Total Users',
      value: totalRegisteredUsers,
      icon: 'user.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        // value: totalRegisteredUsers,
        prefixIcon: '',
        text: '',
        textColor: 'text-Primary',
      },
    },
    {
      id: 'totalGarages',
      title: t ? t('cards.totalGarages') : "Total Garages",
      value: totalGarages,
      icon: 'car.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        // value: totalGarages,
        // prefixIcon: yearly_expense_change > 0 ? 'up-arrow-green.svg':'down-arrow-green.svg',
        text: '',
        textColor: 'text-green-600',
      },
    },
    {
      id: 'activeUsers',
      title: t ? t('cards.activeUsers') : 'Active Users',
      value: totalActiveUsers,
      icon: 'user.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        // value: totalActiveUsers,
        // prefixIcon: monthly_expense_change > 0 ? 'up-arrow-primary.svg' : 'arrow-down.svg',
        text: '',
        textColor: 'text-Primary',
      },
    }
  ];
}
