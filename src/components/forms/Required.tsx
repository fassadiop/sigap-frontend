// src/components/forms/Required.tsx

export default function Required() {
  return (
    <span
      className="ml-1 text-destructive"
      aria-label="Champ obligatoire"
      title="Champ obligatoire"
    >
      *
    </span>
  );
}