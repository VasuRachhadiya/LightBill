import { Activity, Cpu, Zap } from 'lucide-react';
import {
  BILL_LABELS,
  formatAmount,
  type BillResult,
} from '../lib/billCalculator';
import { SpotlightCard } from './SpotlightCard';

interface MeterSplitVisualizerProps {
  result: BillResult | null;
  currencyPrefix: string;
  hasDivisionError: boolean;
}

export function MeterSplitVisualizer({
  result,
  currencyPrefix,
  hasDivisionError,
}: MeterSplitVisualizerProps) {
  const isValid = result !== null && !hasDivisionError;

  const rawUpRatio =
    isValid && result.total_bill !== 0 ? result.up_bill / result.total_bill : 0.5;
  const clampedUpShare = Math.min(Math.max(rawUpRatio, 0), 1);
  const clampedDownShare = Math.min(Math.max(1 - clampedUpShare, 0), 1);

  const upPercent = isValid ? clampedUpShare * 100 : 0;
  const downPercent = isValid ? clampedDownShare * 100 : 0;
  const remainingUnits = isValid ? result.total_unit - result.used_up_unit : 0;

  // Radial ring math
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const upDash = circumference * clampedUpShare;
  const downDash = circumference * clampedDownShare;

  return (
    <SpotlightCard className="min-w-0 p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500 ring-1 ring-amber-500/30">
            <Activity className="h-4.5 w-4.5" />
          </span>
          <div>
            <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
              Live Power Distribution &amp; Meter Flow
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Real-time circuit telemetry from{' '}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px] dark:bg-slate-800">
                total_unit
              </code>{' '}
              to{' '}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px] dark:bg-slate-800">
                up_bill
              </code>{' '}
              &amp;{' '}
              <code className="rounded bg-slate-200/70 px-1 py-0.5 text-[11px] dark:bg-slate-800">
                down_bill
              </code>
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-300">
          <span
            className={`h-2 w-2 rounded-full ${
              isValid ? 'animate-pulse bg-emerald-400' : 'bg-slate-400'
            }`}
          />
          {isValid ? 'Circuit Synchronized' : 'Awaiting Meter Inputs'}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
        {/* Animated SVG Power Circuit Diagram (Desktop horizontal + Mobile vertical) */}
        <div className="relative min-w-0 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950/[0.03] p-3 sm:p-4 dark:border-slate-800/80 dark:bg-slate-950/60 lg:col-span-7">
          {/* Mobile Vertical Circuit Diagram */}
          <svg
            viewBox="0 0 340 360"
            className="block h-auto w-full select-none sm:hidden"
            role="img"
            aria-label="Mobile LightBill power split schematic"
          >
            <defs>
              <linearGradient id="upPathGradMob" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FBBF24" />
              </linearGradient>
              <linearGradient id="downPathGradMob" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>

            {/* Tracks */}
            <path
              d="M 170 86 L 170 132"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M 170 198 C 170 226, 86 222, 86 254"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M 170 198 C 170 226, 254 222, 254 254"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="4"
              fill="none"
            />

            {isValid && (
              <>
                <path
                  d="M 170 86 L 170 132"
                  stroke="#38BDF8"
                  strokeWidth="3"
                  strokeDasharray="8 12"
                  fill="none"
                  className="animate-flow-current"
                />
                <path
                  d="M 170 198 C 170 226, 86 222, 86 254"
                  stroke="url(#upPathGradMob)"
                  strokeWidth={2.5 + clampedUpShare * 2.5}
                  strokeDasharray="8 12"
                  fill="none"
                  className="animate-flow-current"
                />
                <path
                  d="M 170 198 C 170 226, 254 222, 254 254"
                  stroke="url(#downPathGradMob)"
                  strokeWidth={2.5 + clampedDownShare * 2.5}
                  strokeDasharray="8 12"
                  fill="none"
                  className="animate-flow-current-slow"
                />
                <circle r="4.5" fill="#FBBF24">
                  <animateMotion
                    dur="1.8s"
                    repeatCount="indefinite"
                    path="M 170 86 L 170 132 M 170 198 C 170 226, 86 222, 86 254"
                  />
                </circle>
                <circle r="4.5" fill="#22D3EE">
                  <animateMotion
                    dur="2.1s"
                    repeatCount="indefinite"
                    path="M 170 86 L 170 132 M 170 198 C 170 226, 254 222, 254 254"
                  />
                </circle>
              </>
            )}

            {/* Top: Main Meter */}
            <g transform="translate(26, 8)">
              <rect
                width="288"
                height="78"
                rx="14"
                className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-sky-500/40"
                strokeWidth="1.5"
              />
              <text
                x="16"
                y="24"
                className="fill-sky-600 text-[11px] font-semibold uppercase tracking-wider dark:fill-sky-400"
              >
                Main Meter (total_bill / total_unit)
              </text>
              <text
                x="16"
                y="50"
                className="fill-slate-900 font-mono text-[17px] font-bold dark:fill-white"
              >
                {isValid
                  ? formatAmount(result.total_bill, currencyPrefix)
                  : '—'}
              </text>
              <text
                x="272"
                y="50"
                textAnchor="end"
                className="fill-slate-700 font-mono text-[13px] font-semibold dark:fill-slate-300"
              >
                {isValid ? `${result.total_unit} units` : '— units'}
              </text>
              <text
                x="16"
                y="67"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                Total Unit (Reading Difference)
              </text>
            </g>

            {/* Center: 1 Unit Price */}
            <g transform="translate(88, 126)">
              <rect
                width="164"
                height="72"
                rx="36"
                className="fill-white stroke-sky-400/55 dark:fill-slate-900 dark:stroke-sky-400/55"
                strokeWidth="1.5"
              />
              <text
                x="82"
                y="24"
                textAnchor="middle"
                className="fill-slate-500 text-[10.5px] font-semibold uppercase tracking-wider dark:fill-slate-400"
              >
                1 Unit Price
              </text>
              <text
                x="82"
                y="45"
                textAnchor="middle"
                className="fill-slate-900 font-mono text-[15px] font-bold dark:fill-white"
              >
                {isValid
                  ? formatAmount(result.one_unit_price, currencyPrefix, 4)
                  : '—'}
              </text>
              <text
                x="82"
                y="61"
                textAnchor="middle"
                className="fill-sky-600 font-mono text-[10px] dark:fill-sky-400"
              >
                one_unit_price
              </text>
            </g>

            {/* Bottom Left: Up Bill */}
            <g transform="translate(10, 254)">
              <rect
                width="152"
                height="96"
                rx="14"
                className="fill-amber-50/90 stroke-amber-400/70 dark:fill-amber-950/35 dark:stroke-amber-400/60"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="24"
                className="fill-amber-700 text-[11px] font-bold uppercase tracking-wider dark:fill-amber-300"
              >
                {BILL_LABELS.up_bill.output}
              </text>
              <text
                x="14"
                y="50"
                className="fill-slate-950 font-mono text-[16px] font-bold dark:fill-amber-200"
              >
                {isValid ? formatAmount(result.up_bill, currencyPrefix) : '—'}
              </text>
              <text
                x="14"
                y="70"
                className="fill-amber-800/80 font-mono text-[11px] dark:fill-amber-300/80"
              >
                {isValid
                  ? `${result.used_up_unit} units (${upPercent.toFixed(1)}%)`
                  : 'used_up_unit'}
              </text>
              <text
                x="14"
                y="85"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                up_bill
              </text>
            </g>

            {/* Bottom Right: Down Bill */}
            <g transform="translate(178, 254)">
              <rect
                width="152"
                height="96"
                rx="14"
                className="fill-cyan-50/90 stroke-cyan-500/60 dark:fill-cyan-950/35 dark:stroke-cyan-400/55"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="24"
                className="fill-cyan-700 text-[11px] font-bold uppercase tracking-wider dark:fill-cyan-300"
              >
                {BILL_LABELS.down_bill.output}
              </text>
              <text
                x="14"
                y="50"
                className="fill-slate-950 font-mono text-[16px] font-bold dark:fill-cyan-200"
              >
                {isValid ? formatAmount(result.down_bill, currencyPrefix) : '—'}
              </text>
              <text
                x="14"
                y="70"
                className="fill-cyan-800/80 font-mono text-[11px] dark:fill-cyan-300/80"
              >
                {isValid
                  ? `${remainingUnits} units (${downPercent.toFixed(1)}%)`
                  : 'total_bill - up_bill'}
              </text>
              <text
                x="14"
                y="85"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                down_bill
              </text>
            </g>
          </svg>

          {/* Desktop / Tablet Horizontal Circuit Diagram */}
          <svg
            viewBox="0 0 560 260"
            className="hidden h-auto w-full select-none sm:block"
            role="img"
            aria-label="Interactive LightBill power split schematic showing total_bill splitting via one_unit_price into up_bill and down_bill"
          >
            <defs>
              <linearGradient id="upPathGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="45%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#FBBF24" />
              </linearGradient>
              <linearGradient id="downPathGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <filter id="glowAmber" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glowCyan" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Conduit Tracks (Base) */}
            <path
              d="M 136 130 L 238 130"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 284 130 C 330 130, 336 62, 396 62"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 284 130 C 330 130, 336 198, 396 198"
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Animated Live Energy Flows */}
            {isValid && (
              <>
                <path
                  d="M 136 130 L 238 130"
                  stroke="#38BDF8"
                  strokeWidth="3"
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  fill="none"
                  className="animate-flow-current"
                />
                <path
                  d="M 284 130 C 330 130, 336 62, 396 62"
                  stroke="url(#upPathGrad)"
                  strokeWidth={2.5 + clampedUpShare * 3}
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  fill="none"
                  filter="url(#glowAmber)"
                  className="animate-flow-current"
                />
                <path
                  d="M 284 130 C 330 130, 336 198, 396 198"
                  stroke="url(#downPathGrad)"
                  strokeWidth={2.5 + clampedDownShare * 3}
                  strokeDasharray="10 14"
                  strokeLinecap="round"
                  fill="none"
                  filter="url(#glowCyan)"
                  className="animate-flow-current-slow"
                />

                {/* Traveling electron pulses */}
                <circle r="4.5" fill="#FBBF24" filter="url(#glowAmber)">
                  <animateMotion
                    dur="1.8s"
                    repeatCount="indefinite"
                    path="M 136 130 L 238 130 C 330 130, 336 62, 396 62"
                  />
                </circle>
                <circle r="4.5" fill="#22D3EE" filter="url(#glowCyan)">
                  <animateMotion
                    dur="2.1s"
                    repeatCount="indefinite"
                    path="M 136 130 L 238 130 C 330 130, 336 198, 396 198"
                  />
                </circle>
              </>
            )}

            {/* Node 1: Main Meter */}
            <g transform="translate(12, 74)">
              <rect
                width="124"
                height="112"
                rx="16"
                className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-sky-500/40"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="24"
                className="fill-sky-600 text-[10px] font-semibold uppercase tracking-wider dark:fill-sky-400"
              >
                Main Meter
              </text>
              <text
                x="14"
                y="45"
                className="fill-slate-900 font-mono text-[15px] font-bold dark:fill-white"
              >
                {isValid
                  ? formatAmount(result.total_bill, currencyPrefix)
                  : '—'}
              </text>
              <text
                x="14"
                y="62"
                className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
              >
                total_bill
              </text>
              <line
                x1="14"
                y1="74"
                x2="110"
                y2="74"
                className="stroke-slate-200 dark:stroke-slate-800"
              />
              <text
                x="14"
                y="93"
                className="fill-slate-800 font-mono text-[12px] font-semibold dark:fill-slate-200"
              >
                {isValid ? `${result.total_unit} units` : '— units'}
              </text>
              <text
                x="14"
                y="105"
                className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400"
              >
                total_unit
              </text>
            </g>

            {/* Center Node: 1 Unit Price */}
            <g transform="translate(216, 86)">
              <circle
                cx="45"
                cy="44"
                r="42"
                className="fill-white stroke-sky-400/50 dark:fill-slate-900 dark:stroke-sky-400/50"
                strokeWidth="1.5"
              />
              <circle
                cx="45"
                cy="44"
                r="35"
                className="fill-sky-500/5 stroke-amber-400/35"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <text
                x="45"
                y="32"
                textAnchor="middle"
                className="fill-slate-500 text-[9px] font-semibold uppercase tracking-wider dark:fill-slate-400"
              >
                1 Unit Price
              </text>
              <text
                x="45"
                y="50"
                textAnchor="middle"
                className="fill-slate-900 font-mono text-[13px] font-bold dark:fill-white"
              >
                {isValid
                  ? formatAmount(result.one_unit_price, currencyPrefix, 2)
                  : '—'}
              </text>
              <text
                x="45"
                y="65"
                textAnchor="middle"
                className="fill-sky-600 font-mono text-[9px] dark:fill-sky-400"
              >
                one_unit_price
              </text>
            </g>

            {/* Top Output Node: Up Bill */}
            <g transform="translate(396, 16)">
              <rect
                width="152"
                height="92"
                rx="16"
                className="fill-amber-50/90 stroke-amber-400/70 dark:fill-amber-950/35 dark:stroke-amber-400/60"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="24"
                className="fill-amber-700 text-[10px] font-bold uppercase tracking-wider dark:fill-amber-300"
              >
                {BILL_LABELS.up_bill.output}
              </text>
              <text
                x="14"
                y="49"
                className="fill-slate-950 font-mono text-[16px] font-bold dark:fill-amber-200"
              >
                {isValid ? formatAmount(result.up_bill, currencyPrefix) : '—'}
              </text>
              <text
                x="14"
                y="69"
                className="fill-amber-800/80 font-mono text-[10px] dark:fill-amber-300/80"
              >
                {isValid
                  ? `${result.used_up_unit} units (${upPercent.toFixed(1)}%)`
                  : 'used_up_unit'}
              </text>
              <text
                x="14"
                y="82"
                className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
              >
                up_bill
              </text>
            </g>

            {/* Bottom Output Node: Down Bill */}
            <g transform="translate(396, 152)">
              <rect
                width="152"
                height="92"
                rx="16"
                className="fill-cyan-50/90 stroke-cyan-500/60 dark:fill-cyan-950/35 dark:stroke-cyan-400/55"
                strokeWidth="1.5"
              />
              <text
                x="14"
                y="24"
                className="fill-cyan-700 text-[10px] font-bold uppercase tracking-wider dark:fill-cyan-300"
              >
                {BILL_LABELS.down_bill.output}
              </text>
              <text
                x="14"
                y="49"
                className="fill-slate-950 font-mono text-[16px] font-bold dark:fill-cyan-200"
              >
                {isValid ? formatAmount(result.down_bill, currencyPrefix) : '—'}
              </text>
              <text
                x="14"
                y="69"
                className="fill-cyan-800/80 font-mono text-[10px] dark:fill-cyan-300/80"
              >
                {isValid
                  ? `${remainingUnits} units (${downPercent.toFixed(1)}%)`
                  : 'total_bill - up_bill'}
              </text>
              <text
                x="14"
                y="82"
                className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400"
              >
                down_bill
              </text>
            </g>
          </svg>
        </div>

        {/* Radial Split Ring + Smart Meter LCD */}
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
          {/* Glowing Donut Gauge */}
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200/70 bg-slate-950/[0.03] p-4 sm:flex-row dark:border-slate-800/80 dark:bg-slate-950/60">
            <div className="relative h-32 w-32 shrink-0 sm:h-36 sm:w-36">
              <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeWidth="14"
                />
                {isValid && (
                  <>
                    <circle
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray={`${downDash} ${circumference}`}
                      strokeDashoffset={-upDash}
                      className="transition-all duration-500 ease-out"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r={radius}
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray={`${upDash} ${circumference}`}
                      className="transition-all duration-500 ease-out"
                    />
                  </>
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <Zap className="mb-0.5 h-4 w-4 text-amber-500" />
                <span className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {isValid ? `${upPercent.toFixed(0)}%` : '—'}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Up Share
                </span>
              </div>
            </div>

            <div className="w-full flex-1 space-y-2.5">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
                    Up Bill
                  </span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {isValid ? `${upPercent.toFixed(1)}%` : '—'}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500"
                    style={{ width: `${upPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-semibold text-cyan-600 dark:text-cyan-400">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    Down Bill
                  </span>
                  <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                    {isValid ? `${downPercent.toFixed(1)}%` : '—'}
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
                    style={{ width: `${downPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Digital Smart-Meter Dial Readout */}
          <div className="rounded-2xl border border-emerald-500/25 bg-slate-950 p-4 text-emerald-300 shadow-inner">
            <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-emerald-400/75">
              <span className="flex items-center gap-1.5 font-medium">
                <Cpu className="h-3.5 w-3.5" />
                Up Sub-Meter Reading Dial
              </span>
              <span className="font-mono text-[10px]">kWh</span>
            </div>
            <div className="grid grid-cols-2 items-center gap-2 font-mono sm:grid-cols-3">
              <div className="rounded-lg bg-emerald-950/60 px-2.5 py-2 ring-1 ring-emerald-500/20">
                <div className="text-[10px] text-emerald-400/70">old_up_unit</div>
                <div className="truncate text-sm font-semibold text-emerald-200">
                  {isValid ? result.old_up_unit : '0000'}
                </div>
              </div>
              <div className="rounded-lg bg-emerald-950/60 px-2.5 py-2 ring-1 ring-emerald-500/20">
                <div className="text-[10px] text-emerald-400/70">up_unit</div>
                <div className="truncate text-sm font-semibold text-emerald-200">
                  {isValid ? result.up_unit : '0000'}
                </div>
              </div>
              <div className="col-span-2 rounded-lg bg-amber-500/15 px-2.5 py-2 ring-1 ring-amber-400/35 sm:col-span-1">
                <div className="text-[10px] text-amber-300/80">used_up_unit</div>
                <div className="truncate text-sm font-bold text-amber-300">
                  {isValid ? result.used_up_unit : '0'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
