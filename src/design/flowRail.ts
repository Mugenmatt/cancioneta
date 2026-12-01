import { contentWidth, fontSizes, spacing } from './tokens';

export const FLOW_CARD_WIDTH = contentWidth.reading / 4;

export function flowScrollOffset(index: number): number {
  if (index <= 0) return 0;
  const firstCardEnd = FLOW_CARD_WIDTH + spacing.sm;
  const nextStep = FLOW_CARD_WIDTH + fontSizes.small + spacing.sm * 2;
  return firstCardEnd + (index - 1) * nextStep;
}

export function nearestFlowIndex(offsetX: number, count: number): number {
  let nearest = 0;
  for (let index = 1; index < count; index += 1) {
    if (Math.abs(flowScrollOffset(index) - offsetX) < Math.abs(flowScrollOffset(nearest) - offsetX)) {
      nearest = index;
    }
  }
  return nearest;
}
