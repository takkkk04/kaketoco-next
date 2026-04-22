export function SearchResults() {
  return (
    <aside className="rounded-[28px] border border-[color:var(--line)] bg-[color:var(--surface)] p-5 shadow-[0_18px_50px_rgba(61,52,31,0.08)] sm:p-6">
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--line)] pb-4">
        <div>
          <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
            検索結果
          </h2>
          <p className="mt-1 text-sm text-[color:var(--muted-text)]">
            将来ここに検索結果カードが並びます
          </p>
        </div>
        <span className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1 text-xs font-semibold text-[color:var(--accent-strong)]">
          0件
        </span>
      </div>

      <div className="mt-5 rounded-3xl border border-dashed border-[color:var(--line)] bg-white/70 p-6">
        <div className="rounded-2xl bg-[color:var(--surface-muted)]/70 p-4">
          <p className="text-sm font-medium text-[color:var(--foreground)]">
            ここに検索結果が表示されます
          </p>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted-text)]">
            今回はトップ画面の骨格実装が目的のため、結果一覧やカードUIはまだ入れていません。次の段階で検索ロジックとカード表示を追加できます。
          </p>
        </div>

        <div className="mt-4 grid gap-3">
          {["検索条件のサマリー", "結果カード一覧", "ソート・件数表示"].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[color:var(--line)] px-4 py-3 text-sm text-[color:var(--muted-text)]"
            >
              {item} の置き場
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
