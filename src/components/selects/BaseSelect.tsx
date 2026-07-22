// src/components/selects/BaseSelect.tsx

"use client";

import { ChangeEvent } from "react";

interface BaseSelectOption {
  value: number;
  label: string;
}

interface BaseSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  options: BaseSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
  onChange?: (value: number | null) => void;
}

export default function BaseSelect({
  id,
  name,
  value,
  options,
  placeholder = "Sélectionner...",
  disabled = false,
  isLoading = false,
  onChange,
}: BaseSelectProps) {
  const handleChange = (
    event: ChangeEvent<HTMLSelectElement>
  ) => {
    const value = event.target.value;

    onChange?.(value ? Number(value) : null);
  };

  return (
    <select
      id={id}
      name={name}
      value={value ?? ""}
      onChange={handleChange}
      disabled={disabled || isLoading}
      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
    >
      <option value="">
        {isLoading ? "Chargement..." : placeholder}
      </option>

      {options.map((option) => (
        <option
          key={option.value}
          value={option.value}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}