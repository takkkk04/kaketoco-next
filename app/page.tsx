import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data, error } = await supabase
    .from("healthcheck")
    .select("id,label")
    .limit(1);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">カケトコ Next版</h1>
      <p className="mt-4">Supabase接続確認</p>

      {error ? (
        <pre className="mt-4 whitespace-pre-wrap text-sm">
          {JSON.stringify(error, null, 2)}
        </pre>
      ) : (
        <pre className="mt-4 whitespace-pre-wrap text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </main>
  );
}