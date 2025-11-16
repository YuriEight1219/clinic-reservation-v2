import Link from "next/link";

import { PatientSummary } from "@/app/components/patient-summary";
import { resolvePatientFromParams } from "@/lib/patient";
import {
  getPeriodLabel,
  getUpcomingAvailability,
  type ReservationPeriod,
} from "@/lib/schedule";

type StatusPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

const periodOrder: ReservationPeriod[] = ["morning", "afternoon"];

export default async function ReservationStatusPage({
  searchParams,
}: StatusPageProps) {
  const params = (await searchParams) ?? {};
  const patient = resolvePatientFromParams(params);
  const availability = getUpcomingAvailability();

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <PatientSummary {...patient} />

        <section className="mt-8 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
          <header className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-emerald-600">予約状況</p>
            <h2 className="text-2xl font-bold text-slate-900">
              本日から3日分の空き状況
            </h2>
            <p className="text-sm text-slate-600">
              空きがある時間帯を選択すると、詳細な時間帯を表示します。
            </p>
          </header>

          <div className="mt-6 space-y-4">
            {availability.map((day) => (
              <article
                key={day.isoDate}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex items-baseline justify-between">
                  <p className="text-base font-semibold text-slate-900">
                    {day.label}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {day.isoDate}
                  </p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {periodOrder.map((period) => {
                    const isAvailable =
                      period === "morning"
                        ? day.morningAvailable
                        : day.afternoonAvailable;
                    const periodLabel = getPeriodLabel(period);

                    if (!isAvailable) {
                      return (
                        <div
                          key={`${day.isoDate}-${period}`}
                          className="rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-400"
                        >
                          {periodLabel}：空なし
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={`${day.isoDate}-${period}`}
                        className="rounded-2xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-700 shadow-inner transition hover:bg-emerald-100"
                        href={{
                          pathname: "/reservation/input",
                          query: {
                            cardNumber: patient.cardNumber,
                            dateOfBirth: patient.dateOfBirth,
                            visitDate: day.isoDate,
                            period,
                          },
                        }}
                      >
                        {periodLabel}：空あり ▶
                      </Link>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
