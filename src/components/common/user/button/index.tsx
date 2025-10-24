import React from 'react';
import { twMerge } from 'tailwind-merge';
import { ButtonProps } from '../../types';

const Button: React.FC<ButtonProps> = ({ className, onClick, children, type, disabled }) => {
  return (
    <button
      className={twMerge(
      "bg-Primary rounded-[10px] text-base py-3 px-10 font-Urbanist font-medium hover:cursor-pointer",
        className
      )}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
