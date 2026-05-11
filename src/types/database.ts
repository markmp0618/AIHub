/**
 * Type aliases for Supabase database tables
 * These provide type-safe access to database rows without needing to cast as any
 */

// ============================================
// Core Types (Most commonly used)
// ============================================

export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  website: string | null;
  location: string | null;
  post_count: number;
  comment_count: number;
  reputation: number;
  is_verified: boolean;
  is_moderator: boolean;
  is_creator: boolean;
  level: number;
  experience_points: number;
  total_points: number;
  points_this_week: number;
  points_this_month: number;
  streak_days: number;
  last_activity_date: string | null;
  sales_count: number;
  creator_rating: number | null;
  creator_tags: string[] | null;
  representative_product: string | null;
  created_at: string;
  updated_at: string;
  last_seen_at: string | null;
}

export interface Purchase {
  id: string;
  user_id: string | null;
  order_id: string;
  item_type: string;
  item_id: string;
  amount: number;
  currency: string;
  payment_method: string | null;
  payment_key: string;
  status: string;
  raw_response: Record<string, unknown> | null;
  is_viewed: boolean;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
  creator_id: string | null;
}

export interface CreatorEarning {
  id: string;
  creator_id: string;
  purchase_id: string;
  total_amount: number;
  creator_amount: number;
  platform_amount: number;
  status: string;
  created_at: string;
}

export interface PaymentIntent {
  id: string;
  order_id: string;
  user_id: string;
  item_id: string;
  item_type: string;
  amount: number;
  status: string;
  metadata: Record<string, unknown> | null;
  expires_at: string;
  created_at: string;
  completed_at: string | null;
}

// ============================================
// Content Types
// ============================================

export interface Guide {
  id: number;
  title: string;
  description: string | null;
  summary: string | null;
  content: string | null;
  difficulty_level: string | null;
  is_premium: boolean;
  cover_image_url: string | null;
  image_url: string | null;
  estimated_time: number | null;
  view_count: number;
  ai_model_id: number | null;
  category_id: number | null;
  author_id: string | null;
  price: number;
  slug: string | null;
  is_published: boolean;
  // 추가 메타 정보
  target_audience: string[] | null;
  requirements: string[] | null;
  tags: string[] | null;
  platform: string | null;
  pricing_info: string | null;
  writing_purpose: string | null;
  one_line_summary: string | null;
  created_at: string;
  updated_at: string;
}

export interface GuideStep {
  id: number;
  guide_id: number;
  step_order: number;
  title: string;
  summary: string | null;
  content: string | null;
  // 구조화된 필드
  goal: string | null;
  done_when: string | null;
  why_matters: string | null;
  tips: string | null;
  checklist: string | null;
  // 계층 구조
  parent_step_id: number | null;
  section_type: string | null;
  created_at: string;
  updated_at: string;
}

export interface GuideSection {
  id: number;
  guide_id: number;
  section_type: string;
  section_order: number;
  title: string | null;
  content: string | null;
  data: Record<string, unknown> | unknown[] | null;
  created_at: string;
  updated_at: string;
}

export interface GuideScenario {
  id: number;
  guide_id: number;
  scenario_order: number;
  title: string;
  situation: string | null;
  goal: string | null;
  result: string | null;
  created_at: string;
  updated_at: string;
}

export interface GuidePrompt {
  id: number;
  step_id: number | null;
  label: string;
  text: string;
  provider: string | null;
  prompt_order: number;
  created_at: string;
  updated_at: string;
}

export interface GuideWorkbookField {
  id: number;
  step_id: number | null;
  field_key: string;
  field_type: string;
  label: string;
  placeholder: string | null;
  field_order: number;
  created_at: string;
  updated_at: string;
}

export interface GuideProgress {
  id: number;
  user_id: string;
  guide_id: number;
  step_id: number | null;
  completed: boolean;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PromptEngineeringProgress {
  id: number;
  user_id: string;
  chapter_id: number;
  completed: boolean;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AIModel {
  id: number;
  name: string;
  provider: string | null;
  description: string | null;
  logo_url: string | null;
  website_url?: string | null;
  version: string | null;
  average_rating: number;
  rating_count: number;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author_id: string;
  category: string;
  is_pinned: boolean;
  is_locked: boolean;
  view_count: number;
  like_count: number;
  comment_count: number;
  hot_score: number;
  answer_count: number;
  accepted_answer_id: number | null;
  images: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  post_id: number;
  author_id: string;
  content: string;
  parent_id: number | null;
  is_accepted: boolean;
  like_count: number;
  is_locked: boolean;
  created_at: string;
  updated_at: string;
}

// ============================================
// Preset Types
// ============================================

export interface PresetPromptTemplate {
  id: string;
  title: string;
  author: string;
  user_id: string | null;
  description: string | null;
  badges: { text: string; color?: string }[];
  tags: string[];
  one_liner: string;
  compatible_tools: string[];
  difficulty: string;
  prompt: string;
  prompt_en: string | null;
  variables: { name: string; placeholder: string; example: string }[];
  example_io: { input: string; output: string };
  tips: string[];
  price: number;
  created_at: string;
  updated_at: string;
}

export interface PresetAgent {
  id: string;
  title: string;
  author: string;
  user_id: string | null;
  description: string;
  description_en: string | null;
  platform: string;
  capabilities: string[];
  one_liner: string;
  tags: string[];
  example_questions: string[];
  url: string;
  instructions: string[];
  instructions_en: string[] | null;
  requirements: string[];
  example_conversation: { role: string; content: string }[];
  example_conversation_en: { role: string; content: string }[] | null;
  price: number;
  created_at: string;
  updated_at: string;
}

export interface PresetWorkflow {
  id: string;
  title: string;
  author: string;
  user_id: string | null;
  description: string;
  complexity: string;
  duration: string;
  apps: string[];
  one_liner: string;
  diagram_url: string | null;
  download_url: string | null;
  steps: { title: string; description: string }[];
  requirements: string[];
  credentials: string[];
  warnings: string[];
  price: number;
  created_at: string;
  updated_at: string;
}

export interface PresetDesign {
  id: string;
  title: string;
  author: string;
  user_id: string | null;
  one_liner: string;
  description: string | null;
  tags: string[];
  image_url: string;
  after_image_url: string | null;
  prompt_text: string;
  params: { key: string; value: string }[];
  input_tips: string[];
  price: number;
  created_at: string;
  updated_at: string;
}

export interface PresetTemplate {
  id: string;
  title: string;
  author: string;
  user_id: string | null;
  one_liner: string;
  category: string;
  price: number;
  includes: string[];
  image_url: string;
  preview_images: string[];
  tags: string[];
  preview_url: string | null;
  duplicate_url: string | null;
  setup_steps: string[];
  created_at: string;
  updated_at: string;
}

// ============================================
// Notification Types
// ============================================

export interface Notification {
  id: number;
  user_id: string;
  type: string;
  title: string;
  message: string;
  link: string | null;
  is_read: boolean;
  created_at: string;
}

// ============================================
// Feedback & Reports
// ============================================

export interface Feedback {
  id: number;
  user_id: string | null;
  trigger: string;
  entity_type: string | null;
  entity_id: string | null;
  rating: number;
  page_url: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

export interface PostReport {
  id: number;
  post_id: number;
  reporter_id: string;
  reason: string;
  description: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface CommentReport {
  id: number;
  comment_id: number;
  reporter_id: string;
  reason: string;
  description: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// Category Type
// ============================================

export interface Category {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// ============================================
// Joined/Composite Types
// ============================================

export interface GuideWithModel extends Guide {
  ai_models: Pick<AIModel, 'name' | 'logo_url' | 'website_url'> | null;
}

export interface GuideWithCategory extends Guide {
  categories: Pick<Category, 'name'> | null;
}

export interface GuideWithRelations extends Guide {
  ai_models: Pick<AIModel, 'name' | 'logo_url' | 'website_url'> | null;
  categories: Pick<Category, 'name'> | null;
  profiles: Pick<Profile, 'id' | 'username' | 'avatar_url'> | null;
}

export interface GuideWithSteps extends Guide {
  guide_steps: GuideStep[];
}

export interface GuideStepWithPrompts extends GuideStep {
  guide_prompts: GuidePrompt[];
  guide_workbook_fields: GuideWorkbookField[];
}

export interface PostWithAuthor extends Post {
  profiles: Pick<Profile, 'username' | 'avatar_url' | 'is_verified'> | null;
}

export interface CommentWithAuthor extends Comment {
  profiles: Pick<Profile, 'username' | 'avatar_url' | 'is_verified'> | null;
}

export interface PurchaseWithItem extends Purchase {
  item_title?: string;
  item_price?: number;
}

// ============================================
// Helper Types
// ============================================

export type ItemType =
  | 'guide'
  | 'preset_agent'
  | 'preset_workflow'
  | 'preset_prompt_template'
  | 'preset_design'
  | 'preset_template';

export type PaymentStatus = 'pending' | 'completed' | 'expired' | 'cancelled';

export type PurchaseStatus = 'PENDING' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';

export type ReportStatus = 'pending' | 'reviewed' | 'resolved' | 'dismissed';
