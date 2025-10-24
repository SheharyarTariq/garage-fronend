import * as yup from 'yup';

export const AdSchema = (isEdit: boolean) =>
  yup.object({
    title: yup.string().required('AD title is required'),
    duration_in_days: yup
      .number()
      .typeError('Must be a number')
      .required('Days are required')
      .min(1, 'Duration must be at least 1 day'),
    description: yup.string(),
    country: yup.string().required('Country is required'),
    image: isEdit
      ? yup.mixed<File>().nullable().optional()
      : yup.mixed<File>().required('Image is required'),
  });