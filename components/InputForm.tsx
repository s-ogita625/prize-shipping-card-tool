"use client";

import React, { useRef } from "react";

type Theme = "pink" | "mint" | "lemon";

type Props = {
  eventName: string;
  setEventName: (v: string) => void;
  bodyText: string;
  setBodyText: (v: string) => void;
  characterImage: string | null;
  setCharacterImage: (v: string | null) => void;
  onResetImage: () => void;
  theme: Theme;
  setTheme: (v: Theme) => void;
  isGenerating: boolean;
  onGenerate: () => void;
  onPrint: () => void;
  warning?: string | null;
};

export default function InputForm({
  eventName,
  setEventName,
  bodyText,
  setBodyText,
  characterImage,
  setCharacterImage,
  onResetImage,
  theme,
  setTheme,
  isGenerating,
  onGenerate,
  onPrint,
  warning,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const onImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCharacterImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setCharacterImage(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const resetToDefault = () => {
    onResetImage();
    if (fileRef.current) fileRef.current.value = "";
  };

  const themeButton = (t: Theme, label: string, color: string) => (
    <button
      type="button"
      onClick={() => setTheme(t)}
      className={`px-3 py-1.5 rounded-full text-xs font-bold transition border-2 ${
        theme === t
          ? `${color} text-white border-transparent shadow-pop`
          : "bg-white text-candy-navy/70 border-candy-navy/15 hover:border-candy-navy/40"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white/90 rounded-3xl shadow-lg p-6 border-4 border-white">
      <h2 className="text-xl font-extrabold text-candy-deeppink flex items-center gap-2">
        <span>✏️</span> 送付状の内容を入力
      </h2>
      <p className="text-xs text-candy-navy/60 mt-1">
        イベント名を入れて「文章を生成」を押すと、AI が本文を作ってくれます ✨
      </p>

      {/* イベント名 */}
      <label className="block mt-5">
        <span className="text-sm font-bold">イベント名 *</span>
        <input
          type="text"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="例: ○○記念キャンペーン"
          className="mt-1 w-full rounded-xl border-2 border-candy-pink/60 focus:border-candy-deeppink focus:ring-2 focus:ring-candy-deeppink/30 outline-none px-4 py-2.5 text-base"
        />
      </label>

      {/* キャラクター画像 */}
      <div className="mt-5">
        <span className="text-sm font-bold">キャラクター画像</span>
        <p className="text-xs text-candy-navy/50 mb-2">
          デフォルトのキャラが入っています。お好きな画像にも変更できます。
        </p>
        <div className="flex items-center gap-3 flex-wrap">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onImageChange}
            className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-candy-deeppink file:text-white file:font-bold file:px-4 file:py-2 file:cursor-pointer hover:file:bg-pink-500"
          />
          <button
            type="button"
            onClick={resetToDefault}
            className="text-xs text-candy-navy/70 hover:text-candy-deeppink underline"
          >
            デフォルトに戻す
          </button>
          {characterImage && (
            <button
              type="button"
              onClick={clearImage}
              className="text-xs text-candy-navy/60 hover:text-candy-deeppink underline"
            >
              画像なし
            </button>
          )}
        </div>
        {characterImage && (
          <div className="mt-2 inline-block p-2 bg-candy-cream rounded-lg border border-candy-pink/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={characterImage}
              alt="preview"
              className="h-20 w-20 object-contain"
            />
          </div>
        )}
      </div>

      {/* 本文 */}
      <label className="block mt-5">
        <span className="text-sm font-bold">本文(編集可)</span>
        <textarea
          value={bodyText}
          onChange={(e) => setBodyText(e.target.value)}
          rows={6}
          placeholder="「文章を生成」を押すと AI が書きます。自由に編集できます。"
          className="mt-1 w-full rounded-xl border-2 border-candy-pink/60 focus:border-candy-deeppink focus:ring-2 focus:ring-candy-deeppink/30 outline-none px-4 py-2.5 text-sm leading-relaxed resize-y"
        />
      </label>

      {/* テーマ */}
      <div className="mt-5">
        <span className="text-sm font-bold">テーマカラー</span>
        <div className="mt-2 flex gap-2">
          {themeButton("pink", "🌸 ピンク", "bg-candy-deeppink")}
          {themeButton("mint", "🌿 ミント", "bg-emerald-500")}
          {themeButton("lemon", "🍋 レモン", "bg-amber-400")}
        </div>
      </div>

      {/* ボタン */}
      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating || !eventName.trim()}
          className="w-full rounded-2xl bg-gradient-to-r from-candy-deeppink to-pink-500 hover:to-pink-600 text-white font-extrabold py-3 text-lg shadow-pop disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          {isGenerating ? "✨ 生成中..." : "✨ 文章を生成する"}
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="w-full rounded-2xl bg-candy-navy hover:bg-candy-navy/90 text-white font-extrabold py-3 text-lg shadow-md transition"
        >
          🖨 印刷 / PDF 保存
        </button>
      </div>

      {warning && (
        <div className="mt-4 text-xs bg-amber-50 border border-amber-300 text-amber-800 rounded-lg p-3">
          ⚠️ {warning}
        </div>
      )}

      <div className="mt-5 text-[11px] text-candy-navy/50 leading-relaxed">
        💡 ヒント: A4用紙1枚に同じ送付状が4枚印刷されます。<br />
        印刷ダイアログで「PDFとして保存」を選ぶと、PDFで保存できます。
      </div>
    </div>
  );
}
