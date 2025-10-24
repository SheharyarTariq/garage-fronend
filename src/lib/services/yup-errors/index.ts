import { ValidationError } from 'yup';
import * as yup from 'yup';

export function parseYupErrors(error: unknown): Record<string, string> {
  if (error instanceof ValidationError) {
    return error.inner.reduce((acc: Record<string, string>, curr) => {
      if (curr.path) acc[curr.path] = curr.message;
      return acc;
    }, {});
  }
  return {};
}

export async function validateForm<T extends yup.Maybe<yup.AnyObject>>(
  schema: yup.ObjectSchema<T>,
  values: T,
  setErrors: (e: Record<string, string>) => void
){
  return schema
    .validate(values, { abortEarly: false })
    .then(() => true)
    .catch((err) => {
      const errors = parseYupErrors(err);
      setErrors(errors);
      return false;
    });
}