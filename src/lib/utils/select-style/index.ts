import { CityOption, OptionType } from "@/components/common/types";
import {StylesConfig} from "react-select";
import {ServiceDetail} from "@/lib/types/common"

export const customStyles: StylesConfig<OptionType, false> = {
  control: (base) => ({
    ...base,
    border: 'none',
    boxShadow: 'none',
    backgroundColor: 'transparent',
    padding: 0,
    minHeight: 'unset',
  }),
  dropdownIndicator: () => ({ display: 'none' }),
  indicatorSeparator: () => ({ display: 'none' }),
  valueContainer: (base) => ({
    ...base,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: '#9CA3AF',
    fontSize: '16px',
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,
    textAlign: 'center'
  }),
  singleValue: (base) => ({
    ...base,
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,
    textAlign: 'center'
  }),
};

export const customSignupStyles: StylesConfig<OptionType, false> = {
  control: (base) => ({
    ...base,
    border: 'none',
    boxShadow: 'none',
    backgroundColor: 'transparent',
    padding: 0,
    minHeight: 'unset',
  }),
  dropdownIndicator: () => ({ display: 'none' }),
  indicatorSeparator: () => ({ display: 'none' }),
  valueContainer: (base) => ({
    ...base,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: '#8f90a6',
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,              
  }),
  singleValue: (base) => ({
    ...base,
    // color: '#111827',   
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,
  }),
  menu: (base) => ({
    ...base,
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? '#F3F4F6' : 'white', 
    color: '#111827',
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
};

export const customFilterStyles: StylesConfig<ServiceDetail, false> = {
  control: (base) => ({
    ...base,
    border: 'none',
    boxShadow: 'none',
    backgroundColor: 'transparent',
    padding: 0,
    minHeight: 'unset',
  }),
  dropdownIndicator: () => ({ display: 'none' }),
  indicatorSeparator: () => ({ display: 'none' }),
  valueContainer: (base) => ({
    ...base,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: '#8f90a6',
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,              
  }),
  singleValue: (base) => ({
    ...base,
    // color: '#111827',   
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,
  }),
  menu: (base) => ({
    ...base,
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? '#F3F4F6' : 'white', 
    color: '#111827',
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
};

export const customCountryStyles: StylesConfig<CityOption, false> = {
  control: (base) => ({
    ...base,
    border: 'none',
    boxShadow: 'none',
    backgroundColor: 'transparent',
    padding: 0,
    minHeight: 'unset',
  }),
  dropdownIndicator: () => ({ display: 'none' }),
  indicatorSeparator: () => ({ display: 'none' }),
  valueContainer: (base) => ({
    ...base,
    padding: 0,
  }),
  placeholder: (base) => ({
    ...base,
    color: '#8f90a6',
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,              
  }),
  singleValue: (base) => ({
    ...base,
    // color: '#111827',   
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,
  }),
  menu: (base) => ({
    ...base,
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? '#F3F4F6' : 'white', 
    color: '#111827',
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
};

export const universalGarageStyles: StylesConfig<OptionType, true> = {
    container: (base) => ({
    ...base,
    width: '100%',
    // height: '100%'        // 👈 outermost wrapper
  }),
  control: (base) => ({
    ...base,
    border: 'none',
    boxShadow: 'none',
    backgroundColor: 'transparent',
    padding: 0,
    minHeight: 'unset',
    minWidth: '100%',
    width: '100%',
  }),
  dropdownIndicator: () => ({ display: 'none' }),
  indicatorSeparator: () => ({ display: 'none' }),
  valueContainer: (base) => ({
    ...base,
    padding: 0,
    maxHeight: "47px",   // 👈 limit height
    overflowY: "auto", 
    overflow: "hidden",
  }),
  placeholder: (base) => ({
    ...base,
    color: '#8f90a6',
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,              
  }),
  singleValue: (base) => ({
    ...base,
    // color: '#111827',   
    fontSize: '16px',              
    fontFamily: 'Urbanist, sans-serif',
    fontWeight: 400,
  }),
  menu: (base) => ({
    ...base,
    zIndex: 9999,
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
    width: '100%',
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 9999,
    width: '100%'
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? '#F3F4F6' : 'white', 
    color: '#111827',
    fontFamily: 'Urbanist, sans-serif',
    fontSize: '16px',
  }),
};