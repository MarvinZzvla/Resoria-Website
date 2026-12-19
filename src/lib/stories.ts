export function newestFirst<T extends { publishedAt?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));
}
