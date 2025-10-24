'use client';
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "../../common/user/button";
import PhoneNumberInput from "@/components/common/user/phone-input";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import Spinner from "@/components/common/user/spinner";
import Select from 'react-select';
import CheckboxWithLabel from "@/components/common/check-box";
import Input from "@/components/common/Input";
import { Resolver, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { routes } from "@/lib/utils/routes";
import { toast } from "react-hot-toast";
import { customSignupStyles } from "@/lib/utils/select-style";
import { OptionType } from "@/components/common/types";
import { validateForm } from "@/lib/services/yup-errors";
import { countryOptions } from "@/components/common/constants";
import { SignupFormData, SignupModalProps } from "../types";
import { SignupSchema } from "../schema";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from 'next-intl';

export default function SignupModal({ onClose, onLogin }: SignupModalProps) {
  const t = useTranslations('Auth.Signup');
  const tc = useTranslations('Auth.common');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setConfirmShowPassword] = useState(false);
  const [formData, setFormData] = useState<SignupFormData>({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: '',
    country: '',
    role: 'customer',
    accept_terms: false,
  });

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  useForm<SignupFormData>({ resolver: yupResolver(SignupSchema) as Resolver<SignupFormData>, defaultValues: formData });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await validateForm(SignupSchema, formData, setValidationErrors);
    if (!isValid) return;

    try {
        setLoading(true);
        const response = await apiCall({
        path: routes.api.auth.signup,
        method: "POST",
        isProtected: false,
        data: {...formData}
      })
      if (response.status == 201) {
        onLogin();
        toast.success(response?.data?.message);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || tc('somethingWentWrong')
        toast.error(errorMessage);
      } else {
        toast.error(tc('unexpectedError'));
        console.log("Unexpected error:", error);
      }
      } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));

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

  const handleRoleChange = (role: string) => {
    setFormData((prev) => ({ ...prev, role }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center lg:overflow-hidden overflow-y-auto">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 bg-OffWhite sm:rounded-2xl w-full max-w-4xl max-h-screen overflow-y-auto p-11 mx-0 sm:mx-5">
        <button onClick={onClose} className="absolute  sm:top-7 top-12 right-[30px] text-gray-500 hover:text-gray-700 hover:cursor-pointer">
          <Image src="/assets/authentication/close.svg" alt="close icon" width={18} height={18}/>
        </button>
        <h2 className="text-DullBlack font-bold text-3xl text-center">{t('title')}</h2>
        <p className="pt-[5px] font-normal text-DarkGray text-lg text-center">{t('subtitle')}</p>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-y-2 gap-x-6 pt-3">
          <div className="flex flex-col col-span-2 sm:col-span-1 w-full">
            <label htmlFor="first_name" className="font-Urbanist font-normal text-base text-LightGray">{t('firstName')}</label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              placeholder={t('firstNamePlaceholder')}
              className="border border-Silver mt-2 py-[14px] pl-5 pr-2 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.first_name && (<p className="text-red-500 text-xs mt-1">{validationErrors.first_name}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="last_name" className="font-Urbanist font-normal text-base text-LightGray ">{t('lastName')}</label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              placeholder={t('lastNamePlaceholder')}
              className="border border-Silver mt-2 pr-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.last_name && (<p className="text-red-500 text-xs mt-1">{validationErrors.last_name}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="username" className="font-Urbanist font-normal text-base text-LightGray">{t('username')}</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder={t('usernamePlaceholder')}
              className="border border-Silver pr-2 mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.username && (<p className="text-red-500 text-xs mt-1">{validationErrors.username}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="email" className="font-Urbanist font-normal text-base text-LightGray">{t('email')}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t('emailPlaceholder')}
              className="border border-Silver pr-2 mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.email && (<p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="password" className="font-Urbanist font-normal text-base text-LightGray">{t('password')}</label>
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={t('password')}
              className={showPassword ? "font-Urbanist" : "font-Poppins"}
              // className="border border-Silver pr-2 mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
              icon={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="focus:outline-none hover:cursor-pointer"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              }
            />
            {validationErrors?.password && (<p className="text-red-500 text-xs mt-1">{validationErrors.password}</p>)}
          </div>
          <div className="flex flex-col w-full col-span-2 sm:col-span-1">
            <label htmlFor="confirmPassword" className="font-Urbanist font-normal text-base text-LightGray">{t('confirmPassword')}</label>
            <Input
              type={showConfirmPassword ? "text" : "password"}
              name="password_confirmation"
              value={formData.password_confirmation}
              onChange={handleChange}
              placeholder={t('confirmPassword')}
              icon={
                <button
                  type="button"
                  onClick={() => setConfirmShowPassword((prev) => !prev)}
                  className="focus:outline-none hover:cursor-pointer"
                >
                  {showConfirmPassword ? <EyeOff /> : <Eye />}
                </button>
              }
              className={showConfirmPassword ? "font-Urbanist" : "font-Poppins"}
              // className="border border-Silver pr-2 mt-2 py-[14px] pl-5 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none"
            />
            {validationErrors?.password_confirmation && (<p className="text-red-500 text-xs mt-1">{validationErrors.password_confirmation}</p>)}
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
                  placeholder={t('selectCountry')}
                />
              </div>
            </div>     
            {validationErrors?.country && (<p className="text-red-500 text-xs mt-1">{validationErrors.country}</p>)}
          </div>
          <div className="flex flex-col w-full sm:col-span-1 col-span-2">
            <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('role')}</label>
            <div className="grid xs:grid-cols-2 grid-cols-1 gap-4 space-x-2 ">        
              <label className="relative w-full flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="workshop_owner"
                  checked={formData.role === "workshop_owner"}
                  onChange={() => handleRoleChange("workshop_owner")}
                  className="peer h-5 w-5 mt-2 appearance-none rounded-full border-2 border-Silver checked:border-Primary"
                />
                <span className="absolute bg-Primary w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 left-1 mt-2 " />
                <span className="pl-2 mt-2 text-gray-800">{t('garageOwner')}</span>
              </label>           
              <label className="relative flex items-center cursor-pointer w-full">
                <input
                  type="radio"
                  name="role"
                  value="customer"
                  checked={formData.role === "customer"}
                  onChange={() => handleRoleChange("customer")}
                  className="peer h-5 w-5 appearance-none mt-2 rounded-full border-2 border-Silver checked:border-Primary"
                />
                <span className="absolute bg-Primary w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 left-1 mt-2" />
                <span className="pl-2 text-gray-800 mt-2">{t('vehicleOwner')}</span>
              </label>
            </div>
          </div>
          <div className="w-full sm:col-span-1 col-span-2 lg:mt-9">
            <CheckboxWithLabel
              id="accept_terms"
              name="accept_terms"
              checked={formData.accept_terms || false}
              onChange={handleChange}
              error={validationErrors.accept_terms}
              label={
                <div className="flex flex-wrap">
                  {t('acceptPrefix')}&nbsp;
                  <Link
                    href="/term-and-condition"
                    target="_blank"
                    className="font-medium text-Primary hover:underline"
                  >
                    {t('terms')}
                  </Link>{" "}
                  &nbsp;and&nbsp;
                  <Link
                    href="/disclaimer"
                    target="_blank"
                    className="font-medium text-Primary hover:underline"
                  >
                    {t('disclaimer')}
                  </Link>
                </div>
              }
            />
          </div>

          
        <div className="col-span-2">
          <Button disabled={loading} className="w-full mt-5 text-white flex justify-center gap-2">{t('submit')} {loading && <Spinner/>}</Button>
        </div>      
        </form>
        <div className="flex justify-center w-full font-normal text-base text-DimGray pt-2">
          <p>{t('alreadyHaveAccount')}&nbsp;</p>
          <button className="font-semibold text-Primary hover:cursor-pointer" onClick={onLogin}>{t('login')}</button>
        </div>
      </div>
    </div>
  );
}