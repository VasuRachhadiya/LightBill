export interface BillInput {
  up_unit: number;
  old_up_unit: number;
  total_bill: number;
  total_unit: number;
}

export interface BillResult {
  up_unit: number;
  old_up_unit: number;
  used_up_unit: number;
  total_bill: number;
  total_unit: number;
  one_unit_price: number;
  up_bill: number;
  down_bill: number;
}

export const BILL_LABELS = {
  up_unit: {
    prompt: 'Enter Current Up Unit',
    output: 'Up Unit (Current)',
    code: 'up_unit',
  },
  old_up_unit: {
    prompt: 'Enter Previous Up Unit',
    output: 'Up Unit (Previous)',
    code: 'old_up_unit',
  },
  used_up_unit: {
    output: 'Used Unit (Up)',
    code: 'used_up_unit',
  },
  total_bill: {
    prompt: 'Enter Total Bill Amount',
    output: 'Total Bill',
    code: 'total_bill',
  },
  total_unit: {
    prompt: 'Enter Total Used Unit (Reading Difference)',
    output: 'Total Unit (Reading Difference)',
    code: 'total_unit',
  },
  one_unit_price: {
    output: '1 Unit Price',
    code: 'one_unit_price',
  },
  up_bill: {
    output: 'Up Bill',
    code: 'up_bill',
  },
  down_bill: {
    output: 'Down Bill',
    code: 'down_bill',
  },
} as const;

/**
 * Exact translation of Bill.java calculation logic.
 * Preserves variable names, order of operations, and IEEE-754 double precision.
 */
export function calculateLightBill(input: BillInput): BillResult {
  const up_unit = Math.trunc(input.up_unit);
  const old_up_unit = Math.trunc(input.old_up_unit);
  const used_up_unit = up_unit - old_up_unit;
  const total_bill = input.total_bill;
  const total_unit = Math.trunc(input.total_unit);
  const one_unit_price = total_bill / total_unit;
  const up_bill = used_up_unit * one_unit_price;
  const down_bill = total_bill - up_bill;

  return {
    up_unit,
    old_up_unit,
    used_up_unit,
    total_bill,
    total_unit,
    one_unit_price,
    up_bill,
    down_bill,
  };
}

/**
 * Formats double numbers similarly to Java's Double.toString for clean precision display
 * (shows ".0" for whole numbers when matching console output).
 */
export function formatJavaDouble(value: number): string {
  if (!Number.isFinite(value)) return String(value);
  return Number.isInteger(value) ? `${value}.0` : String(value);
}

/**
 * Generates the exact console output layout produced by Bill.java.
 */
export function formatBillConsoleOutput(result: BillResult): string {
  return [
    `Up Unit (Current) : ${result.up_unit}`,
    `Up Unit (Previous) : ${result.old_up_unit}`,
    `Used Unit (Up) :${result.used_up_unit}`,
    `Total Unit (Reading Difference): ${result.total_unit}`,
    `Total Bill : ${formatJavaDouble(result.total_bill)}`,
    '',
    `1 Unit Price : ${formatJavaDouble(result.one_unit_price)}`,
    '',
    `*****--- Up Bill : ${formatJavaDouble(result.up_bill)} ---*****`,
    '',
    `Down Bill : ${formatJavaDouble(result.down_bill)}`,
  ].join('\n');
}

export function formatAmount(value: number, prefix = '', decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return prefix ? `${prefix}${formatted}` : formatted;
}

export function formatShareSummary(result: BillResult, prefix = ''): string {
  const p = prefix;
  return [
    'LightBill Split Summary',
    '-----------------------',
    `Up Unit (Current) : ${result.up_unit}`,
    `Up Unit (Previous) : ${result.old_up_unit}`,
    `Used Unit (Up) : ${result.used_up_unit}`,
    `Total Unit (Reading Difference) : ${result.total_unit}`,
    `Total Bill : ${p}${formatAmount(result.total_bill)}`,
    `1 Unit Price : ${p}${formatAmount(result.one_unit_price, '', 4)}`,
    `Up Bill : ${p}${formatAmount(result.up_bill)}`,
    `Down Bill : ${p}${formatAmount(result.down_bill)}`,
  ].join('\n');
}
