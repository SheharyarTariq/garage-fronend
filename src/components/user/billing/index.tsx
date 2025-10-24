'use client';
import Table from "@/components/common/admin/table";
import Image from "next/image";
import DeleteModal from "@/components/common/delete-modal";
import Button from "@/components/common/user/button";
import { TableColumn, User } from "@/lib/types/admin";
import { useEffect, useState } from "react";
import { Workshop } from "@/lib/types/common";
import { routes } from "@/lib/utils/routes";
import Link from "next/link";
import apiCall from "@/lib/utils/api-call";
import { toast } from "react-hot-toast";
import { useTranslations } from "next-intl";

interface VehicleDetailPageProps {
  bill: VehicleBillDetail[];
  id: string;
  isGarage?: boolean;
}

type VehicleBillDetail = {
  vehicle: number
  amount: string
  date_incurred: string
  id: number
  user: User
  expense_type: string
  description: string
  currency: string
  invoice_number: string
  receipts_details: {id:number; receipt: string}[]
  created_at: string
  workshop_detail: Workshop
} & Record<string, unknown>;

const Billing: React.FC<VehicleDetailPageProps> = ({isGarage=false, bill, id}) => {
  const itemsPerPage = 10;
  const t = useTranslations('UserBilling');
  const [currentPage, setCurrentPage] = useState(1);
  const [expense, setExpense] = useState(() =>
  bill.map((b) => ({
    ...b.workshop_detail,
    ...b,
  })));
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [sortedBy, setSortedBy] = useState<'amount' | 'name' | 'expense_type' | 'email' | 'date_incurred' | 'invoice_number' | null>(null);
  const [billToDelete, setBillToDelete] = useState<VehicleBillDetail | null>(null);
  const sortByField = (field: 'expense_type' | 'email' | 'amount' | 'name' | 'date_incurred' | 'invoice_number') => {
  const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';

  const sorted = [...expense].sort((a, b) => {
    const valA = a[field];
    const valB = b[field];

    if (typeof valA === 'number' && typeof valB === 'number') {
      return newOrder === 'asc' ? valA - valB : valB - valA;
    }

    const strA = valA?.toString().toLowerCase() || '';
    const strB = valB?.toString().toLowerCase() || '';
    return newOrder === 'asc' ? strA.localeCompare(strB) : strB.localeCompare(strA);
  });

  setExpense(sorted);
  setSortOrder(newOrder);
  setSortedBy(field);
};

  const onPageChange = (page: number) => {
    const totalPages = Math.ceil(expense.length / itemsPerPage);
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };
  const userColumns: TableColumn<VehicleBillDetail>[] = [
    { header:  t('receipt'), 
      accessor: (expense) => {
        const receiptUrl = expense.receipts_details?.[0];
        const isPdf = receiptUrl?.receipt?.toLowerCase().endsWith(".pdf");

      return (
        <div className="flex justify-center items-center gap-2">
          <Image
            src={
              receiptUrl
                ? isPdf
                  ? "/assets/user/pdfLogo.jpg"
                  : receiptUrl.receipt
                : "/assets/common/placeholder.svg"
            }
            alt={`Receipt id # ${expense.id}`}
            width={40}
            height={40}
            className="w-7 h-7 rounded"
          />
        </div>)},
    },
    {
      header: (
        <div className="flex justify-center items-center gap-1 cursor-pointer" onClick={() => sortByField('expense_type')}>
          <span>{t('expense')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'expense_type' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ),
      accessor: "expense_type",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-1 cursor-pointer"
          onClick={() => sortByField('email')}
        >
          <span>{t('email')}</span>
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
    {
      header: (
        <div
          className="flex justify-center items-center gap-1 cursor-pointer"
          onClick={() => sortByField('name')}
        >
          <span>{t('name')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'name' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ),
      accessor: "name",
    },
    {
      header: (
        <div
          className="flex justify-center items-center gap-1 cursor-pointer"
          onClick={() => sortByField('amount')}
        >
          <span>{t('amount')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'amount' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ),
      accessor: "amount",
    },  
    {
      header: (
        <div
          className="flex justify-center items-center gap-1 cursor-pointer"
          onClick={() => sortByField('date_incurred')}
        >
          <span>{t('date')}</span>
          <Image
            src="/assets/admin/dashboard/sortIcon.svg"
            alt={t('sort')}
            width={12}
            height={12}
            className={sortedBy === 'date_incurred' && sortOrder === 'desc' ? "rotate-180" : ""}
          />
        </div>
      ),
      accessor: "date_incurred",
    },

    { header:  (
      <div className="flex justify-center items-center gap-1 cursor-pointer" onClick={() => sortByField('invoice_number')}>
        <span>{t('invoice')}</span>
        <Image
          src="/assets/admin/dashboard/sortIcon.svg" 
          alt={t('sort')}
          width={12}
          height={12}
        className={sortedBy === 'invoice_number' && sortOrder === 'desc' ? "rotate-180" : ""}
        />
      </div>), 
      accessor: "invoice_number"
    },
    {
      header: t('action'), accessor: (bill: VehicleBillDetail) => (
        <div className="flex justify-center items-center gap-2">
          <Link href={isGarage ? routes.ui.garageManageSingleBill(Number(bill.id)) : routes.ui.userManageSingleBill(Number(bill.id))} className="hover:cursor-pointer">
            <Image src="/assets/admin/dashboard/edit.svg" alt={t('edit')} width={16} height={16} />
          </Link>
          <button aria-label='Delete' className="p-1 hover:bg-gray-100 rounded transition-colors hover:cursor-pointer" onClick={()=>setBillToDelete(bill)}>
            <Image src="/assets/admin/dashboard/trash.svg" alt={t('delete')} width={16} height={16}/>
          </button>
        </div>
      ),
    },
  ];

  const fetchBillingDetail = async () => {
    try {
      const response = await apiCall({
        path: id ? routes.api.auth.vehicleExpense(Number(id)) : routes.api.auth.userExpense,
        method: "GET",
        isProtected: true,
      })
      
      if (response.status == 200) {
        setExpense(() =>
          response.data.map((b: VehicleBillDetail) => ({
            ...b.workshop_detail, // Fix this issue by setting the expense separately
            ...b,
          })))
      }
    } catch (error: unknown) {
        console.error("error",error);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await apiCall({
        path: routes.api.auth.deleteVehicleExpense(Number(billToDelete?.id)),
        method: "DELETE",
        isProtected: true,
      });

      if (response.status == 204) {
        fetchBillingDetail();
        toast.success(t('deletedSuccess'));
      }
    } catch (error: unknown) {
      console.error("error", error);
    } 
  };
  
  useEffect(() => {
    setExpense(() =>
      bill.map((b) => ({
        ...b.workshop_detail,
        ...b,
      })))

  }, [bill])

  return (
    <div className="p-6">
      <div className="flex justify-between items-center py-6">
        <h2 className="lg:text-[32px] md:text-3xl text-xl font-semibold">{id ? t('titleVehicle') : t('titleAll')}</h2>
        <Link href={isGarage ? routes.ui.garageManageBill : routes.ui.userManageBill}>
          <Button className="flex text-white sm:px-4 px-2 sm:py-3 py-2">
            <Image src="/assets/user/activePlus.svg" alt="" width={20} height={20}/> {t('addBill')}
          </Button>
        </Link>
      </div>
      <Table<VehicleBillDetail>
        title = {t('tableTitle')}
        data = {expense}
        columns = {userColumns}
        itemsPerPage = {itemsPerPage}
        currentPage = {currentPage}
        onPageChange = {onPageChange}
        loading = {false}
      />
      {billToDelete && (
        <DeleteModal
          onClose={() => setBillToDelete(null)}
          onConfirm={() => {handleDelete();setBillToDelete(null);}}
        />)
      }      
    </div>
  );
};

export default Billing;
