'use client';
import GoogleMapsProvider from "@/lib/utils/providers/google-maps-provider";
import Map from "@/components/common/Map";
import apiCall from "@/lib/utils/api-call";
import Image from "next/image";
import toast from "react-hot-toast";
import Select from 'react-select';
import PhoneNumberInput from "@/components/common/user/phone-input";
import Button from "@/components/common/user/button";
import dynamic from 'next/dynamic';
import Input from "@/components/common/Input";
import Link from "next/link";
import DeleteModal from "../delete-modal";
import CheckboxWithLabel from '../check-box';
import axios, { AxiosError } from "axios";
import BusinessHours, { Day, defaultDays, generateOpeningHours } from './business-hours';
import { validateForm } from "@/lib/services/yup-errors";
import { routes } from "@/lib/utils/routes";
import { ServiceDetail } from "@/lib/types/common";
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from "react";
import { useAppContext } from "@/lib/utils/providers/app-context";
import { universalGarageStyles } from "@/lib/utils/select-style";
import { OptionType, Location, PostGarageFormProps, PostGarageProps } from "@/components/common/types";
import { ArrowLeft } from "lucide-react";
import { initialPostGarageData } from "../constants";
import { getGarageSchema } from "../schema";
import { useTranslations } from 'next-intl';
import { getServiceTranslationKey } from '@/lib/utils/service-translations';

const TinyEditor = dynamic(() => import('@/components/common/tiny-editor'), {
  ssr: false,
});

interface ExistingImages {
  id: number;
  url: string;
}

const PostGarage: React.FC<PostGarageProps> = ({ garageToEdit, isAdmin=false }) => {
  const router = useRouter();
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const { setHeaderTitle } = useAppContext();
  const tServices = useTranslations('Services');
  const t = useTranslations('PostGarage');
  const [loading, setLoading] = useState(false);
  const [availableServices, setAvailableServices] = useState<ServiceDetail[]>();
  const [existingImages, setExistingImages] = useState<ExistingImages[]>([]);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState<PostGarageFormProps>(initialPostGarageData);
  const [imageDelete, setImageDelete] = useState<ExistingImages | null>(null);
  const [businessHours, setBusinessHours] = useState<Day[]>(defaultDays);
  const [vehicleMakeOptions, setVehicleMakeOptions] = useState<OptionType[]>([]);

useEffect(() => {
  if (garageToEdit) {
    const locationFromEdit = garageToEdit.location ? {
      ...garageToEdit.location,
      latitude:
        typeof garageToEdit.location.latitude === 'number'
          ? garageToEdit.location.latitude
          : Number(garageToEdit.location.latitude) || NaN,
      longitude:
        typeof garageToEdit.location.longitude === 'number'
          ? garageToEdit.location.longitude
          : Number(garageToEdit.location.longitude) || NaN,
    } : {
      address: '',
      city: '',
      state: '',
      postal_code: '',
      latitude: NaN,
      longitude: NaN,
    };

    setFormData({
      name: garageToEdit.name || '',
      type: garageToEdit.type || '',
      phone_number: garageToEdit.phone_number || '',
      whatsapp_number: garageToEdit.whatsapp_number || '',
      email: garageToEdit.email || '',
      tax_number: garageToEdit.tax_number || '',
      location: locationFromEdit,
      opening_hours: garageToEdit.opening_hours || [],
      description: garageToEdit.description || '',
      highlights: garageToEdit.highlights || '',
      is_universal: garageToEdit.is_universal ?? true,
      vehicle_makes: garageToEdit.vehicle_makes || [],
      services: garageToEdit.services?.map(s => ({
        service: s.service_id,
        is_highlight: s.is_highlight,
      })) || [],
      images: [],
    });

    setExistingImages(
      garageToEdit.images_details.map((img: { id: number; image: string }) => ({
        id: img.id,
        url: img.image,
      }))
    );

    if (garageToEdit.opening_hours && garageToEdit.opening_hours.length > 0) {
      const newBusinessHours = defaultDays.map((day, index) => {
        const apiDays = garageToEdit.opening_hours.filter(h => h.day_of_week === index);
        if (apiDays.length > 0) {
          const is24 = apiDays.some(h => h.start_time === '00:00' && h.end_time === '23:59');
          if (is24) {
            return {
              ...day,
              enabled: true,
              openTime: '00:00',
              closeTime: '23:59',
              is24Hours: true,
              hasSecondTimeSlot: false,
              secondTimeSlotStart: day.secondTimeSlotStart,
              secondTimeSlotEnd: day.secondTimeSlotEnd,
            };
          } else if (apiDays.length === 2) {
            const [firstShift, secondShift] = apiDays;
            return {
              ...day,
              enabled: true,
              openTime: firstShift.start_time,
              closeTime: firstShift.end_time,
              secondTimeSlotStart: secondShift.start_time,
              secondTimeSlotEnd: secondShift.end_time,
              is24Hours: false,
              hasSecondTimeSlot: true,
            };
          } else {
            return {
              ...day,
              enabled: true,
              openTime: apiDays[0].start_time,
              closeTime: apiDays[0].end_time,
              is24Hours: false,
              hasSecondTimeSlot: false,
              secondTimeSlotStart: day.secondTimeSlotStart,
              secondTimeSlotEnd: day.secondTimeSlotEnd,
            };
          }
        }
        return day;
      });
      setBusinessHours(newBusinessHours);
    }
  }
}, [garageToEdit]);
  const getServics = async () => {
    try {
      setLoading(true);
      const response = await apiCall({
        path: routes.api.auth.services,
        method: "GET",
        isProtected: false,
      });
      if (response.status === 200) {
        setAvailableServices(response.data as ServiceDetail[]);
      }
    } catch (error: unknown) {
      console.error("error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setHeaderTitle(garageToEdit ? t('headerEdit') : t('headerAdd'));
    getServics();
  }, [garageToEdit, setHeaderTitle, t]);

  const handleFileChange = (files: FileList) => {
    const newFiles = Array.from(files).filter(file => {
      const isImage = file.type.match('image.*');
      const isValidSize = file.size <= 10 * 1024 * 1024;
      if (!isImage) {
        toast.error(t('imageOnly'));
      } else if (!isValidSize) {
        toast.error(t('fileTooLarge'));
      }
      return isImage && isValidSize;
    });
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...newFiles]
    }));
    if (validationErrors['images']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['images'];
        return updatedErrors;
      });
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const dt = e.dataTransfer;
    handleFileChange(dt.files);
    if (validationErrors['images']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['images'];
        return updatedErrors;
      });
    }
  };

  const handleRemoveImage = (fileToRemove: File) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(file => file !== fileToRemove)
    }));
  };

  const handleDeleteImage =async () =>{
    try {
      const response = await apiCall({
        path: routes.api.auth.deleteGarageImage(Number(garageToEdit?.id), Number(imageDelete?.id)),
        method: "DELETE",
        isProtected: true,
      });

      if (response.status == 204) {
        setExistingImages((prev) =>
          prev.filter((img) => img?.id !== imageDelete?.id)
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

  const isValid = await validateForm(getGarageSchema(!!garageToEdit), formData, setValidationErrors);

  if (!isValid) {
    toast.error(t('fixErrors'));
    setLoading(false);
    return;
  }

  try {
    const formDataToSubmit = new FormData();

    const openingHoursPayload = generateOpeningHours(businessHours);
    formDataToSubmit.append('opening_hours_data', JSON.stringify(openingHoursPayload));

    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'opening_hours' || key === 'images') {
      } else if (key === 'location' && value) {
        const location = value as Record<string, string | number>;
        Object.entries(location).forEach(([locKey, locValue]) => {
          if (locValue !== null && locValue !== undefined) {
            formDataToSubmit.append(`location.${locKey}`, locValue.toString());
          }
        });
      } else if (key === 'vehicle_makes') {
        (value as number[]).forEach((makeId) => {
          formDataToSubmit.append('vehicle_makes', makeId.toString());
        });
      } else if (key === 'services') {
        formDataToSubmit.append('services_data', JSON.stringify(value));
      } else {
        formDataToSubmit.append(key, value as string);
      }
    });

    if (formData.images) {
      formData.images.forEach(file => {
        formDataToSubmit.append('images', file);
      });
    }

    const response = await apiCall({
      path: garageToEdit ? `${routes.api.auth.garageList}${garageToEdit.id}/` : routes.api.auth.garageList,
      method: garageToEdit ? 'PUT' : 'POST',
      data: formDataToSubmit,
      isProtected: true,
    });

    if (response.status === 201 || response.status === 200) {
      toast.success(response.status === 201 ? t('addedSuccess') : t('updatedSuccess'));
      setFormData(initialPostGarageData);
      setBusinessHours(defaultDays);
      setExistingImages([]);
      if (isAdmin) {
        router.push(routes.ui.adminDashboard);
      } else {
        router.push(routes.ui.garageDashboard);
      }
    }
  } catch (err) {
    const error = err as AxiosError;
    console.log("Full error response:", error.response);
    if (axios.isAxiosError(error) && error.response?.data) {
      const errorMessage = String(Object.values(error.response.data)[0]) || t('somethingWrong');
      toast.error(errorMessage);
    } else {
      toast.error(t('unexpectedError'));
      console.log('Unexpected error:', error);
    }
  } finally {
    setLoading(false);
  }
};

  const toggleServiceSelection = (serviceId: number) => {
    const service = availableServices?.find(s => s.id === serviceId);
    if (!service) return;

    setFormData(prev => {
      const isSelected = prev.services?.some(s => s.service === serviceId);
      if (isSelected) {
        return { ...prev, services: prev.services.filter(s => s.service !== serviceId) };
      }
      const newService = { service: service.id, is_highlight: false };
      return { ...prev, services: [...(prev.services || []), newService] };
    });
    if (validationErrors['services']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['services'];
        return updatedErrors;
      });
    }
  };

  const handleHighlightToggle = (serviceId: number) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.map(s =>
        s.service === serviceId ? { ...s, is_highlight: !s.is_highlight } : s
      ),
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (validationErrors[name]) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors[name];
        return updatedErrors;
      });
    }
  };

  const handlePhoneChange = (value: string) => {
    setFormData((prev) => ({ ...prev, phone_number: value }));
    if (validationErrors['phone_number']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['phone_number'];
        return updatedErrors;
      });
    }
  };

    const handleWhatsappChange = (value: string) => {
      const normalized = !value || value === "+34"
      ? ""
      : value;
    setFormData((prev) => ({ ...prev, whatsapp_number: normalized }));
    if (validationErrors['whatapp_number']) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors['whatsapp_number'];
        return updatedErrors;
      });
    }
  };

    const handleGarageType = (is_universal: boolean) => {
    setFormData((prev) => ({ ...prev, is_universal }));
  };

  const handleEditorChange = (fieldName: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value,
    }));
    if (validationErrors[fieldName]) {
      setValidationErrors((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        delete updatedErrors[fieldName];
        return updatedErrors;
      });
    }
  };

  const getVehicleMakes = async () => {
    try {
      const response = await apiCall({
        path: routes.api.auth.vehicleMake(''),
        method: "GET",
        isProtected: false,
      });
      if (response.status === 200) {
        const makes = response.data.map((make: { id: number; name: string }) => ({
          value: make.id,
          label: make.name,
        }));
        setVehicleMakeOptions(makes);
      }
    } catch (error) {
      console.error("Error fetching vehicle makes", error);
    }
  };

  useEffect(() => {
    if (formData.is_universal) {
      getVehicleMakes();
    }
  }, [formData.is_universal]);

  const handleVehicleMakesChange = (selected:readonly OptionType[] | null) => {
    setFormData((prev) => ({
      ...prev,
      vehicle_makes: selected ? selected.map((opt) => Number(opt.value)) : [],
    }));
  };

  return (
    <div className="p-6">
      <form className="flex flex-col w-full gap-6" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          {isAdmin && <Link href={routes.ui.adminDashboard} className="font-Urbanist font-normal text-base text-LightGray flex items-center"><ArrowLeft className="w-5 h-5" />&nbsp;{t('back')}</Link>} 
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('garageInformation')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('garageName')}</label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t('garageNamePlaceholder')}
              />
              {validationErrors.name && (<p className="text-red-500 text-sm mt-1">{validationErrors.name}</p>)}
            </div>
            <div className="flex flex-col">
              <label htmlFor="email" className="font-Urbanist font-normal text-base text-LightGray">{t('email')}</label>
              <Input
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t('emailPlaceholder')}
              />
              {validationErrors.email && (<p className="text-red-500 font-Urbanist text-sm mt-1">{validationErrors.email}</p>)}          
            </div>
            <div className="flex flex-col">
              <label htmlFor="phone" className="font-Urbanist font-normal text-base text-LightGray mb-2">{t('phone')}</label>
              <PhoneNumberInput phoneNumber={formData.phone_number} onChange={handlePhoneChange}/>  
              {validationErrors.phone_number && (<p className="text-red-500 text-sm mt-1">{validationErrors.phone_number}</p>)} 
            </div>
            <div className="flex flex-col">
              <label htmlFor="whatsapp" className="font-Urbanist font-normal text-base text-LightGray mb-2">{t('whatsapp')}</label>
              <PhoneNumberInput phoneNumber={formData.whatsapp_number} onChange={handleWhatsappChange}/>  
              {validationErrors.whatsapp_number && (<p className="text-red-500 text-sm mt-1">{validationErrors.whatsapp_number}</p>)} 
            </div>

            <div className="flex flex-col">
              <label htmlFor="tax_number" className="font-Urbanist font-normal text-base text-LightGray">{t('taxNumber')}</label>
              <Input
                name="tax_number"
                value={formData.tax_number}
                onChange={handleInputChange}
                placeholder={t('taxNumberPlaceholder')}
              />
              {validationErrors.tax_number && (<p className="text-red-500 text-sm mt-1">{validationErrors.tax_number}</p>)}          
            </div>
          </div>
        </div>
        <div>
          <GoogleMapsProvider>
            <Map onLocationChange={(location) => setFormData(prev => ({ ...prev, location }))} initialLocation={garageToEdit?.location as Location} error={validationErrors["location"]} setValidationErrors={setValidationErrors}
              fieldErrors={{
                city: validationErrors["location.city"],
                state: validationErrors["location.state"],
                postal_code: validationErrors["location.postal_code"],
                latitude: validationErrors["location.latitude"],
                longitude: validationErrors["location.longitude"],
                address: validationErrors["location.address"]
              }}/>
          </GoogleMapsProvider>
        </div>
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('workingHoursBrand')}</h2>

          <div className="grid grid-cols-1 md:col-span-2">
            <BusinessHours days={businessHours} setDays={setBusinessHours} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">            
            <div className="flex flex-col w-full col-span-1">
              <label htmlFor="" className="font-Urbanist font-normal text-base text-LightGray">{t('carBrands')}</label>
              <div className="flex space-x-6">        
                <label className="relative flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="is_universal"
                    value="true"
                    checked={formData.is_universal === true}
                    onChange={() => handleGarageType(true)}
                    className="peer h-5 w-5 mt-2 appearance-none rounded-full border-2 border-Silver checked:border-Primary"
                  />
                  <span className="absolute bg-Primary w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 left-1 mt-2" />
                  <span className="flex ml-2 mt-2 text-gray-800"><span>{t('allCarBrands').split(' ')[0]}</span> <span className="lg:flex hidden">&nbsp;{t('allCarBrands').split(' ').slice(1).join(' ')}</span></span>
                </label>           
                <label className="relative flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="is_universal"
                    value="false"
                    checked={formData.is_universal === false}
                    onChange={() => handleGarageType(false)}
                    className="peer h-5 w-5 appearance-none mt-2 rounded-full border-2 border-Silver checked:border-Primary"
                  />
                  <span className="absolute bg-Primary w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 left-1 mt-2" />
                  <span className="flex ml-2 text-gray-800 mt-2"><span>{t('selectiveCarBrands').split(' ')[0]}</span> <span className="lg:flex hidden">&nbsp;{t('selectiveCarBrands').split(' ').slice(1).join(' ')}</span></span>
                </label>
              </div>
            </div>
            {!formData.is_universal && (
              <div className="flex flex-col mt-4">
                <label className="font-Urbanist font-normal text-base text-LightGray">{t('selectCarBrands')}</label>
                <div className="border flex items-center w-full border-Silver mt-2 h-[54px] pl-2 font-normal text-sm font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none">
                  <Select
                    isMulti
                    value={vehicleMakeOptions.filter((opt) =>
                      formData.vehicle_makes?.includes(Number(opt.value))
                    )}
                    onChange={handleVehicleMakesChange}
                    options={vehicleMakeOptions}
                    isClearable={false}
                    styles={universalGarageStyles}
                    placeholder={t('selectVehicleMakes')}
                  />
                </div>
                {validationErrors.vehicle_makes && (
                  <p className="text-red-500 text-sm mt-1">{validationErrors.vehicle_makes}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* TinyMC */}
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">         
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('descriptionSection')}</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="lg:col-span-2 col-span-3">
              <h3 className="text-xl font-medium text-gray-900 pb-1">{t('aboutTheGarage')}</h3>
              <TinyEditor value={formData.description} onChange={(value:string) => handleEditorChange('description', value)}/>
              {validationErrors.description && (<p className="text-red-500 text-sm mt-1">{validationErrors.description}</p>)}
              <div className="mt-4">
                <h2 className="text-lg font-semibold">{t('aboutPreview')}</h2>
                <div dangerouslySetInnerHTML={{ __html: formData.description }} />
              </div>
              
            </div>
            <div className="lg:col-span-1 col-span-3">
              <h3 className="text-xl font-medium text-gray-900 pb-1">{t('garageHighlights')}</h3>
              <TinyEditor value={formData.highlights} onChange={(value:string) => handleEditorChange('highlights', value)}/>
              {validationErrors.highlights && (<p className="text-red-500 text-sm mt-1">{validationErrors.highlights}</p>)}
              <div className="mt-4">
                <h2 className="text-lg font-semibold">{t('highlightsPreview')}</h2>
                <div dangerouslySetInnerHTML={{ __html: formData.highlights }} />
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('servicesOffered')}</h2>
          <p className="text-sm text-gray-500">{t('servicesHelp')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {availableServices &&
              availableServices.map((service,index) => (
                <div
                  key={index}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer group
                    ${formData.services?.some(s => s.service === service.id)
                      ? 'border-Primary bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-Primary/50'}`}
                  onClick={() => toggleServiceSelection(service.id)}
                >
                  <div className="absolute top-3 right-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors
                        ${formData.services?.some(s => s.service === service.id)
                          ? 'bg-Primary'
                          : 'bg-white border-2 border-gray-300 group-hover:border-blue-300'}`}
                    >
                      {formData.services?.some(s => s.service === service.id) && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={service.image ? service.image : '/assets/common/services.png'}
                        alt={service.name}
                        className="w-full h-full object-cover"
                        width={96}
                        height={96}
                        onError={(e) => {
                          e.currentTarget.src = 'https://via.placeholder.com/80';
                        }}
                      />
                    </div>
                    <div className="flex flex-col min-w-0 gap-1">
                      <h4 className="font-semibold font-QuicksandBold text-gray-800 truncate">{tServices(getServiceTranslationKey(service.name))}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2" title={service.description}>
                        {service.description}
                      </p>
                      <div className="w-fit">
                        <span className="flex justify-end z-10" onClick={(e) => e.stopPropagation()}>
                          <CheckboxWithLabel
                            id={`${String(service.id)}-highlight`}
                            name={`${String(service.id)}-highlight`}
                            checked={formData.services?.find(s => s.service === service.id)?.is_highlight ?? false}
                            onChange={() => handleHighlightToggle(service.id)}
                            disabled={!formData.services?.some(s => s.service === service.id)}
                            label={t('highlight')}
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          {validationErrors.services && (<p className="text-red-500 text-sm mt-1">{validationErrors.services}</p>)}
        </div>

        {/* Images */}
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg shadow">
          <h2 className="flex text-CharcoalBlue font-semibold text-2xl">{t('garageImages')}</h2>
          <input type="file" ref={imageInputRef} accept="image/*" multiple className="hidden" onChange={(e) => {
            if (e.target.files) {
              handleFileChange(e.target.files);
              e.target.value = '';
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
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p className="text-lg font-medium">{t('dragDropImages')}</p>
                <p className="text-sm text-gray-500">{t('or')}</p>
                <Button
                  type="button"
                  className="text-white hover:bg-Primary/95 transition-colors"
                >
                  {t('selectImages')}
                </Button>
                <p className="text-sm text-gray-500 mt-2">{t('supportsImages')}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {formData.images.map((file, index) => (
                <div key={index} className="image-preview relative">
                  <div className="relative w-full h-40">
                    <Image src={URL.createObjectURL(file)} fill className="object-cover rounded-lg" alt="Preview"/>
                  </div>
                  <div className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity"
                    onClick={() => handleRemoveImage(file)}>
                    &times;
                  </div>
                </div>
              ))}
              {formData.images.length<=0 && existingImages.map((image, index) => (
                <div key={index} className="image-preview relative ">
                  <div className="relative w-full h-40">
                    <Image src={image.url} fill className="object-cover rounded-lg" alt={`Existing ${index}`} />
                  </div>
                  <div className="remove-btn absolute top-0 right-0 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity" 
                  onClick={() => setImageDelete(image)}>
                    &times;
                  </div>
                  {imageDelete?.id === image.id && (
                    <DeleteModal
                      onClose={() => setImageDelete(null)}
                      onConfirm={() => {handleDeleteImage(); setImageDelete(null);}}
                    />)
                  }  
                </div>
              ))}
            </div>
            {validationErrors.images && (<p className="text-red-500 text-sm mt-1">{validationErrors.images}</p>)}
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

export default PostGarage;
