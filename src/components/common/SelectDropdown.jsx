import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";

export const SelectDropdown = ({
  value,
  onChange,
  options,
  ariaLabel,
  className = "",
  buttonClassName = "",
  menuClassName = "",
  align = "left",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-10/40 ${buttonClassName}`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <Icon
          icon="solar:alt-arrow-down-linear"
          aria-hidden="true"
          className={`text-slate-400 text-xs shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180 text-slate-700" : ""}`}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-full mt-2 ${align === "right" ? "right-0" : "left-0"} min-w-full w-max bg-white border border-slate-200 rounded-xl shadow-[0_12px_32px_rgba(15,23,42,0.12)] py-1.5 z-50 ${menuClassName}`}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm font-medium flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-blue-50 text-accent-10 font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="whitespace-nowrap">{opt.label}</span>
                  {isSelected && (
                    <Icon
                      icon="solar:check-circle-bold"
                      aria-hidden="true"
                      className="text-accent-10 text-sm shrink-0"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SelectDropdown;
