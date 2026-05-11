"use client";

import { useEffect, useState } from "react";
import InputForm from "@/components/InputForm";
import PreviewSheet from "@/components/PreviewSheet";
import { generateShippingText } from "@/lib/templates";

type Theme = "pink" | "mint" | "lemon";

const STORAGE_KEY = "prize-shipping-tool/v1";
const DEFAULT_CHARACTER = "/default-character.png";

export default function Page() {
  const [eventName, setEventName] = useState("");
  const [bodyText, setBodyText] = useState("");
  // 初期値はデフォルトキャラ画像。ユーザーが「クリア」を押すと null になる
  const [characterImage, setCharacterImage] = useState<string | null>(
    DEFAULT_CHARACTER
  );
  const [theme, setTheme] = useState<Theme>("pink");
  const [isGenerating, setIsGenerating] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);

  // 起動時に localStorage から復元
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.eventName === "string") setEventName(data.eventName);
      if (typeof data.bodyText === "string") setBodyText(data.bodyText);
      // characterImage は保存されている場合のみ復元(null も保存対象として扱う)
      if ("characterImage" in data) {
        if (
          typeof data.characterImage === "string" ||
          data.characterImage === null
        ) {
          setCharacterImage(data.characterImage);
        }
      }
      if (
        data.theme === "pink" ||
        data.theme === "mint" ||
        data.theme === "lemon"
      ) {
        setTheme(data.theme);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // 変更があれば自動保存
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ eventName, bodyText, characterImage, theme })
      );
    } catch {
      /* ignore (quota over など) */
    }
  }, [eventName, bodyText, characterImage, theme]);

  const onGenerate = () => {
    if (!eventName.trim() || isGenerating) return;
    setIsGenerating(true);
    setWarning(null);
    // ローカルテンプレートから本文を生成 (外部APIなし)
    const text = generateShippingText(eventName);
    setBodyText(text);
    setIsGenerating(false);
  };

  const onPrint = () => {
    window.print();
  };

  const onResetImage = () => {
    setCharacterImage(DEFAULT_CHARACTER);
  };

  return (
    <main className="min-h-screen bg-candy-cream bg-dotted">
      {/* ヘッダー (印刷時は非表示) */}
      <header className="no-print bg-gradient-to-r from-candy-deeppink to-pink-400 text-white py-5 shadow-md">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between flex-wrap gap-2">
          <h1 className="text-2xl md:text-3xl font-extrabold flex items-center gap-2">
            🎁 プライズ送付状メーカー
          </h1>
          <p className="text-xs md:text-sm opacity-90">
            A4用紙1枚で4枚分。可愛い送付状をサクッと作成 ♪
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex flex-col lg:flex-row gap-8">
        {/* 左: 入力フォーム */}
        <div className="no-print lg:w-[420px] shrink-0">
          <InputForm
            eventName={eventName}
            setEventName={setEventName}
            bodyText={bodyText}
            setBodyText={setBodyText}
            characterImage={characterImage}
            setCharacterImage={setCharacterImage}
            onResetImage={onResetImage}
            theme={theme}
            setTheme={setTheme}
            isGenerating={isGenerating}
            onGenerate={onGenerate}
            onPrint={onPrint}
            warning={warning}
          />
        </div>

        {/* 右: プレビュー */}
        <div className="flex-1 flex flex-col items-center">
          <div className="no-print text-sm text-candy-navy/70 mb-3">
            🖨 印刷プレビュー(A4 縦・4分割)
          </div>
          <div className="preview-scale-wrapper">
            <PreviewSheet
              eventName={eventName}
              bodyText={bodyText}
              characterImage={characterImage}
              theme={theme}
            />
          </div>
        </div>
      </div>

      <footer className="no-print text-center text-xs text-candy-navy/50 py-6">
        © Prize Shipping Card Maker · Made with 🩷
      </footer>
    </main>
  );
}
