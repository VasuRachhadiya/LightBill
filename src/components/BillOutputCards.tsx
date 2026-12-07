import { ArrowDownRight, ArrowUpRight, Gauge, Receipt, Zap } from 'lucide-react';
import {
  BILL_LABELS,
  formatJavaDouble,
  type BillResult,
} from '../lib/billCalculator';
import { AnimatedNumber } from './AnimatedNumber';
import { SpotlightCard } from './SpotlightCard';

interface BillOutputCardsProps {
  result: BillResult | null;
  currencyPrefix: string;
  hasDivisionError: boolean;
}

export function BillOutputCards({
  result,
  currencyPrefix,
  hasDivisionError,
}: BillOutputCardsProps) {
  const isValid = result !== null && !hasDivisionError;

  const telemetryItems = [
    {
      label: BILL_LABELS.up_unit.output,
      code: BILL_LABELS.up_unit.code,
      value: isValid ? String(result.up_unit) : '—',
      sub: 'Current meter reading',
    },
    {
      label: BILL_LABELS.old_up_unit.output,
      code: BILL_LABELS.old_up_unit.code,
      value: isValid ? String(result.old_up_unit) : '—',
      sub: 'Previous meter reading',
    },
    {
      label: BILL_LABELS.used_up_unit.output,
      code: BILL_LABELS.used_up_unit.code,
      value: isValid ? String(result.used_up_unit) : '—',
      sub: 'up_unit - old_up_unit',
      accent: 'amber',
    },
    {
      label: BILL_LABELS.total_unit.output,
      code: BILL_LABELS.total_unit.code,
      value: isValid ? String(result.total_unit) : '—',
      sub: 'Main meter reading difference',
    },
    {
      label: BILL_LABELS.total_bill.output,
      code: BILL_LABELS.total_bill.code,
      value: isValid ? (
        <AnimatedNumber
          value={result.total_bill}
          prefix={currencyPrefix}
          decimals={2}
        />
      ) : (
        '—'
      ),
      sub: isValid ? `Exact: ${formatJavaDouble(result.total_bill)}` : 'Bill total',
    },
    {
      label: BILL_LABELS.one_unit_price.output,
      code: BILL_LABELS.one_unit_price.code,
      value: isValid ? (
        <AnimatedNumber
          value={result.one_unit_price}
          prefix={currencyPrefix}
          decimals={4}
        />
      ) : (
        '—'
      ),
      sub: isValid
        ? `Exact: ${formatJavaDouble(result.one_unit_price)}`
        : 'total_bill / total_unit',
      accent: 'sky',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Hero Split Result Cards: Up Bill & Down Bill */}
      <div className="grid gap-4 sm:grid-cols-2">
        {/* Up Bill Card */}
        <SpotlightCard className="min-w-0 overflow-hidden p-4 ring-1 ring-amber-500/35 sm:p-5 dark:ring-amber-400/30">
          <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-amber-500/20 blur-2xl animate-pulse-aura" />
          <div className="relative flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-700 dark:text-amber-300">
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">*****--- {BILL_LABELS.up_bill.output} ---*****</span>
              </div>
              <h3 className="mt-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                {BILL_LABELS.up_bill.output}{' '}
                <code className="ml-1 rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                  {BILL_LABELS.up_bill.code}
                </code>
              </h3>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-md shadow-amber-500/25">
              <Zap className="h-5 w-5" />
            </span>
          </div>

          <div className="relative mt-4">
            <div className="font-mono text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-amber-200">
              {isValid ? (
                <AnimatedNumber
                  value={result.up_bill}
                  prefix={currencyPrefix}
                  decimals={2}
                />
              ) : (
                '—'
              )}
            </div>
            <p className="mt-1.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
              {isValid
                ? `Exact double: ${formatJavaDouble(result.up_bill)}`
                : 'used_up_unit * one_unit_price'}
            </p>
          </div>
        </SpotlightCard>

        {/* Down Bill Card */}
        <SpotlightCard className="min-w-0 overflow-hidden p-4 ring-1 ring-cyan-500/35 sm:p-5 dark:ring-cyan-400/30">
          <div className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rounded-full bg-cyan-500/20 blur-2xl animate-pulse-aura" />
          <div className="relative flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-cyan-700 dark:text-cyan-300">
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Remaining Balance Share</span>
              </div>
              <h3 className="mt-2.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                {BILL_LABELS.down_bill.output}{' '}
                <code className="ml-1 rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                  {BILL_LABELS.down_bill.code}
                </code>
              </h3>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-slate-950 shadow-md shadow-cyan-500/25">
              <Receipt className="h-5 w-5" />
            </span>
          </div>

          <div className="relative mt-4">
            <div className="font-mono text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-cyan-200">
              {isValid ? (
                <AnimatedNumber
                  value={result.down_bill}
                  prefix={currencyPrefix}
                  decimals={2}
                />
              ) : (
                '—'
              )}
            </div>
            <p className="mt-1.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
              {isValid
                ? `Exact double: ${formatJavaDouble(result.down_bill)}`
                : 'total_bill - up_bill'}
            </p>
          </div>
        </SpotlightCard>
      </div>

      {/* 6-Card Detailed Meter Breakdown */}
      <SpotlightCard className="min-w-0 p-4 sm:p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-sky-500" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Original Bill Telemetry Values
            </h3>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Preserved 1:1 from Bill.java
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {telemetryItems.map((item) => (
            <div
              key={item.code}
              className="min-w-0 rounded-xl border border-slate-200/80 bg-white/60 p-3.5 transition hover:border-slate-300 dark:border-slate-800/80 dark:bg-slate-900/65 dark:hover:border-slate-700"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {item.label}
                </span>
                <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {item.code}
                </code>
              </div>
              <div
                className={`mt-2 font-mono text-xl font-bold tabular-nums ${
                  item.accent === 'amber'
                    ? 'text-amber-600 dark:text-amber-300'
                    : item.accent === 'sky'
                      ? 'text-sky-600 dark:text-sky-300'
                      : 'text-slate-900 dark:text-white'
                }`}
              >
                {item.value}
              </div>
              <div className="mt-1 truncate font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
}
