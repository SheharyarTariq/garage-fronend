import * as yup from "yup";

export const LoginSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
});

export const ForgetPasswordSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

export const SignupSchema = yup.object().shape({
  first_name: yup.string(),
  last_name: yup.string(),
  username: yup.string().required("Username is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
  password_confirmation: yup.string().required("Confirm password is required").oneOf([yup.ref("password")], "Passwords must match"),
  phone: yup.string().min(10, "Phone number must be at least 10 digits").required("Phone is required"),
  country: yup.string().required("Country is required"),
  role: yup.string().required("Role is required"),
  accept_terms: yup
    .boolean()
    .oneOf([true], 'You must accept the Terms & Conditions and Disclaimer'),
});
