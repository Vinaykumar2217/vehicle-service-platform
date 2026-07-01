import React from 'react';

interface FormInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  icon?: string;
  showToggle?: boolean;
  onToggle?: () => void;
  isVisible?: boolean;
}

export default function FormInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon,
  showToggle,
  onToggle,
  isVisible,
}: FormInputProps) {
  const inputType =
    type === 'password'
      ? showToggle && isVisible
        ? 'text'
        : 'password'
      : type;

  return (
    <div className="mb-5">
      <label className="block text-white font-semibold mb-2">{icon} {label}</label>
      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full bg-white/10 border rounded-xl px-4 py-3 text-white placeholder-white/40 transition focus:outline-none ${
            error
              ? 'border-red-400/50 focus:border-red-400'
              : 'border-white/20 focus:border-sky-400'
          }`}
        />
        {showToggle && type === 'password' && (
          <button
            type="button"
            onClick={onToggle}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition"
          >
            {isVisible ? '👁️' : '👁️‍🗨️'}
          </button>
        )}
      </div>
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
}
