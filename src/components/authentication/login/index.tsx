'use client';
import Image from "next/image";
import Button from "../../common/user/button";
import Spinner from "../../common/user/spinner";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import { useEffect, useState } from "react";
import { Resolver, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { routes } from "@/lib/utils/routes";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { toast } from "react-hot-toast";
import { useRouter } from 'next/navigation';
import { validateForm } from "@/lib/services/yup-errors";
import { setTokens } from "@/lib/utils/auth-cookies";
import { LoginFormData, LoginModalProps } from "../types";
import { LoginSchema } from "../schema";
import Input from "@/components/common/Input";
import { Eye, EyeOff } from "lucide-react";
import CheckboxWithLabel from "@/components/common/check-box";
import { useTranslations } from "next-intl";

export default function LoginModal({ onClose, onSignup, onForgetPass }: LoginModalProps) {
  const t = useTranslations('Auth.Login');
  const tc = useTranslations('Auth.common');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    remember_me: false,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const { setCurrentUser } = useAppContext();
  const router = useRouter();
  
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  useForm<LoginFormData>({ resolver: yupResolver(LoginSchema) as Resolver<LoginFormData>, defaultValues: formData });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await validateForm(LoginSchema, formData, setValidationErrors);
    if (!isValid) return;

    try {
        setLoading(true);
        const response = await apiCall({
        path: routes.api.auth.login,
        method: "POST",
        isProtected: false,
        data: {...formData},
        base: true,
      })
      
      if (response.status == 200) {
        setCurrentUser(response.data.user);
        await setTokens(
          response.data.access,
          response.data.refresh,
          response.data.user.role,
          formData.remember_me ?? false
        )
        toast.success(t('success'));
        if (response.data.user.role === "customer") {
          await router.push(routes.ui.userDashboard);
        } else if (response.data.user.role === "workshop_owner") {
          await router.push(routes.ui.garageDashboard);
        } else if (response.data.user.role === "admin"){
          await router.push(routes.ui.adminDashboard);
        }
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
    const { name, type, checked, value } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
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
          <label htmlFor="password" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('password')}</label>
          <Input
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={t('password')}
            className={showPassword ? "font-Urbanist" : "font-Poppins"}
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
          <div className="flex items-center justify-between mt-1">
            <CheckboxWithLabel
              id="remember_me"
              name="remember_me"
              checked={formData.remember_me || false}
              onChange={handleChange}
              error={validationErrors.remember_me}
              label= {t('rememberMe')}
            />
          <p className="hover:cursor-pointer text-Primary hover:underline text-sm" onClick={onForgetPass}>{t('forgotPassword')}</p>
          </div><Button type="submit" disabled={loading} className="w-full mt-5 text-white flex justify-center gap-x-2">{t('submit')}{loading && <Spinner/>}</Button>
        </form>
        <>
          <div className="flex items-center pt-11 gap-8 w-full">
            <div className="flex-grow h-px bg-Silver" />
            <span className="text-base font-normal text-DarkSilver">{t('orContinueWith')}</span>
            <div className="flex-grow h-px bg-Silver" />
          </div>
          <div className="pt-4 flex justify-center space-x-4">
            <div className="bg-white rounded-sm h-16 w-32 flex items-center justify-center">
              <Image src="/assets/authentication/google.svg" alt="google logo" width={36} height={36}/>
            </div>
            <div className="bg-white rounded-sm h-16 w-32 flex items-center justify-center">
              <Image src="/assets/authentication/fb.svg" alt="google logo" width={15} height={35}/>
            </div>
            <div className="bg-white rounded-sm h-16 w-32 flex items-center justify-center">
              <Image src="/assets/authentication/apple.svg" alt="google logo" width={36} height={36}/>
            </div>
          </div>
        </>
        <div className="flex justify-center w-full font-normal text-base text-DimGray pt-2">
          <p>{t('dontHaveAccount')}&nbsp;</p>
          <button className="font-semibold text-Primary hover:cursor-pointer" onClick={onSignup}>{t('signup')}</button>
        </div>
      </div>
    </div>
  );
}
