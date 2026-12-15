import type { BillResult } from './billCalculator';

export interface StoredBillEntry {
  id: string;
  savedAt: string;
  result: BillResult;
}

const MAX_HISTORY_ITEMS = 20;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

export function isValidBillResult(value: unknown): value is BillResult {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    isFiniteNumber(record.up_unit) &&
    isFiniteNumber(record.old_up_unit) &&
    isFiniteNumber(record.used_up_unit) &&
    isFiniteNumber(record.total_bill) &&
    isFiniteNumber(record.total_unit) &&
    record.total_unit !== 0 &&
    isFiniteNumber(record.one_unit_price) &&
    isFiniteNumber(record.up_bill) &&
    isFiniteNumber(record.down_bill)
  );
}

export function isValidStoredBillEntry(value: unknown): value is StoredBillEntry {
  if (typeof value !== 'object' || value === null) return false;
  const entry = value as Record<string, unknown>;
  if (typeof entry.id !== 'string' || entry.id.length === 0 || entry.id.length > 64) {
    return false;
  }
  if (typeof entry.savedAt !== 'string' || Number.isNaN(Date.parse(entry.savedAt))) {
    return false;
  }
  return isValidBillResult(entry.result);
}

/**
 * Safely parses and validates persisted bill snapshots from browser localStorage,
 * discarding malformed, non-finite, or oversized payloads.
 */
export function parseSavedHistoryJson(raw: string | null): StoredBillEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid: StoredBillEntry[] = [];
    for (const item of parsed) {
      if (isValidStoredBillEntry(item)) {
        valid.push({
          id: item.id,
          savedAt: item.savedAt,
          result: {
            up_unit: item.result.up_unit,
            old_up_unit: item.result.old_up_unit,
            used_up_unit: item.result.used_up_unit,
            total_bill: item.result.total_bill,
            total_unit: item.result.total_unit,
            one_unit_price: item.result.one_unit_price,
            up_bill: item.result.up_bill,
            down_bill: item.result.down_bill,
          },
        });
      }
      if (valid.length >= MAX_HISTORY_ITEMS) break;
    }
    return valid;
  } catch {
    return [];
  }
}
