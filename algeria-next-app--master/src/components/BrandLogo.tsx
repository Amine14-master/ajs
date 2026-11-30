"use client";

import React from "react";

interface BrandLogoProps {
  dark?: boolean;
  compact?: boolean;
  subtitle?: string;
}

/** Clean recruitment-focused brand mark using AJS blue and orange accents without event imagery. */
export function BrandLogo({ dark = false, compact = false, subtitle }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#2196c8] to-[#14648e] p-[2px] shadow-sm shadow-[#2196c8]/20 flex items-center justify-center shrink-0">
        <div className="w-full h-full rounded-[10px] bg-gradient-to-br from-[#2196c8] via-[#1a7bab] to-[#14648e] flex items-center justify-center relative">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="3"
              y="7"
              width="18"
              height="13"
              rx="3"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <path
              d="M3 12.5h18"
              stroke="#ffffff"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <circle cx="12" cy="12.5" r="2.2" fill="#f97316" stroke="#ffffff" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1">
            <span
              className={`font-outfit font-black text-base sm:text-lg tracking-tight ${
                dark ? "text-white" : "text-[#0f172a]"
              }`}
            >
              AJS
            </span>
            <span className="font-outfit font-black text-base sm:text-lg tracking-tight text-[#2196c8]">
              Talents
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] mb-2" aria-hidden="true" />
          </div>
          {subtitle && (
            <span
              className={`text-[10px] font-semibold tracking-wide mt-0.5 ${
                dark ? "text-sky-200/80" : "text-slate-500"
              }`}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
