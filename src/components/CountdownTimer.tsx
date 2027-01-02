import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  endAt: string;
  label?: string;
  variant?: 'hero' | 'banner';
}

interface RemainingTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeRemaining(endAt: string): RemainingTime | null {
  const targetMs = Date.parse(endAt.trim());
  if (Number.isNaN(targetMs)) return null;
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) return null;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function CountdownTimer({
  endAt,
  label,
  variant = 'hero',
}: CountdownTimerProps) {
  const [remaining, setRemaining] = useState<RemainingTime | null>(() =>
    computeRemaining(endAt)
  );

  useEffect(() => {
    setRemaining(computeRemaining(endAt));
    const targetMs = Date.parse(endAt.trim());
    if (Number.isNaN(targetMs) || targetMs <= Date.now()) {
      return;
    }

    const timerId = window.setInterval(() => {
      const next = computeRemaining(endAt);
      setRemaining(next);
      if (!next) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [endAt]);

  if (!remaining) return null;

  const displayLabel =
    label && label.trim().length > 0
      ? label.trim()
      : 'Fin de l’offre de lancement dans :';

  const units = [
    { key: 'days', value: pad2(remaining.days), label: 'Jours' },
    { key: 'hours', value: pad2(remaining.hours), label: 'Heures' },
    { key: 'minutes', value: pad2(remaining.minutes), label: 'Min' },
    { key: 'seconds', value: pad2(remaining.seconds), label: 'Sec' },
  ];

  if (variant === 'banner') {
    return (
      <div
        role="timer"
        aria-live="off"
        aria-label={`${displayLabel} ${remaining.days} jours, ${remaining.hours} heures, ${remaining.minutes} minutes, ${remaining.seconds} secondes`}
        className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#38BDF8]/35 bg-[#071433] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/25 text-[#38BDF8]">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Échéance en cours
            </p>
            <p className="font-display text-sm font-bold text-white sm:text-base">
              {displayLabel}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-2.5">
          {units.map((unit) => (
            <div
              key={unit.key}
              className="flex min-w-[58px] flex-col items-center rounded-xl border border-[#38BDF8]/25 bg-[#0B1F4B] px-2.5 py-2 sm:min-w-[66px]"
            >
              <span className="font-mono text-lg font-bold leading-none text-white tabular-figures sm:text-xl">
                {unit.value}
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`${displayLabel} ${remaining.days} jours, ${remaining.hours} heures, ${remaining.minutes} minutes, ${remaining.seconds} secondes`}
      className="mt-3 max-w-xl rounded-xl border border-[#2563EB]/30 border-l-4 border-l-[#38BDF8] bg-[#071433] px-4 py-3 text-white shadow-md shadow-[#0B1F4B]/12"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-[#38BDF8]">
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="leading-snug">{displayLabel}</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:flex sm:items-center sm:gap-2">
          {units.map((unit) => (
            <div
              key={unit.key}
              className="flex min-w-[50px] flex-col items-center rounded-lg border border-white/12 bg-[#0B1F4B] px-2 py-1.5"
            >
              <span className="font-mono text-sm font-bold leading-none text-white tabular-figures sm:text-base">
                {unit.value}
              </span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
