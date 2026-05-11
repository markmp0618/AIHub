-- ============================================================================
-- EMERGENCY SECURITY FIXES - Phase 1 Audit Findings
-- ============================================================================
-- Generated: 2026-01-31
-- Severity: CRITICAL
-- Description: Fixes 11 CRITICAL and 6 HIGH severity vulnerabilities
-- ============================================================================

BEGIN;

-- ============================================================================
-- SECTION 1: PURCHASES TABLE - CRITICAL FIX
-- ============================================================================
-- Issue: WITH CHECK (true) allows anyone to insert/update payment records
-- Risk: Payment bypass, revenue loss
-- ============================================================================

-- Drop insecure policies
DROP POLICY IF EXISTS "Service role can insert purchases" ON public.purchases;
DROP POLICY IF EXISTS "Service role can update purchases" ON public.purchases;

-- Revoke direct access from client roles
REVOKE INSERT, UPDATE, DELETE ON public.purchases FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.purchases FROM anon;

-- Only Edge Functions (using Service Role) can modify purchases
-- No RLS policy needed - Service Role bypasses RLS

COMMENT ON TABLE public.purchases IS 'SECURITY: Only accessible via Edge Functions. Direct client access blocked.';

-- ============================================================================
-- SECTION 2: PRESET TABLES - OWNERSHIP VALIDATION
-- ============================================================================
-- Issue: INSERT policies only check authenticated role, not ownership
-- Risk: Malicious content injection, marketplace abuse
-- ============================================================================

-- Drop insecure policies
DROP POLICY IF EXISTS "Allow specific users to insert prompts" ON preset_prompt_templates;
DROP POLICY IF EXISTS "Allow specific users to insert agents" ON preset_agents;
DROP POLICY IF EXISTS "Allow specific users to insert workflows" ON preset_workflows;
DROP POLICY IF EXISTS "Allow specific users to insert designs" ON preset_designs;
DROP POLICY IF EXISTS "Allow specific users to insert templates" ON preset_templates;

-- Create secure policies with ownership validation
CREATE POLICY "Creators can insert own prompts" ON preset_prompt_templates
FOR INSERT WITH CHECK (
  auth.role() = 'authenticated' AND
  auth.uid() = user_id
);

CREATE POLICY "Creators can insert own agents" ON preset_agents
FOR INSERT WITH CHECK (
  auth.role() = 'authenticated' AND
  auth.uid() = user_id
);

CREATE POLICY "Creators can insert own workflows" ON preset_workflows
FOR INSERT WITH CHECK (
  auth.role() = 'authenticated' AND
  auth.uid() = user_id
);

CREATE POLICY "Creators can insert own designs" ON preset_designs
FOR INSERT WITH CHECK (
  auth.role() = 'authenticated' AND
  auth.uid() = user_id
);

CREATE POLICY "Creators can insert own templates" ON preset_templates
FOR INSERT WITH CHECK (
  auth.role() = 'authenticated' AND
  auth.uid() = user_id
);

-- Add UPDATE policies for owners
CREATE POLICY "Creators can update own prompts" ON preset_prompt_templates
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own agents" ON preset_agents
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own workflows" ON preset_workflows
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own designs" ON preset_designs
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Creators can update own templates" ON preset_templates
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- SECTION 3: CONTENT SUBMISSIONS - APPROVAL WORKFLOW FIX
-- ============================================================================
-- Issue: Any authenticated user can update any submission
-- Risk: Unauthorized approval, workflow bypass
-- ============================================================================

DROP POLICY IF EXISTS "Allow all authenticated users to update submissions" ON content_submissions;

-- Authors can only update their own pending submissions
CREATE POLICY "Authors can update own pending submissions" ON content_submissions
FOR UPDATE
USING (auth.uid() = user_id AND status = 'pending')
WITH CHECK (auth.uid() = user_id AND status = 'pending');

-- Moderators can update any submission
CREATE POLICY "Moderators can update any submission" ON content_submissions
FOR UPDATE
USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
)
WITH CHECK (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

-- ============================================================================
-- SECTION 4: ADMIN USERS TABLE - MISSING TABLE FIX
-- ============================================================================
-- Issue: guide_submissions policies reference non-existent admin_users table
-- Risk: Admin policies fail silently
-- ============================================================================

-- Create table if it doesn't exist
CREATE TABLE IF NOT EXISTS admin_users (
    email TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add role column if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'admin_users' AND column_name = 'role'
    ) THEN
        ALTER TABLE admin_users ADD COLUMN role TEXT DEFAULT 'admin';
    END IF;
END $$;

-- Add initial admin (REPLACE WITH YOUR EMAIL)
INSERT INTO admin_users (email, role)
VALUES ('admin@aihub.com', 'super_admin')
ON CONFLICT (email) DO NOTHING;

-- Enable RLS if not already enabled
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if exists to avoid conflicts
DROP POLICY IF EXISTS "Moderators can view admin_users" ON admin_users;

-- Only moderators can view admin list
CREATE POLICY "Moderators can view admin_users" ON admin_users
FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

-- ============================================================================
-- SECTION 5: PROFILES TABLE - PRIVACY PROTECTION
-- ============================================================================
-- Issue: SELECT USING (true) exposes all personal information
-- Risk: GDPR/Privacy law violations, PII exposure
-- ============================================================================

DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON profiles;

-- Create public profiles view (limited columns)
CREATE OR REPLACE VIEW public_profiles AS
SELECT
  id,
  username,
  avatar_url,
  bio,
  website,
  reputation,
  level,
  post_count,
  comment_count,
  is_verified,
  is_creator,
  created_at
FROM profiles;

-- Grant access to view
GRANT SELECT ON public_profiles TO anon, authenticated;

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can view own full profile" ON profiles;
DROP POLICY IF EXISTS "Moderators can view all profiles" ON profiles;

-- Users can view own full profile
CREATE POLICY "Users can view own full profile" ON profiles
FOR SELECT USING (auth.uid() = id);

-- Moderators can view all profiles
CREATE POLICY "Moderators can view all profiles" ON profiles
FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

-- ============================================================================
-- SECTION 6: STORAGE BUCKET - FOLDER STRUCTURE ENFORCEMENT
-- ============================================================================
-- Issue: submission-assets allows uploads without user folder structure
-- Risk: File namespace pollution, unauthorized access
-- ============================================================================

-- Drop insecure policies
DROP POLICY IF EXISTS "Authenticated Upload Submission Assets" ON storage.objects;
DROP POLICY IF EXISTS "Users Update Own Submission Assets" ON storage.objects;
DROP POLICY IF EXISTS "Users upload to own folder" ON storage.objects;
DROP POLICY IF EXISTS "Users update own files" ON storage.objects;
DROP POLICY IF EXISTS "Users delete own files" ON storage.objects;

-- Enforce user-specific folder structure: {user_id}/filename
CREATE POLICY "Users upload to own folder" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'submission-assets' AND
  auth.role() = 'authenticated' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users update own files" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'submission-assets' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

CREATE POLICY "Users delete own files" ON storage.objects
FOR DELETE USING (
  bucket_id = 'submission-assets' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- ============================================================================
-- SECTION 7: POST VIEWS - DUPLICATE PREVENTION
-- ============================================================================
-- Issue: WITH CHECK (true) allows unlimited view count manipulation
-- Risk: Trending posts manipulation, analytics fraud
-- ============================================================================

-- Create unique index to prevent duplicate views
CREATE UNIQUE INDEX IF NOT EXISTS idx_post_views_unique
ON post_views(
  post_id,
  COALESCE(user_id, '00000000-0000-0000-0000-000000000000'::uuid),
  COALESCE(ip_address, 'unknown')
);

-- ============================================================================
-- SECTION 8: GUIDE PROGRESS - MISSING POLICIES
-- ============================================================================
-- Issue: No INSERT/UPDATE policies for users to track their progress
-- Risk: Users cannot save learning progress
-- ============================================================================

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can insert own progress" ON guide_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON guide_progress;
DROP POLICY IF EXISTS "Users can insert own PE progress" ON prompt_engineering_progress;
DROP POLICY IF EXISTS "Users can update own PE progress" ON prompt_engineering_progress;

CREATE POLICY "Users can insert own progress" ON guide_progress
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress" ON guide_progress
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can insert own PE progress" ON prompt_engineering_progress
FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own PE progress" ON prompt_engineering_progress
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- SECTION 9: MODERATOR POWERS - DELETE INAPPROPRIATE CONTENT
-- ============================================================================
-- Issue: Only authors can delete posts/comments, moderators cannot
-- Risk: Cannot remove ToS violations, spam, illegal content
-- ============================================================================

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Moderators can delete any post" ON posts;
DROP POLICY IF EXISTS "Moderators can delete any comment" ON comments;

CREATE POLICY "Moderators can delete any post" ON posts
FOR DELETE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

CREATE POLICY "Moderators can delete any comment" ON comments
FOR DELETE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

-- ============================================================================
-- SECTION 10: REPORTS - VISIBILITY FOR REPORTERS
-- ============================================================================
-- Issue: Users cannot view their own submitted reports
-- Risk: Poor UX, no feedback on report status
-- ============================================================================

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can view own reports" ON post_reports;
DROP POLICY IF EXISTS "Moderators can view all post reports" ON post_reports;
DROP POLICY IF EXISTS "Users can view own comment reports" ON comment_reports;
DROP POLICY IF EXISTS "Moderators can view all comment reports" ON comment_reports;

CREATE POLICY "Users can view own reports" ON post_reports
FOR SELECT USING (auth.uid() = reporter_id);

CREATE POLICY "Moderators can view all post reports" ON post_reports
FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

CREATE POLICY "Users can view own comment reports" ON comment_reports
FOR SELECT USING (auth.uid() = reporter_id);

CREATE POLICY "Moderators can view all comment reports" ON comment_reports
FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_moderator = true)
);

-- ============================================================================
-- SECTION 11: USER ACHIEVEMENTS - PREVENT MANUAL INSERTION
-- ============================================================================
-- Issue: No protection against users manually granting themselves achievements
-- Risk: Gamification system abuse
-- ============================================================================

-- Revoke direct insert (only triggers/functions should grant achievements)
REVOKE INSERT ON user_achievements FROM authenticated;

-- ============================================================================
-- SECTION 12: POINT HISTORY - PREVENT MANUAL POINT MANIPULATION
-- ============================================================================
-- Issue: No protection against users manually adding points
-- Risk: Points system abuse, unfair leaderboards
-- ============================================================================

-- Revoke direct insert (only add_points_to_user() function should insert)
REVOKE INSERT ON point_history FROM authenticated;

-- ============================================================================
-- VERIFICATION QUERIES (Run after migration)
-- ============================================================================

-- Verify purchases table has no INSERT policies
-- SELECT policyname, policytype FROM pg_policies WHERE tablename = 'purchases' AND policytype = 'INSERT';
-- Expected: 0 rows

-- Verify preset tables have user_id check
-- SELECT policyname, policyqual FROM pg_policies WHERE tablename = 'preset_agents' AND policytype = 'INSERT';
-- Expected: Contains "auth.uid() = user_id"

-- Verify admin_users table exists
-- SELECT EXISTS (SELECT FROM information_schema.tables WHERE table_name = 'admin_users');
-- Expected: true

-- Verify public_profiles view exists
-- SELECT EXISTS (SELECT FROM information_schema.views WHERE table_name = 'public_profiles');
-- Expected: true

COMMIT;

-- ============================================================================
-- POST-MIGRATION CHECKLIST
-- ============================================================================
-- [ ] Run: supabase db push (or apply via Supabase Dashboard)
-- [ ] Verify: Test payment flow in staging
-- [ ] Verify: Test content submission workflow
-- [ ] Verify: Test moderator deletion powers
-- [ ] Monitor: Check Supabase logs for policy errors
-- [ ] Update: Regenerate TypeScript types (npm run supabase:types)
-- ============================================================================
