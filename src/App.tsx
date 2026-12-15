import { useEffect, useState } from 'react';
import { Moon, ShieldCheck, Sun, Trash2, X, Zap } from 'lucide-react';
import { BillInputPanel, type BillFormValues } from './components/BillInputPanel';
import { BillOutputCards } from './components/BillOutputCards';
import { ElectricGridCanvas } from './components/ElectricGridCanvas';
import {
  FormulaAndConsoleDrawer,
  type SavedBillEntry,
} from './components/FormulaAndConsoleDrawer';
import { MeterSplitVisualizer } from './components/MeterSplitVisualizer';
import { calculateLightBill } from './lib/billCalculator';
import { parseSavedHistoryJson } from './lib/storageValidation';

const SAMPLE_VALUES: BillFormValues = {
  up_unit: '1480',
  old_up_unit: '1320',
  total_bill: '3840',
  total_unit: '480',
};

const EMPTY_VALUES: BillFormValues = {
  up_unit: '',
  old_up_unit: '',
  total_bill: '',
  total_unit: '',
};

const HISTORY_STORAGE_KEY = 'lightbill:history:v1';
const THEME_STORAGE_KEY = 'lightbill:theme';
const CURRENCY_STORAGE_KEY = 'lightbill:currency';

function parseFinite(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [currencyPrefix, setCurrencyPrefix] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      return saved === '' || saved === '₹' || saved === '$' ? saved : '';
    } catch {
      return '';
    }
  });

  const [values, setValues] = useState<BillFormValues>(SAMPLE_VALUES);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const [history, setHistory] = useState<SavedBillEntry[]>(() => {
    try {
      return parseSavedHistoryJson(localStorage.getItem(HISTORY_STORAGE_KEY));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currencyPrefix);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [currencyPrefix]);

  const persistHistory = (next: SavedBillEntry[]) => {
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const parsedUpUnit = parseFinite(values.up_unit);
  const parsedOldUpUnit = parseFinite(values.old_up_unit);
  const parsedTotalBill = parseFinite(values.total_bill);
  const parsedTotalUnit = parseFinite(values.total_unit);

  const usedUpPreview =
    parsedUpUnit !== null && parsedOldUpUnit !== null
      ? Math.trunc(parsedUpUnit) - Math.trunc(parsedOldUpUnit)
      : null;

  const hasDivisionError =
    parsedTotalUnit !== null && Math.trunc(parsedTotalUnit) === 0;

  const allInputsPresent =
    parsedUpUnit !== null &&
    parsedOldUpUnit !== null &&
    parsedTotalBill !== null &&
    parsedTotalUnit !== null;

  const result =
    allInputsPresent && !hasDivisionError
      ? calculateLightBill({
          up_unit: parsedUpUnit,
          old_up_unit: parsedOldUpUnit,
          total_bill: parsedTotalBill,
          total_unit: parsedTotalUnit,
        })
      : null;

  const warnings: string[] = [];
  if (result) {
    if (result.used_up_unit < 0) {
      warnings.push(
        'up_unit is lower than old_up_unit, so used_up_unit is negative (matching exact Bill.java subtraction).'
      );
    }
    if (result.used_up_unit > result.total_unit && result.total_unit > 0) {
      warnings.push(
        'used_up_unit exceeds total_unit, so down_bill is negative (matching exact Bill.java subtraction).'
      );
    }
  }

  const upRatio =
    result && result.total_bill !== 0
      ? result.up_bill / result.total_bill
      : 0.5;

  const handleFieldChange = (field: keyof BillFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
  };

  const handleSaveBill = () => {
    if (!result) return;
    const entry: SavedBillEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      savedAt: new Date().toISOString(),
      result,
    };
    persistHistory([entry, ...history].slice(0, 20));
  };

  const handleLoadHistoryItem = (entry: SavedBillEntry) => {
    setValues({
      up_unit: String(entry.result.up_unit),
      old_up_unit: String(entry.result.old_up_unit),
      total_bill: String(entry.result.total_bill),
      total_unit: String(entry.result.total_unit),
    });
  };

  const handleDeleteHistoryItem = (id: string) => {
    persistHistory(history.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    persistHistory([]);
  };

  const handleClearAllLocalData = () => {
    setHistory([]);
    setCurrencyPrefix('');
    setTheme('dark');
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
      localStorage.removeItem(CURRENCY_STORAGE_KEY);
      localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <ElectricGridCanvas upRatio={upRatio} theme={theme} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        {/* Top Navigation Header */}
        <header className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/75 px-4 py-3 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/70">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-sky-500 text-slate-950 shadow-lg shadow-amber-500/25">
              <Zap className="h-5 w-5 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                  LightBill
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                  Bill.java Logic
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Up &amp; Down Electricity Bill Split Telemetry
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Currency Prefix Pill */}
            <div
              role="group"
              aria-label="Number Prefix"
              className="inline-flex items-center rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 text-xs dark:border-slate-700/80 dark:bg-slate-800/80"
            >
              {[
                { label: 'Plain', value: '' },
                { label: '₹', value: '₹' },
                { label: '$', value: '$' },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setCurrencyPrefix(option.value)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                    currencyPrefix === option.value
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() =>
                setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
              }
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>

            {/* GitHub Repository Link */}
            <a
              href="https://github.com/VasuRachhadiya/LightBill"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <span className="hidden sm:inline">LightBill Repo</span>
            </a>
          </div>
        </header>

        {/* Hero Heading */}
        <section className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Precision{' '}
              <span className="bg-gradient-to-r from-amber-500 via-orange-400 to-sky-400 bg-clip-text text-transparent">
                LightBill
              </span>{' '}
              Calculator
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Split your household electricity bill accurately using your exact{' '}
              <code className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                Up Unit (Current)
              </code>
              ,{' '}
              <code className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                Up Unit (Previous)
              </code>
              ,{' '}
              <code className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                Total Bill
              </code>{' '}
              and{' '}
              <code className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                Total Unit (Reading Difference)
              </code>
              .
            </p>
          </div>
        </section>

        {/* Main Workspace Grid */}
        <main id="main-content" className="flex-1 space-y-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-5">
              <BillInputPanel
                values={values}
                onChange={handleFieldChange}
                onLoadSample={() => setValues(SAMPLE_VALUES)}
                onClear={() => setValues(EMPTY_VALUES)}
                onSaveBill={handleSaveBill}
                canSave={result !== null}
                currencyPrefix={currencyPrefix}
                usedUpPreview={usedUpPreview}
                hasDivisionError={hasDivisionError}
                warnings={warnings}
              />
            </div>

            <div className="min-w-0 lg:col-span-7">
              <BillOutputCards
                result={result}
                currencyPrefix={currencyPrefix}
                hasDivisionError={hasDivisionError}
              />
            </div>
          </div>

          <MeterSplitVisualizer
            result={result}
            currencyPrefix={currencyPrefix}
            hasDivisionError={hasDivisionError}
          />

          <FormulaAndConsoleDrawer
            result={result}
            currencyPrefix={currencyPrefix}
            hasDivisionError={hasDivisionError}
            history={history}
            onLoadHistoryItem={handleLoadHistoryItem}
            onDeleteHistoryItem={handleDeleteHistoryItem}
            onClearHistory={handleClearHistory}
          />
        </main>

        {/* Footer */}
        <footer className="no-print mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              LightBill • Faithful web interface for{' '}
              <code className="font-mono">Bill.java</code>
            </span>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200/80 bg-white/60 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Privacy &amp; Local Data
            </button>
          </div>
          <span className="font-mono text-[11px]">
            used_up_unit • one_unit_price • up_bill • down_bill
          </span>
        </footer>
      </div>

      {/* Accessible Privacy & Local Data Notice Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2
                    id="privacy-modal-title"
                    className="font-display text-base font-bold text-slate-950 dark:text-white"
                  >
                    Privacy &amp; Local Storage Notice
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Client-side computation • Zero tracking cookies
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy notice"
                className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong className="text-slate-900 dark:text-white">
                  100% Local Calculation:
                </strong>{' '}
                All meter readings and electricity split calculations run directly
                inside your browser. LightBill has no backend database and does
                not upload your bill numbers or history to any server.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">
                  Browser Storage Only:
                </strong>{' '}
                Your theme choice, currency symbol preference, and optional saved
                bill snapshots are stored locally in{' '}
                <code className="font-mono">localStorage</code> on your device
                until you clear them. No analytics, advertising trackers, or
                third-party font CDNs are loaded.
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">
                  Hosting &amp; Verification:
                </strong>{' '}
                Standard HTTP delivery via Vercel processes routine network
                request metadata (such as your IP address) to serve static
                assets. Always verify final split amounts against your official
                electricity utility bill before payment.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={handleClearAllLocalData}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear All Local Data
              </button>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
