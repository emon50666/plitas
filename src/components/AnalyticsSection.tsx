import { useState } from 'react';
import { Activity, CalendarDays, TrendingUp, Users } from 'lucide-react';
import { GROWTH_SERIES, type AnalyticsData } from '../data/siteConfig';
import { TRANSLATIONS, type Lang } from '../data/translations';

interface AnalyticsSectionProps {
  lang: Lang;
  analytics: AnalyticsData;
}

type MetricView = 'users' | 'active';

export function AnalyticsSection({ lang, analytics }: AnalyticsSectionProps) {
  const [metric, setMetric] = useState<MetricView>('users');
  const [selectedDay, setSelectedDay] = useState<number>(5); // Thu peak
  const t = TRANSLATIONS[lang].analytics;

  const cards = [
    {
      id: 'monthly',
      label: t.monthlyUsers,
      value: analytics.monthlyUsers,
      hint: t.monthlyHint,
      icon: Users,
    },
    {
      id: 'active',
      label: t.activeActivities,
      value: analytics.activeUsers,
      hint: t.activeHint,
      icon: Activity,
    },
    {
      id: 'daily',
      label: t.dailyJoining,
      value: analytics.dailyJoining,
      hint: t.dailyHint,
      icon: TrendingUp,
    },
    {
      id: 'today',
      label: t.today,
      value: analytics.todayJoining,
      hint: t.todayHint,
      icon: CalendarDays,
    },
  ];

  const isUsers = metric === 'users';
  const values = GROWTH_SERIES.map((d) => (isUsers ? d.users : d.active));
  const maxValue = isUsers ? 350 : 3600;
  const ticks = isUsers ? [0, 100, 200, 300] : [0, 1200, 2400, 3600];

  const width = 760;
  const height = 230;
  const padLeft = 48;
  const padRight = 18;
  const padTop = 30;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const slotW = plotW / GROWTH_SERIES.length;
  const barW = Math.min(48, slotW * 0.56);

  const activeItem = GROWTH_SERIES[selectedDay] ?? GROWTH_SERIES[0];
  const activeVal = isUsers ? activeItem.users : activeItem.active;
  const peakValue = Math.max(...values);

  return (
    <section id="analytics" className="scroll-mt-20 bg-white py-8 sm:py-11 lg:py-14">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="text-[13px] font-semibold text-[#1764E8]">{t.kicker}</p>
          <h2 className="font-display mt-1.5 text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.18] font-bold tracking-[-0.025em] text-[#0A1931]">
            {t.title}
          </h2>
        </div>

        {/* 4 Summary Boxes with clean geometric numerals */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="rounded-2xl border border-[#E4ECFB] bg-[#F8FAFF] p-5 transition-colors hover:border-[#BFD4FA] sm:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-[#526582]">{card.label}</span>
                  <Icon className="h-4 w-4 text-[#1764E8] shrink-0" aria-hidden="true" />
                </div>
                <p className="font-display mt-3 text-[28px] leading-none font-bold tracking-[-0.03em] text-[#0A1931] tabular-nums sm:text-[34px]">
                  {card.value}
                </p>
                <p className="mt-2 text-[12px] text-[#64748B]">{card.hint}</p>
              </div>
            );
          })}
        </div>

        {/* Crystal-Clear Graph Analysis */}
        <div className="mt-5 rounded-2xl border border-[#DCE6F8] bg-white p-5 shadow-[0_10px_28px_-22px_rgba(10,25,49,0.2)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EDF2FC] pb-4">
            <div>
              <h3 className="font-display text-[17px] font-bold text-[#0A1931]">{t.graphTitle}</h3>
              <p className="mt-0.5 text-[13px] text-[#5B6E8C]">
                {t.selected}{' '}
                <span className="font-semibold text-[#0A1931]">
                  {t.days[activeItem.day] ?? activeItem.day}
                </span>{' '}
                ·{' '}
                <span className="font-display font-bold text-[#1764E8] tabular-nums">
                  {activeVal.toLocaleString()} {isUsers ? t.joinedWord : t.activeWord}
                </span>
              </p>
            </div>

            {/* Clean metric toggle */}
            <div className="inline-flex rounded-xl bg-[#F1F5FD] p-1">
              <button
                type="button"
                onClick={() => setMetric('users')}
                className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isUsers
                    ? 'bg-[#1764E8] text-white shadow-sm'
                    : 'text-[#4C6080] hover:text-[#0A1931]'
                }`}
              >
                {t.toggleJoining}
              </button>
              <button
                type="button"
                onClick={() => setMetric('active')}
                className={`rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  !isUsers
                    ? 'bg-[#1764E8] text-white shadow-sm'
                    : 'text-[#4C6080] hover:text-[#0A1931]'
                }`}
              >
                {t.toggleActive}
              </button>
            </div>
          </div>

          <div className="mt-4 w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-[210px] w-full min-w-[440px]"
              role="img"
              aria-label={`Weekly ${isUsers ? 'daily joining' : 'active activities'} bar chart`}
            >
              <defs>
                <linearGradient id="plitasBarActive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1764E8" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
                <linearGradient id="plitasBarSoft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="100%" stopColor="#DBEAFE" />
                </linearGradient>
              </defs>

              {ticks.map((tick) => {
                const y = padTop + (1 - tick / maxValue) * plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={padLeft}
                      x2={width - padRight}
                      y1={y}
                      y2={y}
                      stroke={tick === 0 ? '#CBD5E1' : '#EDF2FC'}
                      strokeWidth={tick === 0 ? 1.25 : 1}
                    />
                    <text
                      x={padLeft - 10}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#64748B] text-[11px] font-medium tabular-nums"
                      style={{ fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif' }}
                    >
                      {tick.toLocaleString()}
                    </text>
                  </g>
                );
              })}

              {GROWTH_SERIES.map((item, idx) => {
                const value = isUsers ? item.users : item.active;
                const barH = Math.max(8, (value / maxValue) * plotH);
                const centerX = padLeft + slotW * idx + slotW / 2;
                const x = centerX - barW / 2;
                const y = padTop + plotH - barH;
                const isSelected = selectedDay === idx;
                const isPeak = value === peakValue;

                return (
                  <g
                    key={item.day}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedDay(idx)}
                    onClick={() => setSelectedDay(idx)}
                  >
                    <rect
                      x={padLeft + slotW * idx}
                      y={padTop - 16}
                      width={slotW}
                      height={plotH + 40}
                      fill="transparent"
                    />
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={barH}
                      rx={10}
                      fill={
                        isSelected || isPeak
                          ? 'url(#plitasBarActive)'
                          : 'url(#plitasBarSoft)'
                      }
                    />
                    <text
                      x={centerX}
                      y={y - 8}
                      textAnchor="middle"
                      className={`text-[12px] font-bold tabular-nums ${
                        isSelected || isPeak ? 'fill-[#1764E8]' : 'fill-[#334155]'
                      }`}
                      style={{ fontFamily: 'Plus Jakarta Sans, system-ui, sans-serif' }}
                    >
                      {value.toLocaleString()}
                    </text>
                    <text
                      x={centerX}
                      y={height - 10}
                      textAnchor="middle"
                      className={`text-[12px] ${
                        isSelected
                          ? 'fill-[#0A1931] font-bold'
                          : 'fill-[#64748B] font-medium'
                      }`}
                      style={{ fontFamily: 'Hind Siliguri, Plus Jakarta Sans, system-ui, sans-serif' }}
                    >
                      {t.days[item.day] ?? item.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
