'use client';
import apiCall from "@/lib/utils/api-call";
import Image from "next/image";
import toast from "react-hot-toast";
import Button from "@/components/common/user/button";
import Input from "@/components/common/Input";
import Select from 'react-select';
import axios, { AxiosError } from "axios";
import { validateForm } from "@/lib/services/yup-errors";
import { routes } from "@/lib/utils/routes";
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from "react";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { AddProps, AdFormProps } from "../types";
import { AdSchema } from "../schema";
import { initialPostGarageData } from "../constants";
import { OptionType } from "@/components/common/types";
import { countryOptions } from "@/components/common/constants";
import { customSignupStyles } from "@/lib/utils/select-style";
import { useTranslations } from "next-intl";

const Ad: React.FC<AddProps> = ({ adToEdit }) => {
  const router = useRouter();
  const t = useTranslations('AdminAd');
  const { setHeaderTitle } = useAppContext();
  const [loading, setLoading] = useState(false);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const [existingImages, setExistingImages] = useState<string>();
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<AdFormProps>(initialPostGarageData);

  useEffect(() => {
    if (adToEdit) {
      setFormData({
        title: adToEdit.title || '',
        duration_in_days: adToEdit.duration_in_days,
        description: adToEdit.description || '',
        country: adToEdit.country || '',
        image: null,
      });
      setExistingImages(adToEdit.image);
    }
  }, [adToEdit]);

  useEffect(() => {
    setHeaderTitle(adToEdit ? t('headerEdit') : t('headerCreate'));
  }, [adToEdit, setHeaderTitle, t]);

  const handleFileChange = (files: FileList) => {
    const file = files[0];
    if (!file) return;

    const isImage = file.type.match('image.*');
    const isValidSize = file.size <= 10 * 1024 * 1024;

    if (!isImage) {
      toast.error(t('imageOnly'));
      return;
    }

    if (!isValidSize) {
      toast.error(t('fileTooLarge'));
      return;
    }

    setFormData(prev => ({
      ...prev,
      image: file,
    }));

    if (validationErrors['image']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['image'];
        return updatedErrors;
      });
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    handleFileChange(e.dataTransfer.files);
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const isValid = await validateForm(AdSchema(!!adToEdit), {
      ...formData,
      duration_in_days: Number(formData.duration_in_days),
    }, setValidationErrors);

    if (!isValid) {
      toast.error(t('fixErrors'));
      setLoading(false);
      return;
    }

    try {
      const formDataToSubmit = new FormData();
      formDataToSubmit.append('title', formData.title);
      formDataToSubmit.append('duration_in_days', String(Number(formData.duration_in_days)));
      formDataToSubmit.append('description', formData.description);
      formDataToSubmit.append('country', formData.country);
      if (formData.image) {
        formDataToSubmit.append('image', formData.image);
      }

      const response = await apiCall({
        path: adToEdit ? `${routes.api.auth.updateAd(Number(adToEdit.id))}` : routes.api.auth.ad,
        method: adToEdit ? "PUT" : "POST",
        data: formDataToSubmit,
        isProtected: true
      });

      if (response.status === 201 || response.status === 200) {
        toast.success(response.status === 201 ? t('createdSuccess') : t('updatedSuccess'));
        setFormData(initialPostGarageData);
        setExistingImages('');
        router.push(routes.ui.adminAdvertisement)
      }
    } catch (err) {
      const error = err as AxiosError;
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || t('somethingWrong');
        toast.error(errorMessage);
      } else {
        toast.error(t('unexpectedError'));
        console.error("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "number" && value !== '' ? Number(value) : value,
    }));

    if (validationErrors[name]) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors[name];
        return updatedErrors;
      });
    }
  };

  const handleCountryChange = (option: OptionType | null) => {
    setFormData((prev) => ({ ...prev, country: option?.value || '' }));
    if (validationErrors['country']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['country'];
        return updatedErrors;
      });
    }
  };

  return (
    <div className="p-6">
      <form className="flex flex-col w-full gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('infoTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label className="font-Urbanist font-normal text-base text-LightGray">{t('titleLabel')}</label>
              <Input name="title" value={formData.title} onChange={handleInputChange} placeholder={t('titlePlaceholder')} />
              {validationErrors.title && <p className="text-red-500 text-sm mt-1">{validationErrors.title}</p>}
            </div>

            <div className="flex flex-col">
              <label className="font-Urbanist font-normal text-base text-LightGray">{t('durationLabel')}</label>
              <Input name="duration_in_days" type="number" value={formData.duration_in_days} onChange={handleInputChange} placeholder={t('durationPlaceholder')} />
              {validationErrors.duration_in_days && <p className="text-red-500 text-sm mt-1">{validationErrors.duration_in_days}</p>}
            </div>

            <div className="flex flex-col">
              <label className="font-Urbanist font-normal text-base text-LightGray">{t('descriptionLabel')}</label>
              <Input name="description" value={formData.description} onChange={handleInputChange} placeholder={t('descriptionPlaceholder')} />
              {validationErrors.description && <p className="text-red-500 text-sm mt-1">{validationErrors.description}</p>}
            </div>

            <div className="flex flex-col">
            <label htmlFor="country" className="font-Urbanist font-normal text-base text-LightGray">{t('countryLabel')}</label>
            <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">              
              <div className="w-full">
                <Select
                  value={countryOptions.find((opt) => opt.value === formData.country) || null}
                  onChange={handleCountryChange}
                  options={countryOptions}
                  styles={customSignupStyles}
                  placeholder={t('countryPlaceholder')}
                />
              </div>
            </div>     
            {validationErrors?.country && (<p className="text-red-500 text-xs mt-1">{validationErrors.country}</p>)}
          </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('imageTitle')}</h2>
          <input type="file" ref={imageInputRef} accept="image/*" className="hidden" onChange={(e) => {
            if (e.target.files) {
              handleFileChange(e.target.files);
              e.target.value = '';
            }
          }} />
          <div className="flex flex-col gap-4">
            <div
              className="p-8 rounded-lg text-center cursor-pointer transition-colors border-2 border-dashed border-gray-300"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => imageInputRef.current?.click()}
            >
              <div className="flex flex-col items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-lg font-medium">{t('dragDrop')}</p>
                <p className="text-sm text-gray-500">{t('or')}</p>
                <Button
                  type="button"
                  className="text-white flex hover:bg-Primary/95 sm:py-3 py-2 px-4 sm:px-10 transition-colors "
                >
                  <span className="hidden sm:flex">{t('selectImages').split(' ')[0]}&nbsp;</span> <span>{t('selectImages').split(' ')[1]}</span> 
                </Button>
                <p className="text-sm text-gray-500 mt-2">{t('supports')}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {formData.image ? (
                <div className="image-preview relative">
                  <div className="relative w-full h-40">
                    <Image src={URL.createObjectURL(formData.image)} fill className="object-cover rounded-lg" alt="Preview" />
                  </div>
                  <div className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity" onClick={handleRemoveImage}>
                    &times;
                  </div>
                </div>
                ):
                existingImages ? 
                  <div className="relative w-full h-40">
                    <Image src={existingImages} fill className="object-cover rounded-lg" alt="Preview existing" />
                  </div> : null
                
              }
            </div>
            {validationErrors.image && <p className="text-red-500 text-sm mt-1">{validationErrors.image}</p>}
          </div>
        </div>

        <div>
          <Button
            type="submit"
            className={`w-full text-white hover:bg-Primary/95 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={loading}
          >
            {loading ? t('submitting') : t('submit')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Ad;
