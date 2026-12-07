import { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  History,
  Printer,
  Terminal,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  formatAmount,
  formatBillConsoleOutput,
  formatJavaDouble,
  formatShareSummary,
  type BillResult,
} from '../lib/billCalculator';
import { SpotlightCard } from './SpotlightCard';

export interface SavedBillEntry {
  id: string;
  savedAt: string;
  result: BillResult;
}

interface FormulaAndConsoleDrawerProps {
  result: BillResult | null;
  currencyPrefix: string;
  hasDivisionError: boolean;
  history: SavedBillEntry[];
  onLoadHistoryItem: (entry: SavedBillEntry) => void;
  onDeleteHistoryItem: (id: string) => void;
  onClearHistory: () => void;
}

type DrawerTab = 'formula' | 'console' | 'history';

export function FormulaAndConsoleDrawer({
  result,
  currencyPrefix,
  hasDivisionError,
  history,
  onLoadHistoryItem,
  onDeleteHistoryItem,
  onClearHistory,
}: FormulaAndConsoleDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('formula');
  const [copiedType, setCopiedType] = useState<'summary' | 'console' | null>(null);

  const isValid = result !== null && !hasDivisionError;

  const copyText = async (text: string, type: 'summary' | 'console') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <SpotlightCard className="min-w-0 p-4 sm:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="LightBill Logic and History Views"
          className="no-print grid w-full grid-cols-3 rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 sm:inline-flex sm:w-auto dark:border-slate-800 dark:bg-slate-900/90"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'formula'}
            onClick={() => setActiveTab('formula')}
            className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition sm:px-3 ${
              activeTab === 'formula'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Code2 className="h-3.5 w-3.5 shrink-0 text-amber-500" />
            <span className="truncate sm:hidden">Formula</span>
            <span className="hidden sm:inline">Bill.java Formula Trace</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'console'}
            onClick={() => setActiveTab('console')}
            className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition sm:px-3 ${
              activeTab === 'console'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Terminal className="h-3.5 w-3.5 shrink-0 text-sky-500" />
            <span className="truncate sm:hidden">Console</span>
            <span className="hidden sm:inline">Console Output</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition sm:px-3 ${
              activeTab === 'history'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <History className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            <span className="truncate">History ({history.length})</span>
          </button>
        </div>

        {/* Utility Actions */}
        <div className="no-print grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
          <button
            type="button"
            disabled={!isValid}
            onClick={() =>
              isValid &&
              copyText(formatShareSummary(result, currencyPrefix), 'summary')
            }
            className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/75 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {copiedType === 'summary' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Summary
              </>
            )}
          </button>
          <button
            type="button"
            disabled={!isValid}
            onClick={() => window.print()}
            className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/75 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Slip
          </button>
        </div>
      </div>

      {/* Tab 1: Formula Trace */}
      {activeTab === 'formula' && (
        <div className="grid gap-3 md:grid-cols-2">
          {[
            {
              step: '01',
              code: 'int used_up_unit = up_unit - old_up_unit;',
              evalText: isValid
                ? `${result.up_unit} - ${result.old_up_unit} = ${result.used_up_unit}`
                : 'Awaiting inputs',
              tone: 'amber',
            },
            {
              step: '02',
              code: 'double one_unit_price = total_bill / total_unit;',
              evalText: isValid
                ? `${formatJavaDouble(result.total_bill)} / ${result.total_unit} = ${formatJavaDouble(result.one_unit_price)}`
                : 'Awaiting inputs',
              tone: 'sky',
            },
            {
              step: '03',
              code: 'double up_bill = used_up_unit * one_unit_price;',
              evalText: isValid
                ? `${result.used_up_unit} * ${formatJavaDouble(result.one_unit_price)} = ${formatJavaDouble(result.up_bill)}`
                : 'Awaiting inputs',
              tone: 'amber',
            },
            {
              step: '04',
              code: 'double down_bill = total_bill - up_bill;',
              evalText: isValid
                ? `${formatJavaDouble(result.total_bill)} - ${formatJavaDouble(result.up_bill)} = ${formatJavaDouble(result.down_bill)}`
                : 'Awaiting inputs',
              tone: 'cyan',
            },
          ].map((row) => (
            <div
              key={row.step}
              className="min-w-0 rounded-xl border border-slate-200/80 bg-slate-950/[0.025] p-3.5 dark:border-slate-800/90 dark:bg-slate-950/65"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-200/80 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  STEP {row.step}
                </span>
              </div>
              <pre className="overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
                <code>{row.code}</code>
              </pre>
              <div
                className={`mt-2 truncate rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold ${
                  row.tone === 'amber'
                    ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : row.tone === 'sky'
                      ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300'
                      : 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                }`}
              >
                {row.evalText}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Original Bill.java Terminal Output */}
      {activeTab === 'console' && (
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-inner">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-xs text-slate-400">
                java Bill — stdout preview
              </span>
            </div>
            <button
              type="button"
              disabled={!isValid}
              onClick={() =>
                isValid && copyText(formatBillConsoleOutput(result), 'console')
              }
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:bg-slate-700 disabled:opacity-45"
            >
              {copiedType === 'console' ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy stdout
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-300 sm:text-sm">
            {isValid
              ? formatBillConsoleOutput(result)
              : '// Enter valid meter readings and bill amount to preview Bill.java stdout.'}
          </pre>
        </div>
      )}

      {/* Tab 3: Saved Bill History */}
      {activeTab === 'history' && (
        <div>
          {history.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-800">
              <History className="mx-auto mb-2 h-6 w-6 text-slate-400" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No saved LightBill snapshots yet
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Click &ldquo;Save LightBill Snapshot to History&rdquo; to track
                monthly splits locally in your browser.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Stored locally in your browser ({history.length} saved)
                </p>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-rose-500 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear All
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {history.map((entry) => {
                  const upPct =
                    entry.result.total_bill !== 0
                      ? Math.min(
                          Math.max(
                            (entry.result.up_bill / entry.result.total_bill) *
                              100,
                            0
                          ),
                          100
                        )
                      : 50;

                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-slate-200/80 bg-white/60 p-3.5 dark:border-slate-800/80 dark:bg-slate-900/70"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                            Total Bill:{' '}
                            {formatAmount(
                              entry.result.total_bill,
                              currencyPrefix
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {new Date(entry.savedAt).toLocaleString()} •{' '}
                            {entry.result.used_up_unit}/{entry.result.total_unit}{' '}
                            units
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onLoadHistoryItem(entry)}
                            title="Load into calculator"
                            className="cursor-pointer rounded-lg border border-slate-300/80 p-1.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            <Upload className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteHistoryItem(entry.id)}
                            title="Delete snapshot"
                            className="cursor-pointer rounded-lg border border-slate-300/80 p-1.5 text-slate-500 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-500 dark:border-slate-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between font-mono text-xs">
                        <span className="text-amber-600 dark:text-amber-300">
                          Up Bill:{' '}
                          {formatAmount(entry.result.up_bill, currencyPrefix)}
                        </span>
                        <span className="text-cyan-600 dark:text-cyan-300">
                          Down Bill:{' '}
                          {formatAmount(entry.result.down_bill, currencyPrefix)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-cyan-500/30">
                        <div
                          className="h-full bg-amber-500"
                          style={{ width: `${upPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </SpotlightCard>
  );
}
