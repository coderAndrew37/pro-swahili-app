import type { GameItem } from "@/types/game";

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildOptions(items: readonly GameItem[]) {
  return items.map((item) => {
    const distractors = shuffle(items.filter((o) => o.id !== item.id))
      .slice(0, 3)
      .map((o) => o.swahili);
    return { itemId: item.id, opts: shuffle([item.swahili, ...distractors]) };
  });
}

export function getStars(correct: number, total: number): 0 | 1 | 2 | 3 {
  if (total === 0) return 0;
  const pct = correct / total;
  if (pct === 1) return 3;
  if (pct >= 0.75) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}
