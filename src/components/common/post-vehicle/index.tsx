"use client";
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import apiCall from "@/lib/utils/api-call";
import SearchSelect from "@/components/landing-page/hero-section/search-select";
import axios from "axios";
import Button from "@/components/common/user/button";
import Spinner from "@/components/common/user/spinner";
import Image from "next/image";
import Input from "@/components/common/Input";
import { yearOptions } from "@/components/landing-page/constants";
import { routes } from "@/lib/utils/routes";
import { customSignupStyles } from "@/lib/utils/select-style";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { validateForm } from "@/lib/services/yup-errors";
import { FilterData, FilterOptionType, OptionType, VehicleProps } from "@/components/common/types";
import { getVehicleSchema } from "../schema";
import { useTranslations } from "next-intl";
import DeleteModal from "../delete-modal";

const Select = dynamic(() => import("react-select"), {
  ssr: false,
}) as React.ComponentType<
  import("react-select").Props<FilterOptionType, false>
>;

interface PostVehicleProps {
  isAdmin?: boolean;
  vehicleData: VehicleProps
  isGarage?: boolean;
}

interface ExistingImages {
  id: number;
  url: string;
}

const PostVehicle: React.FC<PostVehicleProps> = ({isGarage=false, isAdmin=false, vehicleData}) => {
  const [loading, setLoading] = useState(false);
  const t = useTranslations('PostVehicle');
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [selectTypeId, setSelectedMakeId] = useState<string>("");
  const [existingImages, setExistingImages] = useState(()=>vehicleData?.images_details?.map(
    (img: { id: number; image: string }) => ({
      id: img.id,
      url: img.image,
    })
  ))
  const [imageDelete, setImageDelete] = useState<ExistingImages | null>(null);
  const router = useRouter();
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    vin: "",
    license_plate: "",
    color: "",
    energy_kw: Number(""),
    cylinder_capacity: Number(""),
    year: "",
    make: "",
    model: "",
    type: "",
    images: [] as File[],
  });

  const [filterData, setFilterData] = useState<FilterData>({
    type: null,
    make: null,
    model: null,
    year: null,
  });
  
  useEffect(() => {
    if (vehicleData) {
      setFormData({
        vin: vehicleData.vin || "",
        license_plate: vehicleData.license_plate || "",
        color: vehicleData.color || "",
        energy_kw: Number(vehicleData.energy_kw),
        cylinder_capacity: Number(vehicleData.cylinder_capacity),
        year: String(vehicleData.year || ""),
        make: String(vehicleData.make_details?.id || ""),
        model: String(vehicleData.model_details?.id || ""),
        type: String(vehicleData.type_details?.id || ""),
        images: [] as File[],
      });
      setFilterData({
        type: {
          value: String(vehicleData?.type_details?.id),
          label: vehicleData?.type_details?.name,
        },
        make: {
          value: String(vehicleData?.make_details?.id),
          label: vehicleData?.make_details?.name,
        },
        model: {
          value: String(vehicleData?.model_details?.id),
          label: vehicleData?.model_details?.name,
        },
        year: {
          value: String(vehicleData?.year),
          label: vehicleData?.year?.toString(),
        },
      })
    }
  }, [vehicleData]);

  const handleFileChange = (files: FileList) => {
    const newFiles = Array.from(files).filter((file) => {
      const isImage = file.type.match("image.*");
      const isValidSize = file.size <= 10 * 1024 * 1024;
      if (!isImage) {
        toast.error(t('somethingWrong'));
      } else if (!isValidSize) {
        toast.error(t('supports'));
      }
      return isImage && isValidSize;
    });
    if (newFiles.length) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, ...newFiles],
      }));
      if (validationErrors['images']) {
        setValidationErrors((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors['images'];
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

  const handleSelectChange = (
    field: keyof FilterData,
    option: OptionType | null
  ) => {
    setFilterData((prev) => ({
      ...prev,
      [field]: option,
      ...(field === "make" ? { model: null } : {}),
    }));
    if (option) {
      setFormData((prev) => ({
        ...prev,
        [field]: String(option.value),
        ...(field === "make" ? { model: "" } : {}),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: "",
        ...(field === "make" ? { model: "" } : {}),
      }));
    }
    if (validationErrors[field]) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors[field];
        return updatedErrors;
      });}
  };

  const handleDeleteImage =async () =>{
    try {
      const response = await apiCall({
        path: routes.api.auth.deleteVehicleImage(Number(id), Number(imageDelete?.id)),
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
      getVehicleSchema(),
      // getVehicleSchema(isEdit),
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
        const imageFieldName = id ? "images" : "image_files";
        formData.images.forEach((file) => {
          formDataToSubmit.append(imageFieldName, file);
        });
      }

      const response = await apiCall({
        path: id
          ? routes.api.auth.updateVehicle(Number(id))
          : routes.api.auth.addVehicle,
        method: id ? "PUT" : "POST",
        data: formDataToSubmit,
        isProtected: true,
      });

      if (response.status === 200 || response.status === 201) {
        toast.success(
          id ? t('updatedSuccess') : t('addedSuccess')
        );
        setFormData({
          vin: "",
          type: "",
          make: "",
          model: "",
          year: "",
          energy_kw: Number(""),
          cylinder_capacity: Number(""),
          license_plate: "",
          color: "",
          images: [] as File[],
        });
        setFilterData({
          type: null,
          make: null,
          model: null,
          year: null,
        });

        if (isAdmin) {
          router.push(routes.ui.adminVehicleList) 
        } else if (isGarage) {
          router.push(routes.ui.garageVehicleList)
        } else {
          router.push(routes.ui.userDashboard);
        }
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
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,[name]: value,
    }));
    if (validationErrors[name]) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors[name];
        return updatedErrors;
      });}
  };

  return (
    <div className="p-6">
      <form className="flex flex-col w-full gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">
            {t('vehicleInformation')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-4 pt-3">
            <div className="flex flex-col">
              <label
                htmlFor="vin"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('vinLabel')}
              </label>
              <Input
                type="text"
                name="vin"
                value={formData.vin}
                onChange={handleChange}
                placeholder={t('vinPlaceholder')}
              />
              {validationErrors.vin && (<p className="text-red-500 text-sm mt-1">{validationErrors.vin}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="vehicle"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('vehicleType')}
              </label>
              <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
                <div className="w-full">
                  <SearchSelect
                    placeholder={t('vehicleTypePlaceholder')}
                    path={routes.api.auth.vehicleTypes}
                    value={filterData.type}
                    onChange={(opt) => {handleSelectChange("type", opt); setSelectedMakeId(opt?.value ?? "")}}
                    style={true}
                  />
                </div>
              </div>
              {validationErrors.type && (<p className="text-red-500 text-sm mt-1">{validationErrors.type}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="brand"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('brand')}
              </label>
              <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
                <div className="w-full">
                  <SearchSelect
                    placeholder={t('brandPlaceholder')}
                    path={routes.api.auth.vehicleMake(selectTypeId)}
                    value={filterData.make}
                    onChange={(opt) => handleSelectChange("make", opt)}
                    style={true}
                  />
                </div>
              </div>
              {validationErrors.make && (<p className="text-red-500 text-sm mt-1">{validationErrors.make}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="model"
                className="font-Urbanist font-normal text-base text-LightGray "
              >
                {t('model')}
              </label>
              <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
                <div className="w-full">
                  <SearchSelect
                    placeholder={t('modelPlaceholder')}
                    path={routes.api.auth.vehicleModels}
                    value={filterData.model}
                    onChange={(opt) => handleSelectChange("model", opt)}
                    dependent={true}
                    make={filterData.make?.label ?? null}
                    style={true}
                  />
                </div>
              </div>
              {validationErrors.model && (<p className="text-red-500 text-sm mt-1">{validationErrors.model}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="year"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('modelYear')}
              </label>
              <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
                <div className="w-full">
                  <Select
                    options={yearOptions}
                    styles={customSignupStyles}
                    isSearchable
                    placeholder={t('modelYearPlaceholder')}
                    value={filterData.year}
                    onChange={(opt) => handleSelectChange("year", opt)}
                  />
                </div>
              </div>
              {validationErrors.year && (<p className="text-red-500 text-sm mt-1">{validationErrors.year}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="plate"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('plate')}
              </label>
              <Input
                name="license_plate"
                value={formData.license_plate}
                onChange={handleChange}
                placeholder={t('platePlaceholder')}
              />
              {validationErrors.license_plate && (<p className="text-red-500 text-sm mt-1">{validationErrors.license_plate}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="KW"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('enginePower')}
              </label>
              <Input
                name="energy_kw"
                type="number"
                value={formData.energy_kw}
                onChange={handleChange}
                placeholder={t('enginePowerPlaceholder')}
              />
              {validationErrors.energy_kw && (<p className="text-red-500 text-sm mt-1">{validationErrors.energy_kw}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="cylinder_capacity"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('cylinderCapacity')}
              </label>
              <Input
                name="cylinder_capacity"
                type="number"
                value={formData.cylinder_capacity}
                onChange={handleChange}
                placeholder={t('cylinderCapacityPlaceholder')}
              />
              {validationErrors.cylinder_capacity && (<p className="text-red-500 text-sm mt-1">{validationErrors.cylinder_capacity}</p>)}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="color"
                className="font-Urbanist font-normal text-base text-LightGray"
              >
                {t('color')}
              </label>
              <Input
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder={t('colorPlaceholder')}
              />
              {validationErrors.color && (<p className="text-red-500 text-sm mt-1">{validationErrors.color}</p>)}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">
            {t('vehicleImages')}
          </h2>
          <input
            type="file"
            ref={imageInputRef}
            accept="image/*"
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
                  className="text-white flex hover:bg-Primary/95 sm:py-3 py-2 px-4 sm:px-10 transition-colors "
                >
                  <span className="hidden sm:flex">{t('selectImages').split(' ')[0]}&nbsp;</span> <span>{t('selectImages').split(' ')[1]}</span> 
                </Button>
                <p className="text-sm text-gray-500 mt-2">
                  {t('supports')}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {id && formData.images.length > 0
                ? null
                : existingImages?.map((img, index) => (
                <div
                  key={`existing-${index}`}
                  className="image-preview relative"
                >
                  <div className="relative w-full h-40">
                    <Image
                      src={img.url}
                      alt="Existing Image"
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div
                    className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                    onClick={() => setImageDelete(img)}
                  >
                    &times;
                  </div>
                  {imageDelete?.id === img.id && (
                    <DeleteModal
                      onClose={() => setImageDelete(null)}
                      onConfirm={() => {handleDeleteImage(); setImageDelete(null);}}
                    />)
                  }  
                </div>
              ))}
              {formData.images.map((file, index) => (
                <div key={index} className="image-preview relative">
                  <div className="relative w-full h-40">
                    <Image
                      src={URL.createObjectURL(file)}
                      alt="Preview"
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div
                    className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveImage(file)}
                  >
                    &times;
                  </div>
                </div>
              ))}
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
            {id ? t('updateVehicle') : t('addVehicle')}
            {loading && <Spinner />}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PostVehicle;
