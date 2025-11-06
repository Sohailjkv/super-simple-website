import formatCurrency from "../../scripts/utils/money.js";

describe('test suite: formatCurrency',() => {
  it('converts cents to dollars',() => {
    // expects gives us an object whose method toEqual compares the two values.
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('works with zero',() => {
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('rounds up to the nearest cent',() => {
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });

  it('rounds down to nearest cent',() => {
    expect(formatCurrency(2000.1)).toEqual('20.00');
  });
  it('rounds up a -ve value', () => {
    expect(formatCurrency(-2000.4)).toEqual('-20.00');
  });
  it('rounds down a -ve value',() => {
    expect(formatCurrency(-2000.9)).toEqual('-20.01');
  });
});