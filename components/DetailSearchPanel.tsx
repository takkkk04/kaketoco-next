export function DetailSearchPanel() {
  return (
    <section
      id="search-panel-detail"
      role="tabpanel"
      aria-labelledby="detail-search-tab"
      className="space-y-5"
    >
      <div>
        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
          詳細検索
        </h2>
        <p className="mt-2 text-sm leading-6 text-[color:var(--muted-text)]">
          作物ツリーや収穫前日数、使用回数、希釈倍率、特性などを段階的に追加していくための領域です。今回は構造の置き場だけを先に作っています。
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-3xl border border-dashed border-[color:var(--line)] bg-[color:var(--surface-muted)]/70 p-5">
          <div className="text-sm font-semibold text-[color:var(--foreground)]">
            作物ツリー プレースホルダ
          </div>
          <p className="mt-2 text-sm leading-6 text-[color:var(--muted-text)]">
            ここに `crops_master_v2` と `crop_search_index_v2` を使った作物ツリーが入る予定です。
          </p>
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-white/80 px-4 py-3 text-sm text-[color:var(--muted-text)]">
              野菜類
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-3 text-sm text-[color:var(--muted-text)]">
              果樹類
            </div>
            <div className="rounded-2xl bg-white/80 px-4 py-3 text-sm text-[color:var(--muted-text)]">
              穀類
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[color:var(--line)] bg-white p-5">
          <div className="text-sm font-semibold text-[color:var(--foreground)]">
            詳細条件 プレースホルダ
          </div>
          <div className="mt-4 space-y-3">
            {["収穫前日数", "使用回数", "希釈倍率", "特性"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[color:var(--line)] px-4 py-3 text-sm text-[color:var(--muted-text)]"
              >
                {item} の条件UIがここに入ります
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
