import { getDefaultPatientInputs } from "@/lib/patient";

const pageCopy = {
  title: "オンライン診療予約",
  description:
    "STEP1では画面遷移のみを確認します。診察券番号と生年月日を入力し、予約状況を確認してください。",
};

export default function LoginPage() {
  const defaults = getDefaultPatientInputs();

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-xl flex-col gap-8 px-6 py-16">
        <header>
          <p className="text-sm font-semibold text-emerald-600">STEP1</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {pageCopy.title}
          </h1>
          <p className="mt-3 text-base text-slate-600">{pageCopy.description}</p>
        </header>

        <section className="rounded-3xl bg-white/95 p-8 shadow-xl ring-1 ring-slate-100">
          <form
            action="/reservation/status"
            method="get"
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="cardNumber"
                className="text-sm font-semibold text-slate-700"
              >
                診察券番号
              </label>
              <input
                id="cardNumber"
                name="cardNumber"
                defaultValue={defaults.cardNumber}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-base text-slate-900 shadow-inner focus:border-emerald-500 focus:outline-none"
                placeholder="例: A0001"
                required
              />
            </div>

            <div>
              <label
                htmlFor="dateOfBirth"
                className="text-sm font-semibold text-slate-700"
              >
                生年月日
              </label>
              <input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                defaultValue={defaults.dateOfBirth}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-base text-slate-900 shadow-inner focus:border-emerald-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-emerald-500"
            >
              予約状況を確認
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
