'use client';
import Image from "next/image";
import Button from "../../common/user/button";
import Spinner from "../../common/user/spinner";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import { useEffect, useState } from "react"; 
import { routes } from "@/lib/utils/routes";
import { toast } from "react-hot-toast";
import { validateForm } from "@/lib/services/yup-errors";
import { ForgetPasswordFormData, LoginModalProps } from "../types";
import { ForgetPasswordSchema } from "../schema";
import Input from "@/components/common/Input";
import { useTranslations } from 'next-intl';

export default function ForgetPass({ onClose, onSignup }: LoginModalProps) {
  const t = useTranslations('Auth.ForgetPassword');
  const tc = useTranslations('Auth.common');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<ForgetPasswordFormData>({
    email: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await validateForm(ForgetPasswordSchema, formData, setValidationErrors);
    if (!isValid) return;

    try {
        setLoading(true);
        const response = await apiCall({
        path: routes.api.auth.passwordReset,
        method: "POST",
        isProtected: false,
        data: {...formData},
        base: true,
      })
      
      if (response.status == 200) {
        toast.success(t('success'));
        onClose();
      } 
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || tc('somethingWentWrong')
        toast.error(errorMessage);
      } else {
        toast.error(tc('unexpectedError'));
        console.log("Unexpected error",error);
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative z-10 bg-OffWhite sm:rounded-2xl p-11 w-full sm:max-w-lg h-screen sm:h-auto overflow-y-auto mx-0 sm:mx-5">
        <button onClick={onClose} className="absolute sm:top-7 top-12 right-[30px] text-gray-500 hover:text-gray-700 hover:cursor-pointer">
          <Image src="/assets/authentication/close.svg" alt="close icon" width={18} height={18}/>
        </button>
        <h2 className="text-DullBlack font-bold text-3xl text-center">{t('title')}</h2>
        <p className="pt-[5px] font-normal text-DarkGray text-lg text-center">{t('subtitle')}</p>
        <form onSubmit={handleSubmit} className="flex flex-col pt-3">
          <label htmlFor="email" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('email')}</label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={t('email')}
          />
          {validationErrors?.email && (<p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>)}
          <Button type="submit" disabled={loading} className="w-full mt-7 text-white flex justify-center gap-x-2">{t('submit')}{loading && <Spinner/>}</Button>
        </form>

        <div className="flex justify-center w-full font-normal text-base text-DimGray pt-2">
          <p>{t('dontHaveAccount')}&nbsp;</p>
          <button className="font-semibold text-Primary hover:cursor-pointer" onClick={onSignup}>{t('signup')}</button>
        </div>
      </div>
    </div>
  );
}
