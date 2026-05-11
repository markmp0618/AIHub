
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
    "Access-Control-Allow-Origin": "https://aihub-lilac.vercel.app",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// ⚠️ SECURITY: Never fallback to hardcoded keys
const TOSS_SECRET_KEY = Deno.env.get("TOSS_SECRET_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY");

// Validate required environment variables
if (!TOSS_SECRET_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !SUPABASE_ANON_KEY) {
    throw new Error("Missing required environment variables");
}

serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        const { paymentKey, orderId, amount, itemId, itemType } = await req.json();

        // ⚠️ SECURITY: Mask sensitive data in logs
        console.log(`Verifying payment: ${orderId} with key ${paymentKey.substring(0, 10)}...`);

        // 1. Confirm Payment with Toss API
        // Need to Base64 encode the Secret Key + ":"
        const basicAuth = btoa(TOSS_SECRET_KEY + ":");

        const tossResponse = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
            method: "POST",
            headers: {
                "Authorization": `Basic ${basicAuth}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ paymentKey, orderId, amount }),
        });

        const tossData = await tossResponse.json();

        if (!tossResponse.ok) {
            console.error("Toss API Error:", tossData);
            return new Response(
                JSON.stringify({ error: tossData.message || "Payment confirmation failed", code: tossData.code }),
                { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        // ⭐ CRITICAL: Server-side price validation
        const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

        // Validate item type
        const validItemTypes = ['guide', 'preset_agent', 'preset_workflow', 'preset_prompt_template', 'preset_design', 'preset_template'];
        if (!validItemTypes.includes(itemType)) {
            console.error(`Invalid item type: ${itemType}`);
            return new Response(
                JSON.stringify({ error: "Invalid item type" }),
                { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        // Fetch actual item price from database
        let tableName = itemType === 'guide' ? 'guides' : `preset_${itemType.replace('preset_', '')}s`;
        const { data: item, error: itemError } = await supabase
            .from(tableName)
            .select('price')
            .eq('id', itemId)
            .single();

        if (itemError || !item) {
            console.error(`Item not found: ${itemType} #${itemId}`, itemError);
            return new Response(
                JSON.stringify({ error: "Item not found or invalid" }),
                { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        // ⭐ CRITICAL: Verify payment amount matches database price
        if (item.price !== amount) {
            console.error(`Price mismatch! DB: ${item.price}, Paid: ${amount}`);
            return new Response(
                JSON.stringify({
                    error: "Payment amount mismatch"
                }),
                { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        // ⭐ SECURITY: Extract and validate user ID from JWT
        const authHeader = req.headers.get("Authorization");
        let userId = null;
        if (authHeader) {
            const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
                global: { headers: { Authorization: authHeader } }
            });
            const { data: { user } } = await userClient.auth.getUser();
            userId = user?.id;
        }

        // ⭐ CRITICAL: Reject unauthenticated payment requests
        if (!userId) {
            console.error("Payment verification attempted without authentication");
            return new Response(
                JSON.stringify({ error: "Authentication required for payment verification" }),
                { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        const { data: rpcData, error: rpcErrorCombined } = await supabase.rpc("handle_new_purchase", {
            p_user_id: userId,
            p_order_id: orderId,
            p_item_type: itemType || 'preset', // Fallback or strict
            p_item_id: itemId,
            p_amount: amount,
            p_payment_key: paymentKey,
            p_payment_method: tossData.method || '카드', // Toss returns 'method' (e.g. '카드', '간편결제')
            p_receipt_url: tossData.receipt?.url || null,
            p_raw_response: tossData
        });

        if (rpcErrorCombined) {
            console.error("RPC Error:", rpcErrorCombined);
            // Even if RPC fails, Toss Payment is CONFIRMED. We should alert or retry.
            // For now, return error to client so they can contact support.
            return new Response(
                JSON.stringify({ error: "Purchase processing failed. Please contact support." }),
                { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
            );
        }

        return new Response(
            JSON.stringify(rpcData),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );

    } catch (error) {
        console.error("Error:", error);
        return new Response(
            JSON.stringify({ error: "Internal server error" }),
            { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
    }
});
