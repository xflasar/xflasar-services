'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Camera, Clock } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

const PICKUP_TARGET = new Date('2027-01-01T00:00:00').getTime();
const BIRTH_DATE = new Date('2026-11-03T00:00:00').getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getTimeLeft(): TimeLeft {
  const diff = PICKUP_TARGET - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: false,
  };
}

function getAgeText(weeksLabel: string, daysLabel: string, monthsLabel: string): string {
  const diffDays = Math.max(0, Math.floor((Date.now() - BIRTH_DATE) / (1000 * 60 * 60 * 24)));
  if (diffDays < 90) {
    const weeks = Math.floor(diffDays / 7);
    const remDays = diffDays % 7;
    return `${weeks} ${weeksLabel} ${remDays} ${daysLabel}`;
  }
  const months = Math.floor(diffDays / 30.4375);
  return `${months} ${monthsLabel}`;
}

export default function AkiPage() {
  const { locale, setLocale, dict } = useLanguage();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [ageText, setAgeText] = useState<string>('--');
  const [maisiError, setMaisiError] = useState(false);
  const [glejnError, setGlejnError] = useState(false);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    setAgeText(getAgeText(dict.hero.weeks, dict.hero.daysOld, dict.hero.months));
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [dict.hero.weeks, dict.hero.daysOld, dict.hero.months]);

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <a
              href="https://xflasar.com"
              className="text-xs font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {dict.nav.backToPortfolio}
            </a>
            <span className="text-white/10">|</span>
            <span className="flex items-center gap-1.5 text-sm font-bold tracking-tight">
              <span>🐾</span>
              <span>Aki</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-green/30 bg-accent-green/10 px-2.5 py-0.5 text-xs font-medium text-accent-green">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-green animate-pulse" />
              {dict.nav.status}
            </span>

            <div className="flex rounded-lg border border-white/10 bg-surface-primary p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLocale('cz')}
                className={`rounded-md px-2 py-1 font-medium transition-colors ${locale === 'cz' ? 'bg-accent-copper text-black font-semibold' : 'text-text-secondary hover:text-text-primary'
                  }`}
              >
                CZ
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded-md px-2 py-1 font-medium transition-colors ${locale === 'en' ? 'bg-accent-copper text-black font-semibold' : 'text-text-secondary hover:text-text-primary'
                  }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 flex flex-col justify-center px-4 py-10 sm:px-6 space-y-8">
        {/* Big Hero Banner + Countdown */}
        <section className="relative overflow-hidden rounded-2xl border border-white/15 bg-surface-primary p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-copper/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-5">
              <div>
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                  {dict.hero.title}
                </h1>
                <p className="mt-2 text-base text-text-secondary sm:text-lg">
                  {dict.hero.breedValue} · {dict.hero.genderValue} ·{' '}
                  <span className="text-accent-tan font-medium">{dict.hero.colorValue}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface-card px-3.5 py-2 text-sm">
                  <Calendar className="h-4 w-4 text-accent-copper" />
                  <span className="text-text-secondary">{dict.hero.pickupLabel}:</span>
                  <span className="font-semibold text-text-primary">{dict.hero.pickupDates}</span>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-surface-card px-3.5 py-2 text-sm">
                  <span className="text-text-secondary">{dict.hero.ageLabel}:</span>
                  <span className="font-semibold text-text-primary">{ageText}</span>
                  <span className="text-xs text-text-muted">({dict.hero.bornLabel})</span>
                </div>
              </div>
            </div>

            {/* Countdown Box */}
            <div className="rounded-xl border border-white/15 bg-surface-card p-6 lg:min-w-[330px]">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                <Clock className="h-3.5 w-3.5 text-accent-copper" />
                <span>{dict.hero.countdownTitle}</span>
              </div>

              {timeLeft?.arrived ? (
                <div className="py-4 text-center text-lg font-bold text-accent-green">
                  {dict.hero.arrived}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5 text-center">
                  {[
                    { value: timeLeft?.days ?? '--', label: dict.hero.days },
                    { value: timeLeft?.hours ?? '--', label: dict.hero.hours },
                    { value: timeLeft?.minutes ?? '--', label: dict.hero.minutes },
                    { value: timeLeft?.seconds ?? '--', label: dict.hero.seconds },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-white/5 bg-surface-secondary/70 px-2 py-3.5"
                    >
                      <div className="text-2xl font-bold tabular-nums text-text-primary sm:text-3xl">
                        {typeof item.value === 'number' ? String(item.value).padStart(2, '0') : item.value}
                      </div>
                      <div className="mt-1 text-[11px] font-medium text-text-secondary">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Maisi & Glejn Side by Side */}
        <section className="rounded-2xl border border-white/10 bg-surface-primary p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">{dict.puppies.title}</h2>
            <p className="text-sm text-text-secondary">{dict.puppies.subtitle}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Maisi */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-surface-card">
              {!maisiError ? (
                <img
                  src="/maisi.jpg"
                  alt={dict.puppies.maisi}
                  onError={() => setMaisiError(true)}
                  className="h-72 w-full object-cover sm:h-80"
                />
              ) : (
                <div className="flex h-72 flex-col items-center justify-center px-6 text-center sm:h-80">
                  <Camera className="mb-2.5 h-8 w-8 text-accent-copper/60" />
                  <p className="text-xs text-text-secondary">
                    {dict.puppies.placeholder.replace('{file}', 'apps/aki/public/maisi.jpg')}
                  </p>
                </div>
              )}
              <div className="border-t border-white/5 px-4 py-3 text-sm font-bold">
                {dict.puppies.maisi}
              </div>
            </div>

            {/* Glejn */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-surface-card">
              {!glejnError ? (
                <img
                  src="/glejn.jpg"
                  alt={dict.puppies.glejn}
                  onError={() => setGlejnError(true)}
                  className="h-72 w-full object-cover sm:h-80"
                />
              ) : (
                <div className="flex h-72 flex-col items-center justify-center px-6 text-center sm:h-80">
                  <Camera className="mb-2.5 h-8 w-8 text-accent-copper/60" />
                  <p className="text-xs text-text-secondary">
                    {dict.puppies.placeholder.replace('{file}', 'apps/aki/public/glejn.jpg')}
                  </p>
                </div>
              )}
              <div className="border-t border-white/5 px-4 py-3 text-sm font-bold">
                {dict.puppies.glejn}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-6 text-center text-xs text-text-muted">
        {dict.footer.text}
      </footer>
    </div>
  );
}
