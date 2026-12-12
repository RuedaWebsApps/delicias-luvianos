import React, { useMemo, useState } from 'react';
import { CalendarDays, Clock, Phone, ZoomIn, Check, Utensils } from 'lucide-react';
import WhatsAppIcon, { PHONE_DISPLAY, PHONE_HREF, getWhatsAppUrl } from './WhatsAppIcon';

function getAustinDayIndex() {
  try {
    const shortDay = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      weekday: 'short',
    }).format(new Date());
    const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return map[shortDay] ?? new Date().getDay();
  } catch {
    return new Date().getDay();
  }
}

export default function DailySpecialsSection({ data, lang, onPreview }) {
  const austinToday = useMemo(() => getAustinDayIndex(), []);
  const isMondayClosed = austinToday === 1;
  // On Monday (closed), default to Tuesday (2) so visitors immediately see tomorrow's hot specials
  const initialSelectedDay = isMondayClosed ? 2 : austinToday;

  const [selectedDayIndex, setSelectedDayIndex] = useState(initialSelectedDay);
  const [showFullWeek, setShowFullWeek] = useState(false);

  const activeDay = useMemo(
    () => data.days.find((d) => d.dayIndex === selectedDayIndex) || data.days[0],
    [data.days, selectedDayIndex]
  );

  const isSelectedToday = !isMondayClosed && activeDay.dayIndex === austinToday;
  const dishCount = activeDay.dishes.length;

  return (
    <section
      id="especiales"
      className="relative py-16 sm:py-20 border-t border-stone-800/70 bg-gradient-to-b from-stone-950 via-stone-900/50 to-stone-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Live Austin Day Status */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-bold tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                </span>
                {isMondayClosed
                  ? data.tomorrowBadge
                  : `${data.todayBadge}: ${
                      data.days.find((d) => d.dayIndex === austinToday)?.name || ''
                    }`}
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-stone-300 text-xs font-medium">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{activeDay.name}: {activeDay.hours}</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-serif text-stone-50 tracking-tight">
              {data.heading}
            </h2>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          {/* Toggle Single Day vs Weekly Calendar */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setShowFullWeek((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700/80 hover:border-amber-500/40 text-stone-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <CalendarDays className="w-4 h-4 text-amber-400" />
              <span>{showFullWeek ? data.viewSingleDay : data.viewFullWeek}</span>
            </button>
          </div>
        </div>

        {/* Monday Rest Day Notice */}
        {isMondayClosed && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-amber-950/30 border border-amber-500/25 text-amber-200 text-xs sm:text-sm flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{data.mondayNotice}</span>
          </div>
        )}

        {/* Interactive Day Selector Bar (Martes -> Domingo) */}
        <div
          role="tablist"
          aria-label={data.heading}
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar"
        >
          {data.days.map((day) => {
            const isToday = !isMondayClosed && day.dayIndex === austinToday;
            const isActive = !showFullWeek && day.dayIndex === selectedDayIndex;

            return (
              <button
                key={day.dayIndex}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedDayIndex(day.dayIndex);
                  setShowFullWeek(false);
                }}
                className={`group relative shrink-0 flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-2xl text-left transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-lg shadow-amber-500/15'
                    : 'bg-stone-900/90 text-stone-300 border-stone-800 hover:border-amber-500/40 hover:bg-stone-800/90'
                }`}
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm font-extrabold tracking-tight">
                      {day.name}
                    </span>
                    {isToday && (
                      <span
                        className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-md leading-none ${
                          isActive
                            ? 'bg-stone-950 text-amber-300'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {lang === 'es' ? 'Hoy' : 'Today'}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[11px] font-medium truncate max-w-[135px] sm:max-w-[165px] ${
                      isActive ? 'text-stone-900/85' : 'text-stone-400 group-hover:text-stone-300'
                    }`}
                  >
                    {day.dishes.map((d) => d.name.split(' (')[0]).join(' • ')}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* VIEW MODE A: Selected Day Featured Dishes */}
        {!showFullWeek ? (
          <div className="space-y-6">
            {/* Day Sub-Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-stone-900/75 border border-stone-800/90">
              <div className="flex items-center gap-2.5">
                <Utensils className="w-4 h-4 text-amber-400 shrink-0" />
                <p className="text-sm font-semibold text-stone-200">
                  <span className="text-amber-400 font-bold">{activeDay.name}:</span>{' '}
                  {activeDay.headline}
                </p>
              </div>
              <span className="text-xs text-stone-400 font-medium">
                {data.tortillaNote}
              </span>
            </div>

            {/* Adaptive Grid: 1 hero dish (Thursday Pozole), 2 dishes (Tue/Wed/Fri), or 3 dishes (Sat/Sun) */}
            {dishCount === 1 ? (
              /* Single Hero Dish Layout (Jueves Pozolero) */
              activeDay.dishes.map((dish) => (
                <div
                  key={dish.id}
                  className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-2xl bg-stone-900/85 border border-amber-500/30 p-6 sm:p-8 lg:p-10"
                >
                  <div
                    onClick={() =>
                      onPreview({
                        src: dish.image,
                        title: `${activeDay.name} • ${dish.name}`,
                        desc: dish.description,
                      })
                    }
                    className="lg:col-span-6 relative aspect-[4/3] max-h-[380px] w-full rounded-2xl bg-stone-950/70 p-4 sm:p-6 flex items-center justify-center overflow-hidden cursor-pointer group"
                  >
                    <div className="absolute inset-0 bg-radial-glow opacity-80 group-hover:opacity-100 transition-opacity" />
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-stone-900/85 p-2 rounded-full text-amber-400 border border-stone-700/80 opacity-80 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-amber-500 text-stone-950 text-xs font-extrabold uppercase tracking-wider">
                        {dish.badge}
                      </span>
                      {isSelectedToday && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
                          {lang === 'es' ? 'Disponible Hoy' : 'Available Today'}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-extrabold font-serif text-white leading-tight">
                      {dish.name}
                    </h3>

                    <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                      {dish.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {dish.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800 text-xs font-semibold text-amber-200"
                        >
                          <Check className="w-3.5 h-3.5 text-amber-400" />
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={getWhatsAppUrl(lang, `${activeDay.name} - ${dish.name}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs uppercase tracking-wider transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>{lang === 'es' ? 'Pedir por WhatsApp' : 'Order on WhatsApp'}</span>
                      </a>
                      <a
                        href={PHONE_HREF}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs uppercase tracking-wider transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>{PHONE_DISPLAY}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              /* 2-Column or 3-Column Day Grid */
              <div
                className={`grid gap-6 ${
                  dishCount === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {activeDay.dishes.map((dish) => (
                  <article
                    key={dish.id}
                    className="rounded-2xl bg-stone-900/85 border border-stone-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col overflow-hidden group"
                  >
                    <div
                      onClick={() =>
                        onPreview({
                          src: dish.image,
                          title: `${activeDay.name} • ${dish.name}`,
                          desc: dish.description,
                        })
                      }
                      className="relative aspect-[16/11] w-full bg-stone-950/75 p-5 flex items-center justify-center overflow-hidden cursor-pointer"
                    >
                      <div className="absolute inset-0 bg-radial-glow opacity-65 group-hover:opacity-100 transition-opacity" />
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="relative z-10 w-full h-full object-contain drop-shadow-[0_16px_18px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-stone-950/85 border border-amber-500/35 text-amber-300 text-[11px] font-bold">
                        {dish.badge}
                      </span>
                      <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-stone-900/90 p-1.5 rounded-full text-amber-400 border border-stone-700">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <h3 className="text-xl font-bold font-serif text-stone-50 group-hover:text-amber-300 transition-colors leading-snug">
                          {dish.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>

                      <div className="space-y-4 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {dish.highlights.map((h, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-950/80 border border-stone-800 text-[11px] font-medium text-amber-200/90"
                            >
                              <Check className="w-3 h-3 text-amber-400" />
                              {h}
                            </span>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <a
                              href={getWhatsAppUrl(lang, `${activeDay.name} - ${dish.name}`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-400 hover:text-emerald-300 transition-colors"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" />
                              <span>WhatsApp</span>
                            </a>
                            <a
                              href={PHONE_HREF}
                              className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>{PHONE_DISPLAY}</span>
                            </a>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onPreview({
                                src: dish.image,
                                title: `${activeDay.name} • ${dish.name}`,
                                desc: dish.description,
                              })
                            }
                            className="text-xs text-stone-400 hover:text-stone-200 underline underline-offset-4 cursor-pointer"
                          >
                            {lang === 'es' ? 'Ampliar' : 'Zoom'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* VIEW MODE B: Full Weekly Calendar Overview (Martes -> Domingo) */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.days.map((day) => {
              const isToday = !isMondayClosed && day.dayIndex === austinToday;
              return (
                <div
                  key={day.dayIndex}
                  onClick={() => {
                    setSelectedDayIndex(day.dayIndex);
                    setShowFullWeek(false);
                  }}
                  className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                    isToday
                      ? 'bg-stone-900 border-amber-500/60'
                      : 'bg-stone-900/70 border-stone-800 hover:border-amber-500/35'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-800">
                      <div>
                        <h3 className="text-lg font-extrabold font-serif text-white flex items-center gap-2">
                          <span>{day.name}</span>
                          {isToday && (
                            <span className="text-[10px] font-sans font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500 text-stone-950">
                              {lang === 'es' ? 'Hoy' : 'Today'}
                            </span>
                          )}
                        </h3>
                        <p className="text-[11px] text-stone-400">{day.hours}</p>
                      </div>
                      <span className="text-xs font-semibold text-amber-400">
                        {lang === 'es' ? 'Ver platos →' : 'View dishes →'}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {day.dishes.map((dish) => (
                        <li key={dish.id} className="flex items-center gap-3">
                          <div className="w-14 h-14 rounded-xl bg-stone-950 border border-stone-800 p-1.5 shrink-0 flex items-center justify-center">
                            <img
                              src={dish.image}
                              alt={dish.name}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-stone-100 leading-snug">
                              {dish.name}
                            </p>
                            <p className="text-[11px] text-amber-300/80 font-medium">
                              {dish.badge}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
