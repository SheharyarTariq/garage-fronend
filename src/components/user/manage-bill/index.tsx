"use client";
import * as yup from "yup"
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import Button from "@/components/common/user/button";
import Spinner from "@/components/common/user/spinner";
import Input from "@/components/common/Input";
import SelectVehicleWorkshop from "./vehicle-workshop-dropdown";
import { routes } from "@/lib/utils/routes";
import { useRouter } from "next/navigation";
import { validateForm } from "@/lib/services/yup-errors";
import { FilterOptionType, OptionType} from "@/components/common/types";
import { customSignupStyles } from "@/lib/utils/select-style";
import { Workshop } from "@/lib/types/common";
import { Eye } from "lucide-react";
import Image from "next/image";
import DeleteModal from "@/components/common/delete-modal";
import { useTranslations } from "next-intl";

const expenseTypeOptions = [
  { value: 'MAINTENANCE', label: 'Maintenance' },
  { value: 'REPAIR', label: 'Repair' },
  { value: 'INSPECTION', label: 'Inspection' },
  { value: 'CLEANING', label: 'Cleaning' },
  { value: 'FUEL', label: 'Fuel' },
  { value: 'OTHER', label: 'Other' },
];

interface VehicleWorkshopDropdown {
    vehicle: FilterOptionType | null;
    workshop: FilterOptionType | null;
  }
  interface ManageExpenseProps{
    isGarage?: boolean;
    expenseId: string;
    data: ExpenseFormData;
  }
  interface ExpenseFormData {
    id: number;
    vehicle: string;
    expense_type: string;
    workshop: string;
    amount: number;
    invoice_number?: string;
    description?: string;
    currency?: string;
    vehicle_detail:{
      id: number
      license_plate: string
    },
    workshop_detail: Workshop,
    date_incurred: string;
    receipts_details: {id:number; receipt: string}[];
    images?: File[]; 
  }

export const getBillManageSchema = () =>
  yup.object().shape({
    vehicle: yup.string().required("Vehicle is required"),
    expense_type: yup.string().required("Expense type is required"),
    workshop: yup.string().required("Workshop is required"),
    amount: yup.number().typeError('Must be a number')
      .required('Bill amount is required')
      .min(0.01, 'Amount must be greater than 0'),
    invoice_number: yup.string(),
    description: yup.string(),
    currency: yup.string(),
    date_incurred: yup.string().required("Date is required"),
    images: yup
      .mixed()
      // .when([], {
      //   is: () => !isEdit,
      //   then: (schema) =>
      //     schema
      //       .required("At least one image is required")
      //       .test(
      //         "has-images",
      //         "Please upload at least one image",
      //         (value) => Array.isArray(value) && value.length > 0
      //       ),
      //   otherwise: (schema) => schema.notRequired(),
      // }),
  });

const Select = dynamic(() => import("react-select"), {
  ssr: false,
}) as React.ComponentType<
  import("react-select").Props<FilterOptionType, false>
>;

const ManageBill: React.FC<ManageExpenseProps> = ({isGarage=false, data, expenseId}) => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const t = useTranslations('ManageBill');
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [existingImages, setExistingImages] = useState<{id:number; receipt: string}[]>([]);
  const [imageDelete, setImageDelete] = useState<{id:number; receipt: string}| null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [filterData, setFilterData] = useState<{
    vehicle: OptionType | null;
    workshop: OptionType | null;
  }>({
    vehicle: null,
    workshop: null,
  });
  const [formData, setFormData] = useState({
    vehicle: "",
    workshop: "",
    amount: Number(""),
    invoice_number: "",
    description: "",
    currency: "",
    date_incurred: "",
    expense_type: "",
    images: [] as File[],
  });
  useEffect(()=>{
    if(data){
      setFormData({
        vehicle: String(data.vehicle_detail.id),
        workshop: String(data.workshop_detail.id),
        amount: data.amount,
        invoice_number: data?.invoice_number || "",
        description: data?.description || "",
        currency: data?.currency || "",
        date_incurred: data.date_incurred,
        expense_type: data.expense_type,
        images:  data?.images || []
      })
      setFilterData({
        vehicle: {
          label: data.vehicle_detail.license_plate,
          value: String(data.vehicle_detail.id),
        },
        workshop: {
          label: data.workshop_detail.name,
          value: String(data.workshop_detail.id),
        },
      });

      setExistingImages(data?.receipts_details);
    }
  },[data])

  const handleFileChange = (files: FileList) => {
    const newFiles = Array.from(files).filter((file) => {
      const isPdf = file.type === "application/pdf";
      const isImage = file.type.startsWith("image/");
      const isValidSize = file.size <= 10 * 1024 * 1024;

      if (!isPdf && !isImage) {
        toast.error(t('somethingWrong'));
        return false;
      }
      if (!isValidSize) {
        toast.error(t('supports'));
        return false;
      }
      return true;
    });

    if (newFiles.length) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newFiles],
      }));
      if (validationErrors["images"]) {
        setValidationErrors((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors["images"];
          return updatedErrors;
        });
      }
    }
};

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleFileChange(e.dataTransfer.files);
    if (validationErrors['images']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['images'];
        return updatedErrors;
      });
    }
  };

  const handleRemoveImage = (fileToRemove: File) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((file) => file !== fileToRemove),
    })); 
  };

    const handleDeleteImage =async () =>{
      try {
        const response = await apiCall({
          path: routes.api.auth.deleteExpenseImage(Number(data.vehicle_detail.id), Number(data.id), Number(imageDelete?.id)),
          method: "DELETE",
          isProtected: true,
        });
  
        if (response.status == 204) {
          setExistingImages((prev) =>
            prev.filter((img) => img.id !== imageDelete?.id)
          );
          toast.success(t('imageDeleted'));
        }
      } catch (error: unknown) {
        console.error("error", error);
      } 
    }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // const isEdit = !!id;
    const isValid = await validateForm(
      getBillManageSchema(),
      formData,
      setValidationErrors
    );

    if (!isValid) {
      toast.error(t('fixErrors'));
      setLoading(false);
      return;
    }
    try {
      const formDataToSubmit = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== "images") {
          formDataToSubmit.append(key, value as string);
        }
      });
      if (formData.images.length > 0) {
        formData.images.forEach((file) => {
          formDataToSubmit.append("receipts", file);
        });
      }

      const response = await apiCall({
        path: expenseId
          ? routes.api.auth.manageSingleVehicleExpense(Number(expenseId))
          : routes.api.auth.manageVehicleExpense,
        method: expenseId ? "PATCH" : "POST",
        data: formDataToSubmit,
        isProtected: true,
      });

      if (response.status === 200 || response.status === 201) {
        toast.success(
          expenseId ? t('updatedSuccess') : t('addedSuccess')
        );
        setFormData({
          vehicle: "",
          workshop: "",
          amount: Number(""),
          invoice_number: "",
          description: "",
          currency: "",
          date_incurred: "",
          expense_type: "",
          images: [] as File[],
        });
        router.push(isGarage ? routes.ui.garageBilling : routes.ui.userBilling);
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage =
          String(Object.values(error?.response?.data)[0]) ||
          t('somethingWrong');
        toast.error(errorMessage);
      } else {
        toast.error(t('unexpectedError'));
        console.log("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,[name]:type === "number" && value !== '' ? Number(value) : value,
    }));
    if (validationErrors[name]) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors[name];
        return updatedErrors;
      });}
  };

  const handleExpenseTypeChange = (option: OptionType | null) => {
    setFormData((prev) => ({ ...prev, expense_type: option?.value || '' }));
    if (validationErrors['expense_type']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['expense_type'];
        return updatedErrors;
      });
    }
  };

  const handleView = (fileOrUrl: File | string) => {
    if (typeof fileOrUrl === "string") {
      window.open(fileOrUrl, "_blank");
    } else {
      const fileUrl = URL.createObjectURL(fileOrUrl);
      window.open(fileUrl, "_blank");
    }
  };

  const handleSelectChange = (
    field: keyof VehicleWorkshopDropdown,
    option: OptionType | null
  ) => {
    setFilterData(prev => ({
      ...prev,
      [field]: option,
    }));

    setFormData((prev) => ({
      ...prev,
      [field]: String(option?.value),
    }));
    
  };

  return (
    <div className="p-6">
      <form className="flex flex-col w-full gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">
            {expenseId ? t('titleUpdate') : t('titleAdd')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-4 pt-3">
          <div className="flex flex-col">
            <label
              htmlFor="vehicle"
              className="font-Urbanist font-normal text-base text-LightGray"
            >
              {t('vehicleLabel')}
            </label>
            <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
              <div className="w-full">
                <SelectVehicleWorkshop
                  placeholder={t('vehiclePlaceholder')}
                  path={routes.api.auth.vehicle}
                  value={filterData.vehicle}
                  onChange={(opt) => handleSelectChange("vehicle", opt)}
                />
              </div>
            </div>
            {validationErrors.vehicle && (<p className="text-red-500 text-sm mt-1">{validationErrors.vehicle}</p>)}
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="workshop"
              className="font-Urbanist font-normal text-base text-LightGray"
            >
              {t('garageLabel')}
            </label>
            <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
              <div className="w-full">
                <SelectVehicleWorkshop
                  workshop={true}
                  placeholder={t('garagePlaceholder')}
                  path={routes.api.auth.garageList}
                  value={filterData.workshop}
                  onChange={(opt) => handleSelectChange("workshop", opt)}
                />
              </div>
            </div>
            {validationErrors.workshop && (<p className="text-red-500 text-sm mt-1">{validationErrors.workshop}</p>)}
          </div>

          <div className="flex flex-col">
            <label htmlFor="expense_type" className="font-Urbanist font-normal text-base text-LightGray">{t('expenseTypeLabel')}</label>
            <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
              <div className="w-full">
                <Select
                  value={expenseTypeOptions.find((opt) => opt.value === formData.expense_type) || null}
                  onChange={handleExpenseTypeChange}
                  options={expenseTypeOptions.map(o => ({...o, label: t(`expenseTypes.${o.value}`)}))}
                  styles={customSignupStyles}
                  placeholder={t('expenseTypePlaceholder')}
                />
              </div>
            </div>     
            {validationErrors?.expense_type && (<p className="text-red-500 text-xs mt-1">{validationErrors.expense_type}</p>)}
          </div>

            <div className="flex flex-col">
              <label
                htmlFor="amount"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('amountLabel')}
              </label>
              <Input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder={t('amountPlaceholder')}
              />
              {validationErrors.amount && (<p className="text-red-500 text-sm mt-1">{validationErrors.amount}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="invoice_number"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('invoiceNumber')}
              </label>
              <Input
                name="invoice_number"
                value={formData.invoice_number}
                onChange={handleChange}
                placeholder={t('invoicePlaceholder')}
              />
              {validationErrors.invoice_number && (<p className="text-red-500 text-sm mt-1">{validationErrors.invoice_number}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="description"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('description')}
              </label>
              <Input
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder={t('descriptionPlaceholder')}
              />
              {validationErrors.description && (<p className="text-red-500 text-sm mt-1">{validationErrors.description}</p>)}
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="description"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('currency')}
              </label>
              <Input
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                placeholder={t('currencyPlaceholder')}
              />
              {validationErrors.currency && (<p className="text-red-500 text-sm mt-1">{validationErrors.currency}</p>)}
            </div>

            <div className="flex flex-col">
            <label htmlFor="date_incurred" className="font-Urbanist font-normal text-base text-LightGray">{t('dateIncurred')}</label>
              <Input
                name="date_incurred"
                type="date"
                value={formData.date_incurred}
                onChange={handleChange}
                placeholder={t('dateIncurredPlaceholder')}
              />
              {validationErrors.date_incurred && (<p className="text-red-500 text-sm mt-1">{validationErrors.date_incurred}</p>)}  
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">
            {t('receiptSection')}
          </h2>
          <input
            type="file"
            ref={imageInputRef}
            accept="application/pdf,image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) {
                handleFileChange(e.target.files);
                e.target.value = "";
              }
            }}
          />
          <div className="flex flex-col gap-4">
            <div
              className="p-8 rounded-lg text-center cursor-pointer transition-colors border-2 border-dashed border-gray-300"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => imageInputRef.current?.click()}
            >
              <div className="flex flex-col items-center justify-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className="text-lg font-medium">{t('dragDrop')}</p>
                <p className="text-sm text-gray-500">{t('or')}</p>
                <Button
                  type="button"
                  className="text-white hover:bg-Primary/95 flex sm:py-3 py-2 px-4 sm:px-10 transition-colors"
                >
                  <span className="hidden sm:flex">{t('selectImgPdf').split(' ')[0]}&nbsp;</span> <span>{t('selectImgPdf').split(' ')[1]}</span>
                </Button>
                <p className="text-sm text-gray-500 mt-2">
                  {t('supports')}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {expenseId && formData.images.length > 0
                ? null
                : existingImages?.map((file, index) => {
                  const isPdf = file.receipt?.toLowerCase().endsWith(".pdf");
                  return (
                    <div key={index} className="image-preview relative group">
                      <div className="relative w-full h-40 flex items-center justify-center">
                        {isPdf ? (
                          <><div
                            className="flex flex-col items-center justify-center w-full h-full bg-gray-100 rounded-lg transition group-hover:blur-xs"
                            onClick={() => handleView(file.receipt)}
                          >
                            <span className="text-red-500 font-bold">{t('pdf')}</span>
                            <span className="text-xs text-gray-500 truncate px-2">{t('clickPreview')}</span>
                          </div>

                          <div
                            className="absolute inset-0 flex items-center justify-center opacity-0 hover:cursor-pointer group-hover:opacity-100 transition"
                            onClick={() => handleView(file.receipt)}
                          >
                            <div className="bg-black bg-opacity-40 rounded-full p-2">
                              <Eye className="w-6 h-6 text-white" />
                            </div>
                          </div>
                        </>
                        ) : (
                              <Image src={file.receipt} fill className="object-cover rounded-lg" alt="Receipt"/>
                        )}
                        
                          <div className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity" 
                            onClick={() => setImageDelete(file)}
                          >
                            &times;
                          </div>
                          {imageDelete?.id === file.id && (
                            <DeleteModal
                              onClose={() => setImageDelete(null)}
                              onConfirm={() => {handleDeleteImage(); setImageDelete(null);}}
                            />)
                          }   
                      
                      </div>
                    </div>
                  );
                })}

                {formData.images.map((file, index) => {
                  const isPdf = file.type === "application/pdf";
                  return (
                    <div key={index} className="image-preview relative group">
                      <div className="relative w-full h-40 flex items-center justify-center">
                        {isPdf ? (
                          <>
                            <div
                              className="flex flex-col items-center justify-center w-full h-full bg-gray-100 rounded-lg transition group-hover:blur-xs"
                              onClick={() => handleView(file)}
                            >
                              <span className="text-red-500 font-bold">{t('pdf')}</span>
                              <span className="text-xs text-gray-500 truncate px-2">{file.name}</span>
                            </div>

                            <div
                              className="absolute inset-0 flex items-center justify-center opacity-0 hover:cursor-pointer group-hover:opacity-100 transition"
                              onClick={() => handleView(file)}
                            >
                              <div className="bg-black bg-opacity-40 rounded-full p-2">
                                <Eye className="w-6 h-6 text-white" />
                              </div>
                            </div>
                          </>
                        ) : (
                          <Image
                            src={URL.createObjectURL(file)}
                            alt={file.name}
                            className="object-cover rounded-lg"
                            fill
                          />
                        )}

                        <div
                          className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => handleRemoveImage(file)}
                        >
                          &times;
                        </div>
                      </div>
                    </div>
                  );
                })}

            </div>
            {validationErrors.images && (<p className="text-red-500 text-sm mt-1">{validationErrors.images}</p>)}
          </div>
        </div>

        <div>
          <Button
            type="submit"
            className={`w-full flex justify-center gap-3 text-white hover:bg-Primary/95 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {expenseId ? t('titleUpdate') : t('titleAdd')}
            {loading && <Spinner />}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ManageBill;
