import Link from "next/link";

import { PatientSummary } from "@/app/components/patient-summary";
import { resolvePatientFromParams } from "@/lib/patient";
import {
  ensurePeriod,
  formatFullDateLabel,
  getPeriodLabel,
} from "@/lib/schedule";
import { getSingleValue, todayIso } from "@/lib/search-params";

type CompletePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ReservationCompletePage({
  searchParams,
}: CompletePageProps) {
  const params = (await searchParams) ?? {};
  const patient = resolvePatientFromParams(params);
  const visitDate = getSingleValue(params.visitDate) || todayIso();
  const slot = getSingleValue(params.slot) || "--:--";
  const period = ensurePeriod(getSingleValue(params.period));
  const visitDateLabel = formatFullDateLabel(visitDate);
  const periodLabel = getPeriodLabel(period);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <PatientSummary {...patient} />

        <section className="mt-8 rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-100">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl">
            ✅
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">予約が完了しました</h2>
          <p className="mt-2 text-sm text-slate-600">
            STEP1ではダミーの完了画面です。ブラウザを閉じてもデータは保存されません。
          </p>

          <div className="mt-6 space-y-2 text-sm text-slate-600">
            <p>
              受診日：<span className="font-semibold text-slate-900">{visitDateLabel}</span>
            </p>
            <p>
              時間：<span className="font-semibold text-slate-900">{periodLabel} / {slot}</span>
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href={{ pathname: "/" }}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-600 hover:bg-slate-50"
            >
              ログイン画面へ戻る
            </Link>
            <Link
              href={{
                pathname: "/reservation/status",
                query: {
                  cardNumber: patient.cardNumber,
                  dateOfBirth: patient.dateOfBirth,
                },
              }}
              className="w-full rounded-2xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow-lg transition hover:bg-emerald-500"
            >
              予約状況を再確認
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
