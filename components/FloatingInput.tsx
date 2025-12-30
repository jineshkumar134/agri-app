
import React from 'react';

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
}

const FloatingInput: React.FC<FloatingInputProps> = ({ label, id, icon, ...props }) => {
  return (
    <div className="relative w-full">
      {icon && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          {icon}
        </div>
      )}
      <input
        {...props}
        id={id}
        placeholder=" "
        className="block w-full px-4 pt-6 pb-2 text-slate-900 bg-white border border-slate-300 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-opacity-20 focus:ring-slate-400 focus:border-slate-500 peer transition-all duration-200 font-medium"
      />
      <label
        htmlFor={id}
        className="absolute text-sm text-slate-500 duration-200 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4 cursor-text font-semibold"
      >
        {label}
      </label>
    </div>
  );
};

export default FloatingInput;
