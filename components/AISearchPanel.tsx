export function AISearchPanel() {
  return (
    <section
      id="search-panel-ai"
      role="tabpanel"
      aria-labelledby="ai-search-tab"
      className="space-y-5"
    >
      <div>
        <h2 className="text-xl font-semibold text-[color:var(--foreground)]">
          AI検索
        </h2>
        <p className="mt-2 text-sm leading-6 text-[color:var(--muted-text)]">
          将来的には自然文から条件を読み取り、候補農薬を提案する入口です。今回は UI の受け皿だけを先に用意しています。
        </p>
      </div>

      <div className="rounded-3xl border border-[color:var(--line)] bg-white p-5">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-[color:var(--foreground)]">
            AIへの相談内容
          </span>
          <textarea
            rows={5}
            placeholder="例: トマトでアブラムシに効いて、速効性のある農薬を探したい"
            className="min-h-36 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm outline-none transition placeholder:text-[color:var(--muted-text)] focus:border-[color:var(--accent)] focus:ring-4 focus:ring-[rgba(72,107,45,0.12)]"
          />
        </label>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[color:var(--muted-text)]">
            AI検索ロジックは未実装です。将来この入力を検索条件へ変換します。
          </p>
          <button
            type="button"
            disabled
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-[color:var(--accent)] px-6 text-sm font-semibold text-white opacity-50"
          >
            AIで探す
          </button>
        </div>
      </div>
    </section>
  );
}
