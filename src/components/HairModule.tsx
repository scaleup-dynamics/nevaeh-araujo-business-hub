import { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, ClipboardCopy, Clock, Sparkles } from 'lucide-react';
import { HAIR_SERVICES, IMAGES, TIME_SLOTS } from '@/data/storefront';
import {
  buildHairDmSummary,
  formatDateLine,
  formatDay,
  nextDays,
} from '@/lib/storefrontLogic';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDemoStore } from '@/store/DemoStoreContext';
import { cn } from '@/lib/utils';
import {
  ConfirmBanner,
  Drawer,
  EditorialImage,
  Field,
  GlassCard,
  SectionHeading,
  inputClass,
} from '@/components/ui';

interface BookingState {
  serviceId: string;
  dateKey: string;
  time: string;
  clientName: string;
}

export function HairModule() {
  const { t } = useLanguage();
  const { addRecord } = useDemoStore();
  const [drawerServiceId, setDrawerServiceId] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [booking, setBooking] = useState<BookingState | null>(null);
  const [copied, setCopied] = useState(false);

  const days = useMemo(() => nextDays(7), []);
  const drawerService = HAIR_SERVICES.find((s) => s.id === drawerServiceId) ?? null;
  const confirmedService = booking
    ? HAIR_SERVICES.find((s) => s.id === booking.serviceId) ?? null
    : null;
  const confirmedDate = booking
    ? days.find((d) => d.toDateString() === booking.dateKey) ?? null
    : null;

  const openDrawer = (serviceId: string) => {
    setDrawerServiceId(serviceId);
    setSelectedDay(null);
    setSelectedTime(null);
    setClientName('');
    setBooking(null);
    setCopied(false);
  };

  const closeDrawer = () => {
    setDrawerServiceId(null);
    setBooking(null);
    setCopied(false);
  };

  const confirmAppointment = () => {
    if (!drawerService || !selectedDay || !selectedTime) return;
    addRecord({
      kind: 'hair',
      customer: clientName.trim() || 'Guest Client',
      summary: drawerService.name,
      meta: `${formatDay(selectedDay)} • ${selectedTime} • ${drawerService.duration}`,
      amount: drawerService.price,
    });
    setBooking({
      serviceId: drawerService.id,
      dateKey: selectedDay.toDateString(),
      time: selectedTime,
      clientName,
    });
  };

  const dmSummary =
    booking && confirmedService && confirmedDate
      ? buildHairDmSummary({
          service: confirmedService,
          dayLabel: formatDay(confirmedDate),
          dateLabel: formatDateLine(confirmedDate),
          time: booking.time,
          clientName: booking.clientName,
        })
      : '';

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(dmSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="hair" className="section-scroll">
      <SectionHeading
        eyebrow={t.hair.eyebrow}
        title="Hair & Beauty"
        handle="@nevaeh_funkyzen"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
        <GlassCard className="relative overflow-hidden md:col-span-2 lg:min-h-[240px]">
          <EditorialImage
            src={IMAGES.hair}
            alt="Sleek glossy silk press hairstyle inside a warm Houston salon studio"
            className="h-48 w-full object-cover object-top md:h-64 lg:h-full"
            loading="lazy"
            fallbackLabel="Hair & Beauty Studio"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 lg:p-8">
            <h3 className="ds-h3 font-semibold text-white">
              {t.hair.studioTitle}
            </h3>
            <p className="mt-1 max-w-lg text-xs leading-relaxed text-white/90 md:text-sm">
              {t.hair.studioDesc}
            </p>
          </div>
        </GlassCard>

        {HAIR_SERVICES.map((service) => (
          <GlassCard
            key={service.id}
            className="ds-card-pad flex flex-col justify-between gap-4 transition-shadow hover:shadow-[0_14px_38px_rgba(30,24,21,0.09)]"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <p className="text-base font-semibold leading-snug text-ink">
                  {service.name}
                </p>
                <span className="shrink-0 font-serif text-xl font-bold text-ink tabular-nums">
                  ${service.price}
                </span>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-medium text-taupe">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  {service.duration}
                </span>
                {service.note && (
                  <>
                    <span aria-hidden="true">•</span>
                    <span className="text-terracotta">{service.note}</span>
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              aria-label={`Request Appointment for ${service.name}`}
              onClick={() => openDrawer(service.id)}
              className="min-h-[42px] w-full rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              {t.hair.requestAppt}
            </button>
          </GlassCard>
        ))}
      </div>

      <Drawer
        open={Boolean(drawerService)}
        onClose={closeDrawer}
        title={booking ? t.hair.apptRequested : t.hair.selectDateTime}
      >
        {booking && confirmedService && confirmedDate ? (
          <div className="space-y-4">
            <ConfirmBanner
              icon={<CheckCircle2 className="h-6 w-6" />}
              title={t.hair.apptRequested}
              message={`${confirmedService.name} on ${formatDay(confirmedDate)}, ${formatDateLine(confirmedDate)} at ${booking.time}. Send your summary to @nevaeh_funkyzen on Instagram to finalize your chair.`}
            />
            <div className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {t.sweets.addedToFounder}
            </div>
            <div className="rounded-2xl border border-dashed border-linen bg-white/90 p-4">
              <p className="whitespace-pre-line text-sm font-medium leading-relaxed text-ink">
                {dmSummary}
              </p>
            </div>
            <button
              type="button"
              onClick={copySummary}
              className={cn(
                'flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition-all active:scale-[0.98]',
                copied ? 'bg-emerald-700' : 'bg-ink hover:opacity-90'
              )}
            >
              <ClipboardCopy className="h-4 w-4" />
              {copied ? t.sweets.copiedDm : t.hair.copyRequest}
            </button>
            <button
              type="button"
              onClick={closeDrawer}
              className="min-h-[46px] w-full rounded-full border border-linen bg-white/90 py-3 text-sm font-semibold text-ink transition-all hover:border-terracotta/60 active:scale-[0.98]"
            >
              {t.hair.done}
            </button>
          </div>
        ) : drawerService ? (
          <div className="space-y-5">
            <div className="rounded-2xl border border-linen bg-blush/50 p-4">
              <p className="text-sm font-semibold text-ink">{drawerService.name}</p>
              <p className="mt-0.5 text-xs font-medium text-taupe tabular-nums">
                ${drawerService.price} • {drawerService.duration}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-taupe">
                {t.hair.pickDay}
              </p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {days.map((day, idx) => {
                  const active = selectedDay?.toDateString() === day.toDateString();
                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedDay(day)}
                      className={cn(
                        'flex min-h-[58px] min-w-[66px] shrink-0 flex-col items-center justify-center rounded-2xl border px-2 py-2 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink',
                        active
                          ? 'border-ink bg-ink text-white shadow-sm'
                          : 'border-linen bg-white/90 text-taupe hover:border-terracotta/60 hover:text-ink'
                      )}
                    >
                      <span className="text-[10px] font-semibold">
                        {idx === 0 ? 'Today' : formatDay(day)}
                      </span>
                      <span className="mt-0.5 text-xs font-bold tabular-nums">
                        {formatDateLine(day)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-taupe">{t.hair.pickTime}</p>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const active = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedTime(slot)}
                      className={cn(
                        'min-h-[44px] rounded-full border px-2 py-2.5 text-xs font-semibold whitespace-nowrap tabular-nums transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink',
                        active
                          ? 'border-ink bg-ink text-white shadow-sm'
                          : 'border-linen bg-white/90 text-taupe hover:border-terracotta/60 hover:text-ink'
                      )}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <Field label={t.hair.yourNameOpt}>
              <input
                className={inputClass}
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="First name"
                autoComplete="name"
              />
            </Field>

            <button
              type="button"
              disabled={!selectedDay || !selectedTime}
              onClick={confirmAppointment}
              className={cn(
                'flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-all',
                selectedDay && selectedTime
                  ? 'bg-ink shadow-md hover:opacity-90 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-taupe/35'
              )}
            >
              <CalendarCheck className="h-4 w-4" />
              {t.hair.confirmAppt}
            </button>
          </div>
        ) : null}
      </Drawer>
    </section>
  );
}
