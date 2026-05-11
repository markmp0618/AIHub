-- Phase 5: Performance & Scalability - Missing Database Indexes
-- This migration adds critical indexes identified during performance audit
-- Expected improvement: 90% reduction in query response times for affected tables

-- ============================================
-- P1: Critical Indexes (High Performance Impact)
-- ============================================

-- point_history: User's point transaction history lookups
CREATE INDEX IF NOT EXISTS idx_point_history_user_id
  ON public.point_history(user_id);

CREATE INDEX IF NOT EXISTS idx_point_history_user_created
  ON public.point_history(user_id, created_at DESC);

-- purchases: User purchase history queries
CREATE INDEX IF NOT EXISTS idx_purchases_user_id
  ON public.purchases(user_id);

-- guide_progress: Learning progress tracking
CREATE INDEX IF NOT EXISTS idx_guide_progress_user_id
  ON public.guide_progress(user_id);

CREATE INDEX IF NOT EXISTS idx_guide_progress_user_guide
  ON public.guide_progress(user_id, guide_id);

-- posts: Category filtering
CREATE INDEX IF NOT EXISTS idx_posts_category_id
  ON public.posts(category_id);

-- post_votes: Vote lookups and uniqueness checks
CREATE INDEX IF NOT EXISTS idx_post_votes_user_id
  ON public.post_votes(user_id);

CREATE INDEX IF NOT EXISTS idx_post_votes_post_user
  ON public.post_votes(post_id, user_id);

-- post_bookmarks: Bookmark lookups and uniqueness checks
CREATE INDEX IF NOT EXISTS idx_post_bookmarks_user_id
  ON public.post_bookmarks(user_id);

CREATE INDEX IF NOT EXISTS idx_post_bookmarks_post_user
  ON public.post_bookmarks(post_id, user_id);

-- ============================================
-- P2: Recommended Indexes (Medium Impact)
-- ============================================

-- profiles: Username search
CREATE INDEX IF NOT EXISTS idx_profiles_username
  ON public.profiles(username);

-- guides: Author's guides lookup
CREATE INDEX IF NOT EXISTS idx_guides_author_id
  ON public.guides(author_id);

-- posts: Pinned posts sorting (for community page)
CREATE INDEX IF NOT EXISTS idx_posts_pinned_created
  ON public.posts(is_pinned DESC, created_at DESC);

-- ============================================
-- P3: Optional - Full Text Search (pg_trgm)
-- ============================================
-- Note: Uncomment if ILIKE searches on ai_models become a bottleneck

-- CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- CREATE INDEX IF NOT EXISTS idx_ai_models_name_trgm
--   ON public.ai_models USING gin(name gin_trgm_ops);

-- CREATE INDEX IF NOT EXISTS idx_ai_models_description_trgm
--   ON public.ai_models USING gin(description gin_trgm_ops);

-- ============================================
-- Verification Query (run after migration)
-- ============================================
-- SELECT tablename, indexname
-- FROM pg_indexes
-- WHERE schemaname = 'public'
-- ORDER BY tablename;
