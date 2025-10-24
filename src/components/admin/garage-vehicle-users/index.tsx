'use client';
import Table from "@/components/common/admin/table";
import Image from "next/image";
import toast from "react-hot-toast";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import Link from "next/link";
import DeleteModal from "@/components/common/delete-modal";
import StatsCard from "@/components/common/stats-card";
import { routes } from "@/lib/utils/routes";
import { User, TableColumn } from "@/lib/types/admin";
import { getCountryFlagIcon } from "@/lib/utils/country-flag";
import { useState, useEffect, useMemo } from "react";
import { UserProps } from "../types";
import { filterBySearchTerm } from "@/lib/utils/filter-by-search";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { getStats } from "@/lib/services/get-stats";
import { useTranslations } from "next-intl";

const STATUS_OPTIONS = ["active", "pending", "inactive", "suspended"] as const;

const Users: React.FC<UserProps> = ({garageUser = false, user, stats}) => {
  const itemsPerPage = 10;
  const t = useTranslations('AdminUsers');
  const [currentPage, setCurrentPage] = useState(1);
  const [users, setUsers] = useState<User[]>([]);
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [sortedBy, setSortedBy] = useState<'status' | 'country' | 'no_of_vehicles' | 'no_of_workshops' | 'fullName' | 'email' | 'signup_ip' | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const { searchRecord } = useAppContext();
  const filteredUsers = useMemo(() => filterBySearchTerm(users, searchRecord), [users, searchRecord]);
  const [cardsData, setCardsData] = useState(() =>  garageUser ? getGarageCardsInitialData(stats?.total_workshop_owners, stats?.active_workshop_owners, stats?.total_pending_workshops, stats?.total_rejected_workshops, t) : getVehicleCardsInitialData(stats?.total_customers, stats?.active_customers, t));

  const sortByField = (field: 'fullName' | 'email' | 'status' | 'country' | 'no_of_vehicles' | 'no_of_workshops' | 'signup_ip' ) => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';

    const sorted = [...users].sort((a, b) => {
      const valA = a[field];
      const valB = b[field];

      if (typeof valA === 'number' && typeof valB === 'number') {
        return newOrder === 'asc' ? valA - valB : valB - valA;
      }

      const strA = valA?.toString().toLowerCase() || '';
      const strB = valB?.toString().toLowerCase() || '';
      return newOrder === 'asc' ? strA.localeCompare(strB) : strB.localeCompare(strA);
    });

  setUsers(sorted);
  setSortOrder(newOrder);
  setSortedBy(field);
};
  
  useEffect(()=>{
    setCardsData(() =>  garageUser ? getGarageCardsInitialData(stats?.total_workshop_owners, stats?.active_workshop_owners, stats?.total_pending_workshops, stats?.total_rejected_workshops, t) : getVehicleCardsInitialData(stats?.total_customers, stats?.active_customers, t))
  },[stats, t, garageUser])

  useEffect(() => {
    if(garageUser){
      setUsers(user.workshop_owners.map((item:User) => ({
        id: item.id,
        fullName: item.username,
        email: item.email,
        role: capitalizeFirstLetter(item.role),
        vehiclesRegistered: item.id || 0,
        status: capitalizeFirstLetter(item.status),
        country: item.country,
        signup_ip: item.signup_ip,
        no_of_vehicles: item.no_of_vehicles,
        no_of_workshops: item.no_of_workshops
      }))) 
    } 
    else {
      setUsers(user.customers.map((item:User) => ({
        id: item.id,
        fullName: item.username,
        email: item.email,
        role: capitalizeFirstLetter(item.role),
        vehiclesRegistered: item.id || 0,
        status: capitalizeFirstLetter(item.status),
        country: item.country,
        signup_ip: item.signup_ip,
        no_of_vehicles: item.no_of_vehicles,
        no_of_workshops: item.no_of_workshops
      })))
    } 
  }, [user, garageUser]);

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

  const onPageChange = (page: number) => {
    const totalPages = Math.ceil(users.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleStatusChange = async (user: User, newStatus: string) => {
    try {
      const response = await apiCall({
      path: routes.api.auth.userStatusUpdata(user.id),
      method: "PUT",
      isProtected: true,
      data: {status: newStatus}
    })
      const updatedUsers = users.map(u => u.id === user.id ? { ...u, status: capitalizeFirstLetter(newStatus) } : u);
      setUsers(updatedUsers);
      setOpenDropdownId(null);
      const stat = await getStats();
      setCardsData(garageUser ? getGarageCardsInitialData(stat?.total_workshop_owners, stat?.active_workshop_owners, stat?.total_pending_workshops, stat?.total_rejected_workshops, t) : getVehicleCardsInitialData(stat?.total_customers, stat?.active_customers, t))
      toast.success(response.data.detail || t('userUpdated'));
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


  const handleDeleteUser = async (user: User) => {
    try {
      const response = await apiCall({
      path: routes.api.auth.adminUserDelete(user.id),
      method: "DELETE",
      isProtected: true,
    })
      const updatedUsers = users.filter(u => u.id != user.id );
      setUsers(updatedUsers);
      setOpenDropdownId(null);
      const stat = await getStats();
      setCardsData(garageUser ? getGarageCardsInitialData(stat?.total_workshop_owners, stat?.active_workshop_owners, stat?.total_pending_workshops, stat?.total_rejected_workshops, t) : getVehicleCardsInitialData(stat?.total_customers, stat?.active_customers, t))
      toast.success(response.data.detail || t('userUpdated'));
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

  const userColumns: TableColumn<User>[] = [
    {
      header: (
        <div
          className="flex justify-center font-QuicksandBold items-center gap-1 cursor-pointer"
          onClick={() => sortByField('fullName')}
        >
          <span className="truncate">{t('fullName')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'fullName' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ),
      accessor: "fullName",
    },

    {
      header: (
        <div
          className="flex justify-center items-center gap-1 cursor-pointer"
          onClick={() => sortByField('email')}
        >
          <span className="truncate">{t('email')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'email' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ),
      accessor: "email",
    },

    { header: t('role'), accessor: "role" },
    {
      header: (
        <div
          className="flex items-center justify-center gap-1 cursor-pointer"
          onClick={() => sortByField(garageUser ? 'no_of_workshops' : 'no_of_vehicles')}
        >
          <span className="truncate">{garageUser ? t('garages') : t('vehicles')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={
              sortedBy === (garageUser ? 'no_of_workshops' : 'no_of_vehicles') && sortOrder === 'desc'
                ? "rotate-180"
                : ""
            }
          />
        </div>
      ),
      accessor: garageUser ? "no_of_workshops" : "no_of_vehicles",
    },

    { header:  (
      <div className="flex justify-center items-center gap-1" onClick={() => sortByField('country')}>
        <span className="truncate">{t('country')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg" 
          alt={t('sort')}
          width={12}
          height={12}
        className={sortedBy === 'country' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), 
      accessor: (user: User) => (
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
      <div className="flex justify-center items-center gap-1" onClick={() => sortByField('signup_ip')}>
        <span className="truncate">{t('ipAddress')}</span>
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
        <div className="flex justify-center items-center gap-2 hover:cursor-pointer" onClick={() => sortByField('status')}>
          <span className="truncate">{t('status')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'status' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ), accessor: (user: User) => (
        <div className="flex dropdown-menu justify-center items-center" onClick={() => user.id && toggleDropdown(user.id)}>
          <span className={`flex justify-center items-center w-20 h-6 border hover:cursor-pointer rounded cursor-default select-none text-xs font-medium ${getStatusClass(user.status)}`}>{user.status}</span>
          {openDropdownId === user.id && (
            <DropdownMenu user={user} onStatusChange={handleStatusChange} />
          )}
        </div>
      ),
    },
    {
      header: t('action'), accessor: (user: User) => (
        <div className="flex justify-center items-center gap-2">
          <Link href={garageUser ? routes.ui.updateAdminGarageProfile(user.id) : routes.ui.updateAdminVehicleProfile(user.id)} aria-label={`${t('edit')} ${user.name}`} className="p-1 hover:bg-gray-100 hover:cursor-pointer rounded transition-colors">
            <Image src="/assets/admin/dashboard/edit.svg" alt={t('edit')} width={16} height={16} />
          </Link>
          <button aria-label={t('delete')} className="p-1 hover:bg-gray-100 rounded transition-colors" onClick={()=>setUserToDelete(user)}>
            <Image src="/assets/admin/dashboard/trash.svg" alt={t('delete')} width={16} height={16}/>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className={`grid ${garageUser ? "grid-cols-4" : "grid-cols-2"} lg:gap-6 sm:gap-2 gap-1 mb-6`}>
        {cardsData.map((card) => (
          <div
            key={card.id}>
            <StatsCard card={card}/>
          </div>
        ))}
      </div>
      <Table<User>
        title={garageUser ? t('tableTitleGarage') : t('tableTitleVehicle')}
        data={filteredUsers}
        columns={userColumns}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={onPageChange}
        loading={false}
      />
      {userToDelete && (
        <DeleteModal
          onClose={() => setUserToDelete(null)}
          onConfirm={() => {
            handleDeleteUser(userToDelete);
            setUserToDelete(null);
          }}
        />)
      }
    </div>
  );
};

const DropdownMenu: React.FC<{ user: User; onStatusChange: (user: User, status: string) => void }> = ({ user, onStatusChange }) => (
  <div className="dropdown-menu absolute right-20 top-7 bg-white border border-gray-200 rounded shadow z-20">
    {STATUS_OPTIONS.map(status => (
      <button
        key={status}
        onClick={() => onStatusChange(user, status)}
        className="block w-full hover:cursor-pointer px-4 py-2 text-sm hover:bg-gray-100 text-left"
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
    case 'active':
      return 'border-Primary text-Primary';
    case 'pending':
      return 'border-LimeGreen text-LimeGreen';
    case 'inactive':
      return 'border-FieryRose text-FieryRose';
    default:
      return '';
  }
};

export default Users;


type TranslationFn = (key: string) => string;

export function getVehicleCardsInitialData(totalRegisteredUsers:number, totalActiveUsers:number, t?: TranslationFn) {

  return [
    {
      id: 'totalRegisteredUsers',
      title: t ? t('cards.totalUsers') : 'Total Users',
      value: totalRegisteredUsers,
      icon: 'user.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        prefixIcon: '',
        text: '',
        textColor: 'text-Primary',
      },
    },
    {
      id: 'activeUsers',
      title: t ? t('cards.activeUsers') : 'Active Users',
      value: totalActiveUsers,
      icon: 'user.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        text: '',
        textColor: 'text-Primary',
      },
    }
  ];
}

export function getGarageCardsInitialData(totalRegisteredUsers:number, totalActiveUsers:number, totalPendingUsers:number=34, totalRejectedUsers:number=36, t?: TranslationFn) {

  return [
    {
      id: 'totalRegisteredUsers',
      title: t ? t('cards.totalUsers') : 'Total Users',
      value: totalRegisteredUsers,
      icon: 'user.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        prefixIcon: '',
        text: '',
        textColor: 'text-Primary',
      },
    },
    {
      id: 'activeUsers',
      title: t ? t('cards.activeUsers') : 'Active Users',
      value: totalActiveUsers,
      icon: 'user.svg',
      iconBgColor: 'bg-Primary/20',
      subText: {
        text: '',
        textColor: 'text-Primary',
      }
    },
    {
      id: 'totalPending',
      title: t ? t('cards.garagesPending') : 'Garages Pending',
      value: totalPendingUsers,
      icon: 'calendar.svg',
      iconBgColor: 'bg-yellow-400/20',
      subText: {
        text: '',
        textColor: 'text-Primary',
      },
    },
    {
      id: 'totalRejected',
      title: t ? t('cards.garagesRejected') : 'Garages Rejected',
      value: totalRejectedUsers,
      icon: 'denied.svg',
      iconBgColor: 'bg-red-400/20',
      subText: {
        text: '',
        textColor: 'text-Primary',
      }
    },
  ];
}
