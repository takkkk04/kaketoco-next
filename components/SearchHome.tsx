"use client";

import { useState } from "react";
import { AISearchPanel } from "@/components/AISearchPanel";
import { DetailSearchPanel } from "@/components/DetailSearchPanel";
import { RoughSearchForm } from "@/components/RoughSearchForm";
import { SearchModeTab, type SearchMode } from "@/components/SearchModeTab";
import { SearchResults } from "@/components/SearchResults";

const modeTitleMap: Record<SearchMode, string> = {
  rough: "ざっくり検索",
  detail: "詳細検索",
  ai: "AI検索",
};

export function SearchHome() {
  const [mode, setMode] = useState<SearchMode>("rough");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <section className="rounded-[28px] border border-[color:var(--line)] bg-[color:var(--surface)]/95 p-6 shadow-[0_24px_80px_rgba(61,52,31,0.12)] sm:p-8">
        <div className="flex flex-col gap-3">
          <span className="w-fit rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[color:var(--accent-strong)] uppercase">
            Pesticide Search Platform
          </span>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--foreground)] sm:text-4xl">
                カケトコ Next版
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[color:var(--muted-text)] sm:text-base">
                農薬検索画面の骨格を Next.js で再構成したベース画面です。今は検索体験の土台づくりに集中し、UI と構造を先に整えています。
              </p>
            </div>
            <div className="rounded-2xl border border-[color:var(--line)] bg-white/80 px-4 py-3 text-sm text-[color:var(--muted-text)]">
              現在のモード:{" "}
              <span className="font-semibold text-[color:var(--accent-strong)]">
                {modeTitleMap[mode]}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-[color:var(--line)] bg-[color:var(--surface)] p-5 shadow-[0_18px_50px_rgba(72,107,45,0.08)] sm:p-6">
            <SearchModeTab mode={mode} onChange={setMode} />

            <div className="mt-6">
              {mode === "rough" ? <RoughSearchForm /> : null}
              {mode === "detail" ? <DetailSearchPanel /> : null}
              {mode === "ai" ? <AISearchPanel /> : null}
            </div>
          </div>
        </div>

        <SearchResults />
      </section>
    </main>
  );
}
