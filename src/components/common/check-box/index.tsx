// components/common/CheckboxWithLabel.tsx
"use client";

import React from "react";

interface CheckboxWithLabelProps {
  id: string;
  name: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: React.ReactNode; // allows text + links
  error?: string;
  disabled?: boolean;
}

const CheckboxWithLabel: React.FC<CheckboxWithLabelProps> = ({
  id,
  name,
  checked,
  onChange,
  label,
  error,
  disabled
}) => {
  return (
    <div className="">
      <label htmlFor={id} className="flex items-center cursor-pointer">
        <input
          id={id}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="
            h-4 w-4 rounded border border-Silver 
            appearance-none cursor-pointer 
            checked:bg-Primary checked:border-Primary
            checked:[&:after]:content-['✔'] 
            checked:[&:after]:text-white 
            checked:[&:after]:flex checked:[&:after]:items-center checked:[&:after]:justify-center
            checked:[&:after]:text-xs shrink-0"
        />
        <span className="pl-2 text-sm text-DimGray truncate">{label}</span>
      </label>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default CheckboxWithLabel;
