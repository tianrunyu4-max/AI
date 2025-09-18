// Edge Function: chat/expire-clean
// 定时清理 chat_messages 中 expire_at < now() 的消息（与前端倒计时一致）

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

console.log("Chat expire-clean function started");

serve(async (_req) => {
  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
  );

  // Function implementation will go here

  return new Response(
    JSON.stringify({ message: "Chat expire-clean function executed successfully" }),
    { headers: { "Content-Type": "application/json" } }
  );
});