-- Phase 2: Creator Earnings table + handle_new_purchase RPC update
-- Applied to production via Supabase MCP on 2026-02-02

-- 1. Creator Earnings table
CREATE TABLE IF NOT EXISTS creator_earnings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_id UUID NOT NULL REFERENCES auth.users(id),
    purchase_id UUID NOT NULL REFERENCES purchases(id),
    total_amount INTEGER NOT NULL,
    creator_amount INTEGER NOT NULL,
    platform_amount INTEGER NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'settled')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_creator_earnings_creator_id ON creator_earnings(creator_id);
CREATE INDEX idx_creator_earnings_purchase_id ON creator_earnings(purchase_id);
CREATE INDEX idx_creator_earnings_status ON creator_earnings(status);

ALTER TABLE creator_earnings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "creators_view_own_earnings" ON creator_earnings
    FOR SELECT USING (auth.uid() = creator_id);

CREATE POLICY "service_insert_earnings" ON creator_earnings
    FOR INSERT WITH CHECK (false);

-- 2. Updated handle_new_purchase with 80/20 earnings split
CREATE OR REPLACE FUNCTION handle_new_purchase(
    p_user_id UUID,
    p_order_id TEXT,
    p_item_type TEXT,
    p_item_id TEXT,
    p_amount INTEGER,
    p_payment_key TEXT,
    p_payment_method TEXT DEFAULT 'CARD',
    p_raw_response JSONB DEFAULT '{}'
) RETURNS JSONB
LANGUAGE plpgsql SECURITY DEFINER
AS $$
DECLARE
    existing_purchase JSONB;
    new_purchase_id UUID;
    v_creator_id UUID;
    v_creator_amount INTEGER;
    v_platform_amount INTEGER;
BEGIN
    SELECT to_jsonb(p) INTO existing_purchase
    FROM purchases p
    WHERE p.order_id = p_order_id;

    IF existing_purchase IS NOT NULL THEN
        RETURN jsonb_build_object(
            'status', 'success',
            'message', 'Purchase already exists (Idempotent)',
            'data', existing_purchase
        );
    END IF;

    IF p_item_type = 'guide' THEN
        v_creator_id := NULL;
    ELSIF p_item_type = 'preset_agent' THEN
        SELECT user_id INTO v_creator_id FROM preset_agents WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_workflow' THEN
        SELECT user_id INTO v_creator_id FROM preset_workflows WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_prompt_template' THEN
        SELECT user_id INTO v_creator_id FROM preset_prompt_templates WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_design' THEN
        SELECT user_id INTO v_creator_id FROM preset_designs WHERE id = p_item_id;
    ELSIF p_item_type = 'preset_template' THEN
        SELECT user_id INTO v_creator_id FROM preset_templates WHERE id = p_item_id;
    END IF;

    INSERT INTO purchases (
        user_id, order_id, item_type, item_id, amount,
        payment_key, payment_method, status, raw_response,
        paid_at, creator_id
    ) VALUES (
        p_user_id, p_order_id, p_item_type, p_item_id, p_amount,
        p_payment_key, p_payment_method, 'COMPLETED', p_raw_response,
        NOW(), v_creator_id
    ) RETURNING id INTO new_purchase_id;

    -- Auto-insert creator earnings (80% creator / 20% platform)
    IF v_creator_id IS NOT NULL AND p_amount > 0 THEN
        v_creator_amount := FLOOR(p_amount * 0.8);
        v_platform_amount := p_amount - v_creator_amount;

        INSERT INTO creator_earnings (
            creator_id, purchase_id, total_amount, creator_amount, platform_amount
        ) VALUES (
            v_creator_id, new_purchase_id, p_amount, v_creator_amount, v_platform_amount
        );
    END IF;

    RETURN jsonb_build_object(
        'status', 'success',
        'message', 'Purchase recorded successfully',
        'purchase_id', new_purchase_id
    );

EXCEPTION WHEN OTHERS THEN
    RAISE;
END;
$$;
