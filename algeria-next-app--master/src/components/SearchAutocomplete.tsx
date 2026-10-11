"use client";

import { useState, useRef, useEffect, useMemo, useDeferredValue } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getSearchSuggestions, SearchSuggestion } from "@/lib/searchUtils";

interface SearchAutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  onSelectSuggestion?: (item: SearchSuggestion) => void;
  onSubmit?: () => void;
  placeholder?: string;
  jobs: Array<any>;
  className?: string;
  inputClassName?: string;
  autoFocus?: boolean;
  icon?: string;
  filterType?: "all" | "wilaya" | "job";
}

export default function SearchAutocomplete({
  value,
  onChange,
  onSelectSuggestion,
  onSubmit,
  placeholder = "Rechercher par poste, mot-clé, wilaya (nom ou n°)...",
  jobs,
  className = "",
  inputClassName = "",
  autoFocus = false,
  icon = "search",
  filterType = "all",
}: SearchAutocompleteProps) {
  // Local state for immediate 120fps typing without waiting on parent re-renders
  const [internalValue, setInternalValue] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync internal state when external value changes (e.g. tag clicks or initial state)
  useEffect(() => {
    setInternalValue(value);
  }, [value]);

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  // useDeferredValue ensures typing is NEVER blocked by suggestion computation
  const deferredQuery = useDeferredValue(internalValue);

  // Compute suggestions in real-time as user types or deletes with zero latency
  const suggestions = useMemo(() => {
    return getSearchSuggestions(jobs, deferredQuery, 8, filterType);
  }, [jobs, deferredQuery, filterType]);

  // Handle outside click to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (newVal: string) => {
    // 1. Instant local input update: zero keystroke lag
    setInternalValue(newVal);
    setIsOpen(true);
    setSelectedIndex(-1);

    // 2. Micro-debounce (40ms) the parent component update so large page trees don't re-render on fast typing
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      onChange(newVal);
    }, 40);
  };

  const handleSelect = (item: SearchSuggestion) => {
    let textToSet = item.text;
    if (item.type === "wilaya" && item.text.includes(" - ")) {
      textToSet = item.text.split(" - ")[1];
    }
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    setInternalValue(textToSet);
    onChange(textToSet);
    setIsOpen(false);
    setSelectedIndex(-1);
    if (onSelectSuggestion) {
      onSelectSuggestion(item);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!isOpen && suggestions.length > 0) {
        setIsOpen(true);
        setSelectedIndex(0);
      } else {
        setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      if (isOpen && selectedIndex >= 0 && selectedIndex < suggestions.length) {
        handleSelect(suggestions[selectedIndex]);
      } else {
        onChange(internalValue);
        setIsOpen(false);
        if (onSubmit) onSubmit();
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setSelectedIndex(-1);
    }
  };

  const getIconForType = (type: SearchSuggestion["type"]) => {
    switch (type) {
      case "wilaya":
        return "location_on";
      case "company":
        return "corporate_fare";
      case "skill":
        return "psychology";
      default:
        return "work";
    }
  };

  const getBadgeStyle = (type: SearchSuggestion["type"]) => {
    switch (type) {
      case "wilaya":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/60";
      case "company":
        return "bg-blue-50 text-blue-700 border-blue-200/60";
      case "skill":
        return "bg-purple-50 text-purple-700 border-purple-200/60";
      default:
        return "bg-amber-50 text-amber-800 border-amber-200/60";
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center w-full">
        <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none select-none text-xl">
          {icon}
        </span>
        <input
          ref={inputRef}
          type="text"
          value={internalValue}
          autoFocus={autoFocus}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => {
            if (internalValue.trim().length > 0 && suggestions.length > 0) {
              setIsOpen(true);
            }
          }}
          onBlur={() => {
            // Flush any pending change to parent on blur
            if (debounceTimerRef.current) {
              clearTimeout(debounceTimerRef.current);
              onChange(internalValue);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full pl-11 pr-10 py-3.5 text-slate-800 text-sm font-medium placeholder:text-slate-400 bg-slate-50 hover:bg-slate-100/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/30 transition-all rounded-xl ${inputClassName}`}
        />
        {internalValue && (
          <button
            type="button"
            onClick={() => {
              if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
              }
              setInternalValue("");
              onChange("");
              setIsOpen(false);
              setSelectedIndex(-1);
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200/70 hover:bg-slate-300 text-slate-600 flex items-center justify-center text-xs transition-colors"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        )}
      </div>

      {/* Floating Suggestions Dropdown */}
      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full left-0 mt-2.5 w-full sm:w-[500px] md:w-[560px] max-w-[94vw] bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] border border-slate-200/90 py-2.5 z-[9999] overflow-hidden backdrop-blur-xl"
          >
            <div className="px-4 py-2 flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100 mb-1">
              <span>Suggestions intelligentes</span>
              <span className="text-[10px] lowercase text-slate-400 font-normal">
                {suggestions.length} résultat{suggestions.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="max-h-80 sm:max-h-96 overflow-y-auto divide-y divide-slate-100/80">
              {suggestions.map((item, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <button
                    key={`${item.type}-${item.text}-${idx}`}
                    type="button"
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full px-4 py-3 text-left flex items-center justify-between transition-colors gap-3 ${
                      isSelected ? "bg-blue-50/90 text-blue-900" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border shadow-xs ${getBadgeStyle(
                          item.type
                        )}`}
                      >
                        <span className="material-symbols-outlined text-lg">
                          {getIconForType(item.type)}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-slate-900 truncate leading-snug">
                          {item.text}
                        </div>
                        {item.category && (
                          <div className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                            {item.category}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      {item.count && (
                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200/60">
                          {item.count} {item.count > 1 ? "offres" : "offre"}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-md border uppercase tracking-wider ${getBadgeStyle(
                          item.type
                        )}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="px-4 pt-2.5 pb-1.5 text-[11px] text-slate-400 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
              <span>
                {filterType === "wilaya"
                  ? "Recherchez par nom ou code wilaya (ex: 16, 31, 06, Alger, Oran...)"
                  : "Suggestions ciblées (Postes, Compétences & Recruteurs leaders)"}
              </span>
              <span className="hidden sm:inline text-[10px] font-medium text-slate-400">Entrée pour valider</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
