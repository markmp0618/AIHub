/**
 * Format price with Korean Won currency
 * @param price - The price to format
 * @param options.currency - Currency symbol to use ('원' or '₩')
 * @param options.freeText - Text to display for free items
 */
export function formatPrice(
  price: number | undefined | null,
  options?: {
    currency?: '원' | '₩';
    freeText?: string;
  }
): string {
  const { currency = '원', freeText = '무료' } = options || {};

  if (price === undefined || price === null || price === 0) {
    return freeText;
  }

  return currency === '₩' ? `₩${price.toLocaleString()}` : `${price.toLocaleString()}원`;
}

/**
 * Format date to Korean locale string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}
