import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";

export async function GET(): Promise<Response> {
  await connection();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Supabase URL and anon key are required for keep-alive.");
    return Response.json(
      { status: "error", message: "Supabase is not configured." },
      { status: 500 },
    );
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey);
  const { error } = await supabase.storage
    .from("portfolio-assets")
    .list("", { limit: 1 });

  if (error) {
    console.error("Supabase keep-alive request failed:", error.message);
    return Response.json(
      { status: "error", message: "Supabase storage is unavailable." },
      { status: 503 },
    );
  }

  return Response.json({
    status: "alive",
    timestamp: new Date().toISOString(),
  });
}
