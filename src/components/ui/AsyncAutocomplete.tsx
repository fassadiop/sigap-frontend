"use client";

import {
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

export interface AsyncAutocompleteItem {
  id: number;
}

export interface AsyncAutocompleteProps<
  T extends AsyncAutocompleteItem
> {
  /**
   * Identifiant de l'élément sélectionné.
   */
  value: number | null;

  /**
   * Objet actuellement sélectionné.
   */
  selectedItem: T | null;

  /**
   * Déclenché lors de la sélection.
   */
  onChange: (item: T | null) => void;

  /**
   * Recherche distante.
   */
  search: (query: string) => Promise<T[]>;

  /**
   * Affichage d'un élément dans la liste.
   */
  renderItem: (item: T) => ReactNode;

  /**
   * Texte affiché dans l'input après sélection.
   */
  getDisplayValue: (item: T) => string;

  placeholder?: string;

  disabled?: boolean;

  emptyMessage?: string;

  minLength?: number;
}

export default function AsyncAutocomplete<
  T extends AsyncAutocompleteItem
>({
  value,
  selectedItem,
  onChange,
  search,
  renderItem,
  getDisplayValue,
  placeholder = "Rechercher...",
  disabled = false,
  emptyMessage = "Aucun résultat",
  minLength = 2,
}: AsyncAutocompleteProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");

  const [results, setResults] = useState<T[]>([]);

  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);

  const trimmedQuery = query.trim();

  useEffect(() => {
    if (trimmedQuery.length < minLength) {
        setResults([]);
        setLoading(false);
        return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const data = await search(trimmedQuery);

        setResults(data);
      } catch (error) {
        console.error(error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [trimmedQuery, minLength, search]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  useEffect(() => {
    if (!selectedItem) {
      setQuery("");
      setResults([]);
    }
  }, [selectedItem]);

  function handleSelect(item: T) {
    onChange(item);

    setQuery("");

    setResults([]);

    setOpen(false);
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full"
    >
      <input
        type="text"
        value={
          query ||
          (selectedItem
            ? getDisplayValue(selectedItem)
            : "")
        }
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full rounded-md border px-3 py-2"
      />

      {open && (
        <div
          className="
            absolute
            top-full
            left-0
            right-0
            z-[100]
            mt-1
            max-h-72
            overflow-y-auto
            rounded-lg
            border
            bg-background
            shadow-xl
          "
        >
          {loading && (
            <div className="p-3 text-sm text-gray-500">
              Recherche...
            </div>
          )}

          {!loading &&
            results.length === 0 && (
              <div className="p-3 text-sm text-gray-500">
                {emptyMessage}
              </div>
            )}

          {!loading &&
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="block w-full px-3 py-2 text-left hover:bg-gray-100"
              >
                {renderItem(item)}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}