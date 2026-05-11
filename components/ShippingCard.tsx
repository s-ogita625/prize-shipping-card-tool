"use client";

import React from "react";

type Theme = "pink" | "mint" | "lemon";

type Props = {
  eventName: string;
  bodyText: string;
  characterImage: string | null;
  theme?: Theme;
};

const themeStyles: Record<
  Theme,
  { bg: string; ring: string; accent: string; tag: string }
> = {
  pink: {
    bg: "from-pink-100 via-white to-pink-50",
    ring: "ring-candy-deeppink/40",
    accent: "text-candy-deeppink",
    tag: "bg-candy-deeppink",
  },
  mint: {
    bg: "from-emerald-50 via-white to-emerald-50",
    ring: "ring-emerald-400/40",
    accent: "text-emerald-600",
    tag: "bg-emerald-500",
  },
  lemon: {
    bg: "from-yellow-50 via-white to-yellow-50",
    ring: "ring-yellow-400/50",
    accent: "text-amber-600",
    tag: "bg-amber-400",
  },
};

export default function ShippingCard({
  eventName,
  bodyText,
  characterImage,
  theme = "pink",
}: Props) {
  const s = themeStyles[theme];

  return (
    <div className={`card bg-gradient-to-br ${s.bg} ring-1 ${s.ring}`}>
      {/* 上部装飾: リボンと星 */}
      <div className="flex items-center justify-between">
        <Ribbon className={s.accent} />
        <Sparkles className={s.accent} />
      </div>

      {/* タイトル */}
      <div className="mt-1 text-center">
        <div
          className={`inline-block ${s.tag} text-white text-[10pt] font-bold px-3 py-0.5 rounded-full shadow-sm`}
        >
          🎁 PRIZE DELIVERY 🎁
        </div>
        <h2 className="mt-1 text-[15pt] font-extrabold leading-tight text-candy-navy break-words">
          {eventName || "イベント名"}
        </h2>
      </div>

      {/* 中央: キャラクター画像 + 本文 */}
      <div className="mt-2 flex gap-2 flex-1 min-h-0">
        {/* キャラクターイラスト */}
        <div className="w-[34mm] shrink-0 flex items-center justify-center">
          {characterImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={characterImage}
              alt="character"
              className="max-w-full max-h-[60mm] object-contain drop-shadow"
            />
          ) : (
            <PlaceholderCharacter className={s.accent} />
          )}
        </div>

        {/* 本文 */}
        <div className="flex-1 min-w-0 flex">
          <p className="editable-on-screen w-full whitespace-pre-wrap text-[9.5pt] leading-relaxed text-candy-navy bg-white/60 rounded-lg p-2 border border-dashed border-candy-navy/20">
            {bodyText || "ここに本文が入ります"}
          </p>
        </div>
      </div>

      {/* 下部 */}
      <div className="mt-2 flex items-end justify-end text-[8pt] text-candy-navy/60">
        <div className={`font-bold ${s.accent}`}>♡ Thank you ♡</div>
      </div>
    </div>
  );
}

/* --------------- 装飾用 SVG --------------- */

function Ribbon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 28 20"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M2 4 C 6 0, 12 0, 14 6 C 16 0, 22 0, 26 4 L 22 14 L 14 10 L 6 14 Z"
        fill="currentColor"
        opacity="0.85"
      />
    </svg>
  );
}

function Sparkles({ className = "" }: { className?: string }) {
  return (
    <svg
      width="36"
      height="20"
      viewBox="0 0 36 20"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M6 10 L8 6 L10 10 L14 12 L10 14 L8 18 L6 14 L2 12 Z"
        fill="currentColor"
      />
      <path
        d="M22 6 L24 3 L26 6 L29 8 L26 10 L24 13 L22 10 L19 8 Z"
        fill="currentColor"
        opacity="0.7"
      />
      <circle cx="33" cy="14" r="1.5" fill="currentColor" />
    </svg>
  );
}

function PlaceholderCharacter({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`w-full h-[58mm] ${className}`}>
      <circle cx="50" cy="55" r="38" fill="currentColor" opacity="0.12" />
      <circle cx="50" cy="50" r="28" fill="white" stroke="currentColor" strokeWidth="2" />
      <circle cx="40" cy="48" r="3" fill="#3B3B6D" />
      <circle cx="60" cy="48" r="3" fill="#3B3B6D" />
      <circle cx="36" cy="58" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="64" cy="58" r="3" fill="currentColor" opacity="0.5" />
      <path
        d="M44 60 Q50 66 56 60"
        stroke="#3B3B6D"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M26 30 L30 42 L18 38 Z" fill="currentColor" opacity="0.7" />
      <path d="M74 30 L70 42 L82 38 Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
