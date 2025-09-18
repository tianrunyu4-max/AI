// Edge Function: auth/login
// 用户登录功能

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { corsHeaders } from "../_shared/cors.ts";

console.log("Auth login function started");

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { email, password } = await req.json();

    // 用户登录
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return new Response(
        JSON.stringify({ error: error.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 获取用户资料
    const { data: profileData, error: profileError } = await supabaseClient
      .from('profiles')
      .select('username, member_level, balance_u, ai_power, invite_code, direct_referrals')
      .eq('id', data.user.id)
      .single();

    if (profileError) {
      return new Response(
        JSON.stringify({ error: profileError.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    return new Response(
      JSON.stringify({ 
        message: "登录成功",
        user: {
          id: data.user.id,
          email: data.user.email,
          username: profileData.username,
          member_level: profileData.member_level,
          balance_u: profileData.balance_u,
          ai_power: profileData.ai_power,
          invite_code: profileData.invite_code,
          direct_referrals: profileData.direct_referrals
        },
        session: data.session
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
    );
  }
});