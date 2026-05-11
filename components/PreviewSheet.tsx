"use client";

import React from "react";
import ShippingCard from "./ShippingCard";

type Theme = "pink" | "mint" | "lemon";

type Props = {
  eventName: string;
  bodyText: string;
  characterImage: string | null;
  theme: Theme;
};

/**
 * A4 用紙(210mm x 297mm)を 2x2 に分割し、
 * 同じ送付状カードを 4 枚表示する。
 * 中央に十字の切り取り線を引く。
 */
export default function PreviewSheet({
  eventName,
  bodyText,
  characterImage,
  theme,
}: Props) {
  return (
    <div className="sheet print-area">
      <div className="sheet-grid">
        {[0, 1, 2, 3].map((i) => (
          <ShippingCard
            key={i}
            eventName={eventName}
            bodyText={bodyText}
            characterImage={characterImage}
            theme={theme}
          />
        ))}
      </div>
      {/* 切り取り線 */}
      <div className="cut-line-h" aria-hidden />
      <div className="cut-line-v" aria-hidden />
    </div>
  );
}
