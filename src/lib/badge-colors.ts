/**
 * Centralized badge color mappings for consistent UI across components
 */

// Platform colors for AI tools
export const PLATFORM_COLORS = {
  GPT: 'bg-emerald-100 text-emerald-700',
  Claude: 'bg-orange-100 text-orange-700',
  Gemini: 'bg-blue-100 text-blue-700',
  Perplexity: 'bg-cyan-100 text-cyan-700',
} as const;

// Complexity/Difficulty colors
export const COMPLEXITY_COLORS = {
  Simple: 'bg-emerald-100 text-emerald-700',
  Beginner: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Complex: 'bg-rose-100 text-rose-700',
  Advanced: 'bg-rose-100 text-rose-700',
} as const;

// Semantic colors for general badges
export const SEMANTIC_COLORS = {
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  error: 'bg-rose-100 text-rose-700',
  info: 'bg-blue-100 text-blue-700',
  neutral: 'bg-slate-100 text-slate-700',
} as const;

// Combined badge color map
export const BADGE_COLOR_MAP = {
  ...PLATFORM_COLORS,
  ...COMPLEXITY_COLORS,
  ...SEMANTIC_COLORS,
} as const;

type BadgeColorKey = keyof typeof BADGE_COLOR_MAP;

/**
 * Get badge color classes by key
 * @param key - The badge key (platform, complexity, or semantic)
 * @returns Tailwind classes for the badge
 */
export function getBadgeColor(key: string): string {
  return BADGE_COLOR_MAP[key as BadgeColorKey] || 'bg-slate-100 text-slate-700';
}

/**
 * Get platform-specific color classes
 */
export function getPlatformColor(platform: string): string {
  return PLATFORM_COLORS[platform as keyof typeof PLATFORM_COLORS] || 'bg-slate-100 text-slate-700';
}

/**
 * Get complexity/difficulty color classes
 */
export function getComplexityColor(complexity: string): string {
  return (
    COMPLEXITY_COLORS[complexity as keyof typeof COMPLEXITY_COLORS] || 'bg-slate-100 text-slate-700'
  );
}
