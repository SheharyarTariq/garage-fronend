import * as yup from 'yup';

export const getGarageSchema = (isEdit: boolean) =>yup.object({
  name: yup.string().required('Workshop name is required'),
  // type: yup.string().required('Workshop type is required'),
  phone_number: yup.string().required('Phone number is required'),
  whatsapp_number: yup.string(),
  email: yup.string().email('Invalid email').required('Email is required'),
  tax_number: yup.string().required('Tax number is required'),
  description: yup.string().required('Description is required'),
  highlights: yup.string().required('Garage highlight is required'),
  location: yup.object({
    address: yup.string().required('Address is required, please selete through map'),
    city: yup.string(),
    state: yup.string(),
    postal_code: yup.string(),
    latitude: yup
      .number()
      .nullable()
      .transform((value, originalValue) =>
        originalValue === '' || originalValue === null ? null : Number(originalValue)
      )
      .typeError("Latitude must be a number, please selete through map")
      .required("Latitude is required, please selete through map"),
    longitude: yup
      .number()
      .nullable()
      .transform((value, originalValue) =>
        originalValue === '' || originalValue === null ? null : Number(originalValue)
      )
      .typeError("Longitude must be a number, please selete through map")
      .required("Longitude is required, please selete through map"),
  }),
  is_universal: yup.boolean(),
  vehicle_makes: yup.array().of(yup.number().defined()).when("is_universal", {is: false,then: (schema) =>
      schema.min(1, "At least one vehicle make must be selected"),
    otherwise: (schema) => schema.optional(),
  }),
  services: yup.array()
        .of(
          yup.object().shape({
            service: yup.number().required('Service ID is required'),
            is_highlight: yup.boolean().required(),
          })
        )
        .min(1, 'At least one service is required')
        .required('Services are required'),

  images: isEdit
      ? yup.array().of(yup.mixed<File>()).optional()
      : yup.array().of(yup.mixed<File>()).min(1, 'At least one image is required'),
});

export const ProfileSchema = yup.object().shape({
  first_name: yup.string(),
  last_name: yup.string(),
  username: yup.string().required("Username is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
  country: yup.string().required("Country is required"),
});

export const getVehicleSchema = () =>
  yup.object().shape({
    vin: yup.string().required("VIN is required").min(17,"VIN must be 17 characters long").max(17,"VIN must be 17 characters long"),
    type: yup.string().required("Vehicle type is required"),
    make: yup.string().required("Brand is required"),
    model: yup.string().required("Model is required"),
    year: yup.string().required("Year is required"),
    license_plate: yup.string().required("Plate number is required"),
    color: yup.string(),
    energy_kw: yup.number().nullable()//.typeError("Energy must be a number").min(0.1, 'Engine power must be a greater than 0')
      .transform((value, originalValue) => (originalValue === "" ? undefined : value)).min(0, "Energy must not be negative"),
      // .required("Engine power is required"),
    cylinder_capacity: yup.number().nullable()
      //.typeError("cylinder_capacity must be a number").min(0.1, 'Cylinder capacity must be a greater than 0')
      .transform((value, originalValue) => (originalValue === "" ? undefined : value)).min(0, "Energy must not be negative"),
      // .required("Cylinder capacity is required"),
    images: yup
      .mixed().notRequired()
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