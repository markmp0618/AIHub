
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

// ⚠️ SECURITY: Never fallback to hardcoded keys
const TOSS_SECRET_KEY = Deno.env.get("TOSS_SECRET_KEY");
const TOSS_WEBHOOK_SECRET = Deno.env.get("TOSS_WEBHOOK_SECRET"); // Optional: separate webhook secret
const SUPABASE_URL = Deno.env.get("SUPABASE_URL");
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

// Validate required environment variables
if (!TOSS_SECRET_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Missing required environment variables");
}

// Helper: HMAC-SHA256 signature verification
async function verifyWebhookSignature(payload: string, signature: string, secret: string): Promise<boolean> {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(secret);
    const messageData = encoder.encode(payload);

    const cryptoKey = await crypto.subtle.importKey(
        "raw",
        keyData,
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign", "verify"]
    );

    const signatureBytes = new Uint8Array(
        signature.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16))
    );

    return await crypto.subtle.verify(
        "HMAC",
        cryptoKey,
        signatureBytes,
        messageData
    );
}

serve(async (req) => {
    try {
        // ⭐ CRITICAL: Multi-layer webhook authentication

        // 1. Check Basic Auth (Toss standard)
        const authHeader = req.headers.get("Authorization");
        const expectedAuth = `Basic ${btoa(TOSS_SECRET_KEY + ":")}`;

        if (authHeader !== expectedAuth) {
            console.error("Unauthorized Webhook Attempt - Invalid Basic Auth");
            return new Response("Unauthorized", { status: 401 });
        }

        // 2. Parse Body (needed for HMAC verification)
        const rawBody = await req.text();
        const body = JSON.parse(rawBody);

        // 3. Optional: HMAC signature verification (if Toss sends X-Signature header)
        if (TOSS_WEBHOOK_SECRET) {
            const signature = req.headers.get("X-Toss-Signature") || req.headers.get("X-Signature");
            if (signature) {
                const isValid = await verifyWebhookSignature(rawBody, signature, TOSS_WEBHOOK_SECRET);
                if (!isValid) {
                    console.error("Webhook signature verification failed");
                    return new Response("Invalid signature", { status: 401 });
                }
            }
        }
        const { eventType, data } = body;
        /*
          Example Body:
          {
            "eventType": "PAYMENT_STATUS_CHANGED",
            "createdAt": "2022-01-01T00:00:00.000000",
            "data": {
              "paymentKey": "...",
              "orderId": "...",
              "status": "DONE", 
               ...
            }
          }
        */

        // ⚠️ SECURITY: Mask sensitive data in logs
        console.log(`Webhook Event: ${eventType}`, data.orderId);

        if (eventType === "PAYMENT_STATUS_CHANGED") {
            const { status, paymentKey, orderId, amount, method, receipt } = data;

            if (status === "DONE" || status === "CANCELED") {
                const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

                // ⚠️ SECURITY WARNING: Do NOT trust metadata from Toss webhook
                // Metadata can be tampered with during requestPayment call
                // Always verify purchase record exists in database first

                const metadata = data.metadata || {};

                // Check if this purchase was already recorded by verify-payment Edge Function
                const { data: existingPurchase } = await supabase
                    .from('purchases')
                    .select('*')
                    .eq('order_id', orderId)
                    .single();

                if (existingPurchase) {
                    // Update existing purchase status
                    await supabase
                        .from('purchases')
                        .update({
                            status: status === "DONE" ? "COMPLETED" : "CANCELLED",
                            updated_at: new Date().toISOString(),
                            raw_response: data
                        })
                        .eq('order_id', orderId);

                    console.log(`Updated existing purchase: ${orderId}`);
                } else {
                    // ⚠️ FALLBACK: Purchase not found (client may have closed browser)
                    // Log for manual review but don't auto-approve
                    console.warn(`Purchase not found for webhook: ${orderId}. Manual review needed.`);

                    // Store webhook data for admin review
                    await supabase
                        .from('webhook_events')
                        .insert({
                            event_type: eventType,
                            order_id: orderId,
                            payment_key: paymentKey,
                            amount: amount,
                            status: status,
                            raw_data: data,
                            needs_review: true
                        })
                        .catch(err => console.error("Failed to log webhook event:", err));
                }
            }
        }

        return new Response(JSON.stringify({ received: true }), {
            headers: { "Content-Type": "application/json" },
        });

    } catch (error) {
        console.error("Webhook Error:", error);
        return new Response(
            JSON.stringify({ error: "Internal server error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
        );
    }
});
