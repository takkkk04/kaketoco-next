export type SearchMode = "rough" | "detail" | "ai";

type SearchModeTabProps = {
  mode: SearchMode;
  onChange: (mode: SearchMode) => void;
};

const tabs: Array<{ value: SearchMode; label: string; hint: string }> = [
  { value: "rough", label: "ざっくり検索", hint: "まずは簡単に条件を絞る" },
  { value: "detail", label: "詳細検索", hint: "細かな条件で探す準備" },
  { value: "ai", label: "AI検索", hint: "自然文で相談できる拡張枠" },
];

export function SearchModeTab({ mode, onChange }: SearchModeTabProps) {
  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row" role="tablist" aria-label="検索モード">
        {tabs.map((tab) => {
          const isActive = tab.value === mode;

          return (
            <button
              key={tab.value}
              id={`${tab.value}-search-tab`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`search-panel-${tab.value}`}
              onClick={() => onChange(tab.value)}
              className={`flex-1 rounded-2xl border px-4 py-3 text-left transition ${
                isActive
                  ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-white shadow-[0_12px_28px_rgba(72,107,45,0.24)]"
                  : "border-[color:var(--line)] bg-white text-[color:var(--foreground)] hover:border-[color:var(--accent)] hover:bg-[color:var(--surface-muted)]"
              }`}
            >
              <div className="text-sm font-semibold sm:text-base">{tab.label}</div>
              <div
                className={`mt-1 text-xs ${
                  isActive ? "text-white/80" : "text-[color:var(--muted-text)]"
                }`}
              >
                {tab.hint}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
