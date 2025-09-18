// Edge Function: auth/register
// 用户注册功能

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { corsHeaders } from "../_shared/cors.ts";

console.log("Auth register function started");

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { username, email, password, inviteCode } = await req.json();

    // 验证邀请码
    if (!inviteCode) {
      return new Response(
        JSON.stringify({ error: "邀请码不能为空" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 检查邀请码是否存在
    const { data: inviterData, error: inviteError } = await supabaseClient
      .from('profiles')
      .select('id, username')
      .eq('invite_code', inviteCode)
      .single();

    if (inviteError || !inviterData) {
      return new Response(
        JSON.stringify({ error: "无效的邀请码" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 创建用户
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
          member_level: 'normal'
        }
      }
    });

    if (authError) {
      return new Response(
        JSON.stringify({ error: authError.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 创建用户资料
    const { error: profileError } = await supabaseClient
      .from('profiles')
      .insert({
        id: authData.user?.id,
        username,
        member_level: 'normal',
        invite_code: generateInviteCode(),
        created_at: new Date().toISOString()
      });

    if (profileError) {
      return new Response(
        JSON.stringify({ error: profileError.message }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" }, status: 400 }
      );
    }

    // 建立网络关系
    const { error: relationError } = await supabaseClient
      .from('network_relations')
      .insert({
        user_id: authData.user?.id,
        parent_id: inviterData.id,
        depth: 1,
        created_at: new Date().toISOString()
      });

    if (relationError) {
      console.error("Failed to create network relation:", relationError);
    }

    // 更新邀请人直推数量
    const { error: updateError } = await supabaseClient
      .rpc('increment_direct_referrals', { user_id: inviterData.id });

    if (updateError) {
      console.error("Failed to update direct referrals:", updateError);
    }

    return new Response(
      JSON.stringify({ 
        message: "注册成功", 
        user: {
          id: authData.user?.id,
          username,
          email
        }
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