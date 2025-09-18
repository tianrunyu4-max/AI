// Edge Function: auth/subscribe
// 订阅会员功能

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { corsHeaders } from "../_shared/cors.ts";

console.log("Auth subscribe function started");

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { userId } = await req.json();

    // 检查用户余额
    const { data: profileData, error: profileError } = await supabaseClient
      .from('profiles')
      .select('balance_u, member_level')
      .eq('id', userId)
      .single();

    if (profileError) {
      return new Response(
        JSON.stringify({ error: profileError.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 检查是否已经是会员
    if (profileData.member_level !== 'normal') {
      return new Response(
        JSON.stringify({ error: "您已经是会员或VIP" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 检查余额是否足够
    const subscribeFee = 30; // 订阅费用
    if (profileData.balance_u < subscribeFee) {
      return new Response(
        JSON.stringify({ error: "余额不足，请充值" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 扣除费用并升级会员等级
    const { error: updateError } = await supabaseClient
      .from('profiles')
      .update({
        member_level: 'member',
        balance_u: profileData.balance_u - subscribeFee,
        invite_code: generateInviteCode()
      })
      .eq('id', userId);

    if (updateError) {
      return new Response(
        JSON.stringify({ error: updateError.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 记录订阅交易
    const { error: transferError } = await supabaseClient
      .from('transfers')
      .insert({
        from_user: userId,
        to_user: 'system', // 系统账户
        type: 'U',
        amount: subscribeFee,
        created_at: new Date().toISOString()
      });

    if (transferError) {
      console.error("Failed to record subscription transfer:", transferError);
    }

    // 记录收益
    const { error: earningsError } = await supabaseClient
      .from('earnings')
      .insert({
        user_id: userId,
        type: 'subscription',
        amount: -subscribeFee,
        created_at: new Date().toISOString()
      });

    if (earningsError) {
      console.error("Failed to record subscription earnings:", earningsError);
    }

    return new Response(
      JSON.stringify({ 
        message: "订阅成功",
        member_level: 'member',
        invite_code: generateInviteCode()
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

// 生成邀请码
function generateInviteCode() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}