import { convertFromEuro } from '../../core/utils/currency.utils';

describe('convertFromEuro', () => {
  it('converts positive euro amounts using the selected rate', () => {
    expect(convertFromEuro(100, 1.099)).toBeCloseTo(109.9);
  });

  it('preserves negative balances when converting', () => {
    expect(convertFromEuro(-100, 174.35)).toBeCloseTo(-17435);
  });
});
