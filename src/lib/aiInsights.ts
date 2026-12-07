export type InsightMode = 'skill' | 'project' | 'experience' | 'certification';

const insightCache = new Map<string, string>();

export async function fetchPortfolioInsight(
  mode: InsightMode,
  target: string,
  angle?: string
): Promise<string> {
  const cacheKey = `${mode}::${target}::${angle ?? ''}`;
  const cached = insightCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const response = await fetch('/api/portfolio-insights', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mode, target, angle }),
  });

  const data = (await response.json()) as { insight?: string; error?: string };
  if (!response.ok || !data.insight) {
    throw new Error(
      data.error || 'Unable to generate AI insight right now. Please try again.'
    );
  }

  insightCache.set(cacheKey, data.insight);
  return data.insight;
}
