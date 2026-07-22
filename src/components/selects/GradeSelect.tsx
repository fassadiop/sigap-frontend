"use client";

import BaseSelect from "./BaseSelect";

import { useGrades } from "@/hooks/useGrade";

interface GradeSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function GradeSelect({
  id = "grade",
  name = "grade",
  value,
  disabled = false,
  onChange,
}: GradeSelectProps) {
  const { data, isLoading } = useGrades();

  const options =
    data?.results.map((grade) => ({
      value: grade.id,
      label: `${grade.code} - ${grade.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un grade"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}