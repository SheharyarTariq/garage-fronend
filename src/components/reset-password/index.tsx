'use client';
import { Eye, EyeOff } from "lucide-react";
import Button from "../common/user/button";
import Spinner from "../common/user/spinner";
import apiCall from "@/lib/utils/api-call";
import axios from "axios";
import { useEffect, useState } from "react";
import { routes } from "@/lib/utils/routes";
import { toast } from "react-hot-toast";
import { validateForm } from "@/lib/services/yup-errors";
import Input from "@/components/common/Input";
import { useRouter } from "next/navigation";
import * as Yup from 'yup';
import { useTranslations } from 'next-intl';

interface ResetPasswordFormData {
  password: string;
  password_confirmation: string;
}

const ResetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters long"),
  password_confirmation: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref('password')], "Passwords must match"),
});

const ResetPassword: React.FC<{ id: string, token: string }> = ({ id, token }) => {
  const router = useRouter();
  const t = useTranslations('Auth.ResetPassword');
  const tc = useTranslations('Auth.common');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<ResetPasswordFormData>({
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!token || !id) {
      toast.error(t('invalidLink'));
      router.push(routes.ui.root);
    }
  }, [token, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = await validateForm(ResetPasswordSchema, formData, setValidationErrors);
    if (!isValid) return;

    try {
      setLoading(true);
      const response = await apiCall({
        path: routes.api.auth.newPassword( id, token ),
        method: "POST",
        isProtected: false,
        data: { ...formData},
        base: true,
      })

      if (response.status === 200) {
        toast.success(t('success'));
        router.push(routes.ui.root);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        const errorMessage = String(Object.values(error?.response?.data)[0]) || tc('somethingWentWrong')
        toast.error(errorMessage);
      } else {
        toast.error(tc('unexpectedError'));
        console.log("Unexpected error", error);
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
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="relative z-10 bg-OffWhite sm:rounded-2xl p-11 w-full sm:max-w-lg h-screen sm:h-auto overflow-y-auto mx-0 sm:mx-5 shadow-lg">
        <h2 className="text-DullBlack font-bold text-3xl text-center">{t('title')}</h2>
        <p className="pt-[5px] font-normal text-DarkGray text-lg text-center">{t('subtitle')}</p>
        <form onSubmit={handleSubmit} className="flex flex-col pt-3">
          <label htmlFor="password" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('newPassword')}</label>
          <div className="relative">
            <Input type={showPassword ? "text" : "password"} className={showPassword ? "font-Urbanist" : "font-Poppins"} name="password" value={formData.password} onChange={handleChange} placeholder={t('newPassword')} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
          {validationErrors?.password && (<p className="text-red-500 text-xs mt-1">{validationErrors.password}</p>)}

          <label htmlFor="password_confirmation" className="font-Urbanist font-normal text-base text-LightGray pt-5">{t('confirmNewPassword')}</label>
          <div className="relative">
            <Input type={showConfirmPassword ? "text" : "password"} name="password_confirmation" value={formData.password_confirmation} onChange={handleChange} placeholder={t('confirmNewPassword')} />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500">
              {showConfirmPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
          {validationErrors?.password_confirmation && (<p className="text-red-500 text-xs mt-1">{validationErrors.password_confirmation}</p>)}

          <Button type="submit" disabled={loading} className="w-full mt-7 text-white flex justify-center gap-x-2">{t('submit')}{loading && <Spinner />}</Button>
        </form>
        <div className="flex justify-center w-full font-normal text-base text-DimGray pt-4">
          <button className="font-semibold text-Primary hover:cursor-pointer" onClick={() => router.push(routes.ui.root)}>
            {t('back')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword