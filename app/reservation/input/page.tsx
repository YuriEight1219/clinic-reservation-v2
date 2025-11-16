import Link from "next/link";

import { PatientSummary } from "@/app/components/patient-summary";
import { resolvePatientFromParams } from "@/lib/patient";
import {
  ensurePeriod,
  formatFullDateLabel,
  generateTimeSlots,
  getPeriodLabel,
} from "@/lib/schedule";
import { getSingleValue, todayIso } from "@/lib/search-params";

type InputPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ReservationInputPage({
  searchParams,
}: InputPageProps) {
  const params = (await searchParams) ?? {};
  const patient = resolvePatientFromParams(params);
  const visitDate = getSingleValue(params.visitDate) || todayIso();
  const period = ensurePeriod(getSingleValue(params.period));
  const periodLabel = getPeriodLabel(period);
  const slots = generateTimeSlots(period);
  const visitDateLabel = formatFullDateLabel(visitDate);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <PatientSummary {...patient} />

        <section className="mt-8 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-emerald-600">予約入力</p>
            <h2 className="text-2xl font-bold text-slate-900">
              {visitDateLabel} / {periodLabel}
            </h2>
            <p className="text-sm text-slate-600">空き時間に表示される⭕️を押して予約確認へ進みます。</p>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm text-slate-800">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">時間</th>
                  <th className="px-4 py-3 text-center">空き状況</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr key={slot.value} className="odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-3 font-semibold">{slot.label}</td>
                    <td className="px-4 py-3 text-center">
                      {slot.available ? (
                        <Link
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-4 py-1 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                          href={{
                            pathname: "/reservation/confirm",
                            query: {
                              cardNumber: patient.cardNumber,
                              dateOfBirth: patient.dateOfBirth,
                              visitDate,
                              period,
                              slot: slot.value,
                            },
                          }}
                        >
                          ⭕️ 選択
                        </Link>
                      ) : (
                        <span className="text-slate-300">❌</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 text-right">
            <Link
              href={{
                pathname: "/reservation/status",
                query: {
                  cardNumber: patient.cardNumber,
                  dateOfBirth: patient.dateOfBirth,
                },
              }}
              className="text-sm font-semibold text-slate-500 hover:text-slate-700"
            >
              ← 予約状況へ戻る
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
