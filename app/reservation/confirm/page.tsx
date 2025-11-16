import Link from "next/link";

import { PatientSummary } from "@/app/components/patient-summary";
import { resolvePatientFromParams } from "@/lib/patient";
import {
  ensurePeriod,
  formatFullDateLabel,
  getPeriodLabel,
} from "@/lib/schedule";
import { getSingleValue, todayIso } from "@/lib/search-params";

type ConfirmPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ReservationConfirmPage({
  searchParams,
}: ConfirmPageProps) {
  const params = (await searchParams) ?? {};
  const patient = resolvePatientFromParams(params);
  const visitDate = getSingleValue(params.visitDate) || todayIso();
  const period = ensurePeriod(getSingleValue(params.period));
  const periodLabel = getPeriodLabel(period);
  const slot = getSingleValue(params.slot) || "--:--";
  const visitDateLabel = formatFullDateLabel(visitDate);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <PatientSummary {...patient} />

        <section className="mt-8 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
          <header className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-emerald-600">予約確認</p>
            <h2 className="text-2xl font-bold text-slate-900">内容をご確認ください</h2>
          </header>

          <dl className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-100 px-4 py-3">
              <dt className="text-xs font-semibold text-slate-500">受診日</dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900">
                {visitDateLabel}
              </dd>
            </div>
            <div className="rounded-2xl border border-slate-100 px-4 py-3">
              <dt className="text-xs font-semibold text-slate-500">時間帯</dt>
              <dd className="mt-1 text-lg font-semibold text-slate-900">
                {periodLabel} / {slot}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={{
                pathname: "/reservation/input",
                query: {
                  cardNumber: patient.cardNumber,
                  dateOfBirth: patient.dateOfBirth,
                  visitDate,
                  period,
                },
              }}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-center font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              修正する
            </Link>

            <Link
              href={{
                pathname: "/reservation/complete",
                query: {
                  cardNumber: patient.cardNumber,
                  dateOfBirth: patient.dateOfBirth,
                  visitDate,
                  period,
                  slot,
                },
              }}
              className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-center font-semibold text-white shadow-lg transition hover:bg-emerald-500"
            >
              OK
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
