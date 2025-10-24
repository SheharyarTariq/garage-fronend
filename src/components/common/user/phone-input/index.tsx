import React from 'react';
import 'react-international-phone/style.css';
import { PhoneInput } from 'react-international-phone';
import { PhoneNumberInputProps } from '../../types';

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({ phoneNumber, onChange }) => {

  return (
      <PhoneInput
        value={phoneNumber}
        onChange={onChange}
        defaultCountry="es"
        forceDialCode={false} 
      />
  );
}

export default PhoneNumberInput;