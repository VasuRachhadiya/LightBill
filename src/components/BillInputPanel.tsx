import {
  AlertTriangle,
  BookmarkPlus,
  Calculator,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { BILL_LABELS } from '../lib/billCalculator';
import { SpotlightCard } from './SpotlightCard';

export interface BillFormValues {
  up_unit: string;
  old_up_unit: string;
  total_bill: string;
  total_unit: string;
}

interface BillInputPanelProps {
  values: BillFormValues;
  onChange: (field: keyof BillFormValues, value: string) => void;
  onLoadSample: () => void;
  onClear: () => void;
  onSaveBill: () => void;
  canSave: boolean;
  currencyPrefix: string;
  usedUpPreview: number | null;
  hasDivisionError: boolean;
  warnings: string[];
}

export function BillInputPanel({
  values,
  onChange,
  onLoadSample,
  onClear,
  onSaveBill,
  canSave,
  currencyPrefix,
  usedUpPreview,
  hasDivisionError,
  warnings,
}: BillInputPanelProps) {
  return (
    <SpotlightCard className="min-w-0 p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500 ring-1 ring-sky-500/30">
            <Calculator className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
              Meter &amp; Bill Inputs
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Exact{' '}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px] dark:bg-slate-800">
                Bill.java
              </code>{' '}
              fields &amp; order
            </p>
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onLoadSample}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-500/20 dark:text-amber-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Sample
            </button>
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/70 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (canSave) onSaveBill();
        }}
        className="space-y-4"
      >
        {/* 1. up_unit */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="up_unit"
              className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              {BILL_LABELS.up_unit.prompt}
            </label>
            <code className="rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-300">
              {BILL_LABELS.up_unit.code}
            </code>
          </div>
          <div className="relative">
            <input
              id="up_unit"
              name="up_unit"
              type="number"
              step="1"
              inputMode="numeric"
              placeholder="e.g. 1480"
              value={values.up_unit}
              onChange={(e) => onChange('up_unit', e.target.value)}
              className="w-full rounded-xl border border-slate-300/90 bg-white/85 px-4 py-3 pr-16 font-mono text-base font-medium text-slate-900 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
            />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 font-mono text-xs text-slate-400">
              int
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Display label: {BILL_LABELS.up_unit.output}
          </p>
        </div>

        {/* 2. old_up_unit */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="old_up_unit"
              className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              {BILL_LABELS.old_up_unit.prompt}
            </label>
            <code className="rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-300">
              {BILL_LABELS.old_up_unit.code}
            </code>
          </div>
          <div className="relative">
            <input
              id="old_up_unit"
              name="old_up_unit"
              type="number"
              step="1"
              inputMode="numeric"
              placeholder="e.g. 1320"
              value={values.old_up_unit}
              onChange={(e) => onChange('old_up_unit', e.target.value)}
              className="w-full rounded-xl border border-slate-300/90 bg-white/85 px-4 py-3 pr-16 font-mono text-base font-medium text-slate-900 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/15 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
            />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 font-mono text-xs text-slate-400">
              int
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Display label: {BILL_LABELS.old_up_unit.output}
            </p>
            {usedUpPreview !== null && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 ring-1 ring-amber-500/25 dark:text-amber-300">
                {BILL_LABELS.used_up_unit.output} ({BILL_LABELS.used_up_unit.code}):{' '}
                {usedUpPreview}
              </span>
            )}
          </div>
        </div>

        {/* 3. total_bill */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="total_bill"
              className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              {BILL_LABELS.total_bill.prompt}
            </label>
            <code className="rounded-md bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-700 ring-1 ring-sky-500/20 dark:text-sky-300">
              {BILL_LABELS.total_bill.code}
            </code>
          </div>
          <div className="relative">
            {currencyPrefix && (
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-mono text-base font-semibold text-slate-500 dark:text-slate-400">
                {currencyPrefix}
              </span>
            )}
            <input
              id="total_bill"
              name="total_bill"
              type="number"
              step="any"
              inputMode="decimal"
              placeholder="e.g. 3840"
              value={values.total_bill}
              onChange={(e) => onChange('total_bill', e.target.value)}
              className={`w-full rounded-xl border border-slate-300/90 bg-white/85 py-3 pr-20 font-mono text-base font-medium text-slate-900 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-500/15 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 ${
                currencyPrefix ? 'pl-9' : 'pl-4'
              }`}
            />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 font-mono text-xs text-slate-400">
              double
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Display label: {BILL_LABELS.total_bill.output}
          </p>
        </div>

        {/* 4. total_unit */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="total_unit"
              className="text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              {BILL_LABELS.total_unit.prompt}
            </label>
            <code className="rounded-md bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-700 ring-1 ring-sky-500/20 dark:text-sky-300">
              {BILL_LABELS.total_unit.code}
            </code>
          </div>
          <div className="relative">
            <input
              id="total_unit"
              name="total_unit"
              type="number"
              step="1"
              inputMode="numeric"
              placeholder="e.g. 480"
              value={values.total_unit}
              onChange={(e) => onChange('total_unit', e.target.value)}
              className={`w-full rounded-xl border bg-white/85 px-4 py-3 pr-16 font-mono text-base font-medium text-slate-900 shadow-xs outline-none transition placeholder:text-slate-400 focus:ring-4 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500 ${
                hasDivisionError
                  ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/15'
                  : 'border-slate-300/90 focus:border-sky-500 focus:ring-sky-500/15 dark:border-slate-700/80 dark:focus:border-sky-400'
              }`}
            />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 font-mono text-xs text-slate-400">
              int
            </span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Display label: {BILL_LABELS.total_unit.output}
          </p>
        </div>

        {/* Validation / Non-blocking advisory notices */}
        {hasDivisionError && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <code className="font-semibold">total_unit</code> cannot be{' '}
              <code className="font-semibold">0</code> because{' '}
              <code>one_unit_price = total_bill / total_unit</code>.
            </span>
          </div>
        )}

        {!hasDivisionError && warnings.length > 0 && (
          <div className="space-y-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-300">
            {warnings.map((warn) => (
              <div key={warn} className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{warn}</span>
              </div>
            ))}
          </div>
        )}

        <button
          type="submit"
          disabled={!canSave}
          className="no-print inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-sky-500 px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <BookmarkPlus className="h-4 w-4" />
          Save LightBill Snapshot to History
        </button>
      </form>
    </SpotlightCard>
  );
}
