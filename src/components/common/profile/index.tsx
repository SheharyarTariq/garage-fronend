'use client';
import Button from "../../common/user/button";
import PhoneNumberInput from "@/components/common/user/phone-input";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import Spinner from "@/components/common/user/spinner";
import Select from 'react-select';
import Link from "next/link";
import { useEffect, useState } from "react";
import { Resolver, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { routes } from "@/lib/utils/routes";
import { toast } from "react-hot-toast";
import { customSignupStyles } from "@/lib/utils/select-style";
import { OptionType, ProfileFormData, ProfileProps } from "@/components/common/types";
import { validateForm } from "@/lib/services/yup-errors";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { countryOptions } from "../constants";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { ProfileSchema } from "../schema";
import { useTranslations } from "next-intl";
import Input from "../Input";

const Profile:React.FC<ProfileProps> = ({user, profile="", id=0}) => {
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const t = useTranslations('CommonProfile');
  const { setHeaderTitle } = useAppContext(); 
  const { setCurrentUser } = useAppContext();
  const router = useRouter();
  const [formData, setFormData] = useState<ProfileFormData>({
    first_name: user.first_name,
    last_name: user.last_name,
    username: user.username,
    email: user.email,
    phone: user.phone,
    country: user.country,
  });

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  useForm<ProfileFormData>({ resolver: yupResolver(ProfileSchema) as Resolver<ProfileFormData>, defaultValues: formData });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await validateForm(ProfileSchema, formData, setValidationErrors);
    if (!isValid) return;

    try {
        setLoading(true);
        const response = await apiCall({
        path: profile ? routes.api.auth.adminUpdateUserProfile(Number(id)) : routes.api.auth.profile,
        method: "PUT",
        isProtected: true,
        data: {...formData}
      })
      if (response.status == 200) {
        setCurrentUser(response.data);
        toast.success(t('updateSuccess'));
        switch (profile) {
          case "garage":
            router.push(routes.ui.adminGarageUsers);
            break;
          case "vehicle":
            router.push(routes.ui.adminVehicleUsers);
            break;
          default:
            break;
        }
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || t('somethingWrong')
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
  setFormData((prev) => ({ ...prev, [name]: value }));

  if (validationErrors[name]) {
    setValidationErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[name];
      return updatedErrors;
    });
  }
};

const handlePhoneChange = (value: string) => {
  setFormData((prev) => ({ ...prev, phone: value }));
  if (validationErrors['phone']) {
    setValidationErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors['phone'];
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

  useEffect(() => {
    setHeaderTitle(t('title'));
  }, [setHeaderTitle, t]);

  return (
    <div className="p-6">
      <div className="flex flex-col w-full gap-6">
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          {profile && <Link href={profile === "garage" ? routes.ui.adminGarageUsers : routes.ui.adminVehicleUsers}  className="font-Urbanist font-normal text-base text-LightGray flex items-center"><ArrowLeft className="w-5 h-5" />&nbsp;{t('back')}</Link>} 
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">
            {t('title')}
          </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-y-5 gap-x-4 pt-3">
          <div className="flex flex-col col-span-2 sm:col-span-1 w-full">
            <label htmlFor="first_name" className="font-Urbanist font-normal text-base text-LightGray">{t('firstName')}</label>
            <Input
              type="text"
              name="first_name"
              value={formData.first_name || ''}
              onChange={handleChange}
              placeholder={t('firstNamePlaceholder')}
              // className="border border-Silver mt-2 py-[14px] pl-5 pr-2 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.first_name && (<p className="text-red-500 text-xs mt-1">{validationErrors.first_name}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="last_name" className="font-Urbanist font-normal text-base text-LightGray ">{t('lastName')}</label>
            <Input
              type="text"
              name="last_name"
              value={formData.last_name || ''}
              onChange={handleChange}
              placeholder={t('lastNamePlaceholder')}
              // className="border border-Silver mt-2 pr-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.last_name && (<p className="text-red-500 text-xs mt-1">{validationErrors.last_name}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="username" className="font-Urbanist font-normal text-base text-LightGray">{t('username')}</label>
            <Input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder={t('usernamePlaceholder')}
              // className="border border-Silver pr-2 mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.username && (<p className="text-red-500 text-xs mt-1">{validationErrors.username}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="email" className="font-Urbanist font-normal text-base text-LightGray">{t('email')}</label>
            <Input
              type="email"
              name="email"
              readOnly
              value={formData.email}
              onChange={handleChange}
              placeholder={t('emailPlaceholder')}
              className="border border-Silver pr-2 mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.email && (<p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>)}
          </div>
          
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="phone" className="font-Urbanist font-normal text-base text-LightGray mb-2">{t('phone')}</label>
            <PhoneNumberInput phoneNumber={formData.phone} onChange={handlePhoneChange}/>
            {validationErrors?.phone && (<p className="text-red-500 text-xs mt-1">{validationErrors.phone}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="country" className="font-Urbanist font-normal text-base text-LightGray">{t('country')}</label>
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
        <div className="col-span-2">
          <Button disabled={loading} className="w-full mt-5 text-white flex justify-center gap-2">{t('update')} {loading && <Spinner/>}</Button>
        </div>      
        </form>
        </div>
      </div>
    </div>
  )
}

export default Profile;
