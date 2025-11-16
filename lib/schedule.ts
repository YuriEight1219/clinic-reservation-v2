export type ReservationPeriod = "morning" | "afternoon";

export type DayAvailability = {
  isoDate: string;
  label: string;
  morningAvailable: boolean;
  afternoonAvailable: boolean;
};

export type TimeSlot = {
  label: string;
  value: string;
  available: boolean;
};

const PERIOD_PRESETS: Record<ReservationPeriod, { label: string; startHour: number; endHour: number }> = {
  morning: { label: "午前", startHour: 9, endHour: 12 },
  afternoon: { label: "午後", startHour: 15, endHour: 18 },
};

const SLOT_INTERVAL_MINUTES = 15;

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  month: "numeric",
  day: "numeric",
  weekday: "short",
});

const longDateFormatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "short",
});

export function getUpcomingAvailability(
  days = 3,
  baseDate = new Date(),
): DayAvailability[] {
  return Array.from({ length: days }, (_, index) => {
    const referenceDate = new Date(baseDate);
    referenceDate.setHours(0, 0, 0, 0);
    referenceDate.setDate(referenceDate.getDate() + index);

    const isoDate = referenceDate.toISOString().slice(0, 10);
    const label = dateFormatter.format(referenceDate);

    return {
      isoDate,
      label,
      morningAvailable: index % 2 === 0,
      afternoonAvailable: index % 3 !== 0,
    };
  });
}

export function getPeriodLabel(period: ReservationPeriod) {
  return PERIOD_PRESETS[period].label;
}

export function ensurePeriod(value?: string | null): ReservationPeriod {
  if (value === "afternoon" || value === "morning") {
    return value;
  }
  return "morning";
}

export function generateTimeSlots(period: ReservationPeriod): TimeSlot[] {
  const preset = PERIOD_PRESETS[period];
  const slots: TimeSlot[] = [];

  for (let hour = preset.startHour; hour < preset.endHour; hour += 1) {
    for (let minute = 0; minute < 60; minute += SLOT_INTERVAL_MINUTES) {
      const slotIndex = slots.length;
      const label = `${padUnit(hour)}:${padUnit(minute)}`;
      slots.push({
        label,
        value: label,
        available: (slotIndex + (period === "afternoon" ? 1 : 0)) % 3 !== 0,
      });
    }
  }

  return slots;
}

export function formatFullDateLabel(isoDate: string) {
  if (!isoDate) return "日付未選択";
  const parsedDate = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) {
    return "日付未選択";
  }
  return longDateFormatter.format(parsedDate);
}

function padUnit(value: number) {
  return value.toString().padStart(2, "0");
}
