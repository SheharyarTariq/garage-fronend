
export interface LoginModalProps {
  onClose: () => void;
  onSignup: () => void;
  onForgetPass?: () => void;
}

export interface LoginFormData {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface ForgetPasswordFormData {
  email: string;
}

export interface SignupModalProps {
  onClose: () => void;
  onLogin: () => void;
}

export interface SignupFormData {
  first_name?: string;
  last_name?: string;
  username: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone?: string;
  country: string;
  role: string;
  accept_terms?: boolean;
}
