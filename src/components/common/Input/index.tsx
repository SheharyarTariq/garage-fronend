import React from 'react';
import { InputProps } from '../types';
import { twMerge } from 'tailwind-merge';

const Input: React.FC<InputProps> = ({
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  min,
  readOnly,
  className,
  icon,
}) => {
  return (
    <div className="relative w-full">
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        required={required}
        readOnly={readOnly}
              className={twMerge(
        "border border-Silver mt-2 py-[14px] pl-5 font-normal text-base font-Urbanist rounded-[10px] placeholder:text-LightGray outline-none w-full",
        className
      )}
      />
      {icon && (
        <span className="absolute right-4 translate-y-5 text-LightGray">
          {icon}
        </span>
      )}
    </div>
  );
};

export default Input;
