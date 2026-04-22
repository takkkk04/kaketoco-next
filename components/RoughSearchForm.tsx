"use client";

import { useState } from "react";

type Category = "殺虫剤" | "殺菌剤" | "除草剤";

const categories: Category[] = ["殺虫剤", "殺菌剤", "除草剤"];
const cropOptions = ["トマト", "きゅうり", "いちご", "キャベツ", "ねぎ"];
const methodOptions = ["散布", "灌注", "ドローン散布", "指定なし"];

const targetConfig: Record<Category, { label: string; placeholder: string }> = {
  殺虫剤: { label: "害虫", placeholder: "例: アブラムシ" },
  殺菌剤: { label: "病害", placeholder: "例: うどんこ病" },
  除草剤: { label: "雑草", placeholder: "例: 一年生雑草" },
};

export function RoughSearchForm() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState<Category>("殺虫剤");
  const [crop, setCrop] = useState("");
  const [target, setTarget] = useState("");
  const [method, setMethod] = useState("散布");

  const handleReset = () => {
    setKeyword("");
    setCategory("殺虫剤");
    setCrop("");
    setTarget("");
    setMethod("散布");
  };

  const currentTarget = targetConfig[category];

  return (
    <div
      id="search-panel-rough"
      role="tabpanel"
      aria-labelledby="rough-search-tab"
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
          ざっくり検索
        </h2>
        <p className="mt-2 text-sm leading-6 text-[color:var(--muted-text)]">
          農薬名やカテゴリ、作物などの基本条件から候補を絞り込む入口です。今回は検索ロジックはまだつながず、入力しやすい骨格だけを用意しています。
        </p>
      </div>

      <div className="grid gap-5">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-[color:var(--foreground)]">農薬名</span>
          <input
            type="text"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="農薬名で検索"
            className="h-12 rounded-2xl border border-[color:var(--line)] bg-white px-4 text-sm outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[rgba(72,107,45,0.12)]"
          />
        </label>

        <div className="grid gap-2">
          <span className="text-sm font-medium text-[color:var(--foreground)]">カテゴリ</span>
          <div className="grid gap-3 sm:grid-cols-3">
            {categories.map((item) => {
              const isActive = item === category;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    isActive
                      ? "border-[color:var(--accent)] bg-[color:rgba(72,107,45,0.1)]"
                      : "border-[color:var(--line)] bg-white hover:border-[color:var(--accent)] hover:bg-[color:var(--surface-muted)]"
                  }`}
                >
                  <div className="text-sm font-semibold text-[color:var(--foreground)]">
                    {item}
                  </div>
                  <div className="mt-1 text-xs text-[color:var(--muted-text)]">
                    {item === "殺虫剤"
                      ? "害虫対策の農薬を探す"
                      : item === "殺菌剤"
                        ? "病害対策の農薬を探す"
                        : "雑草対策の農薬を探す"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-[color:var(--foreground)]">作物</span>
            <select
              value={crop}
              onChange={(event) => setCrop(event.target.value)}
              className="h-12 rounded-2xl border border-[color:var(--line)] bg-white px-4 text-sm outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[rgba(72,107,45,0.12)]"
            >
              <option value="">作物を選択</option>
              {cropOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-[color:var(--foreground)]">
              {currentTarget.label}
            </span>
            <input
              type="text"
              value={target}
              onChange={(event) => setTarget(event.target.value)}
              placeholder={currentTarget.placeholder}
              className="h-12 rounded-2xl border border-[color:var(--line)] bg-white px-4 text-sm outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[rgba(72,107,45,0.12)]"
            />
          </label>
        </div>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-[color:var(--foreground)]">使用方法</span>
          <div className="flex flex-wrap gap-2">
            {methodOptions.map((option) => {
              const isSelected = option === method;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMethod(option)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    isSelected
                      ? "border-[color:var(--warm)] bg-[color:rgba(201,131,47,0.12)] text-[color:var(--foreground)]"
                      : "border-[color:var(--line)] bg-white text-[color:var(--muted-text)] hover:border-[color:var(--warm)]"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </label>

        <div className="rounded-2xl border border-dashed border-[color:var(--line)] bg-[color:var(--surface-muted)]/65 p-4 text-sm text-[color:var(--muted-text)]">
          今回は静的UI段階のため、検索ボタンとリセットボタンは見た目確認用です。次の段階で URL クエリや Supabase 接続を足していきます。
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-[color:var(--accent)] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(72,107,45,0.24)] transition hover:bg-[color:var(--accent-strong)]"
          >
            検索する
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-12 items-center justify-center rounded-2xl border border-[color:var(--line)] bg-white px-6 text-sm font-semibold text-[color:var(--foreground)] transition hover:bg-[color:var(--surface-muted)]"
          >
            リセット
          </button>
        </div>
      </div>
    </div>
  );
}
