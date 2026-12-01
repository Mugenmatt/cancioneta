import { FLOW_CARD_WIDTH, flowScrollOffset, nearestFlowIndex } from '@/design/flowRail';
import { fontSizes, spacing } from '@/design/tokens';

describe('carril del recorrido en la home', () => {
  it('avanza de a una tarjeta con la flecha y la separación del carril', () => {
    const step = FLOW_CARD_WIDTH + fontSizes.small + spacing.sm * 2;
    expect(flowScrollOffset(0)).toBe(0);
    expect(flowScrollOffset(1)).toBe(FLOW_CARD_WIDTH + spacing.sm);
    expect(flowScrollOffset(2) - flowScrollOffset(1)).toBe(step);
    expect(flowScrollOffset(3) - flowScrollOffset(2)).toBe(step);
  });

  it('encuentra la fase visible y nunca se sale del recorrido', () => {
    expect(nearestFlowIndex(0, 4)).toBe(0);
    expect(nearestFlowIndex(flowScrollOffset(3), 4)).toBe(3);
    expect(nearestFlowIndex(-20, 4)).toBe(0);
    expect(nearestFlowIndex(10000, 4)).toBe(3);
  });
});
