type PatientSummaryProps = {
  cardNumber: string;
  dateOfBirth: string;
  fullName: string;
  className?: string;
};

const summaryItems = [
  { label: "診察券番号", key: "cardNumber" as const },
  { label: "生年月日", key: "dateOfBirth" as const },
  { label: "氏名", key: "fullName" as const },
];

export function PatientSummary({
  cardNumber,
  dateOfBirth,
  fullName,
  className,
}: PatientSummaryProps) {
  const containerClass = [
    "rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={containerClass}>
      <p className="text-sm font-medium text-slate-500">ご本人情報</p>
      <dl className="mt-3 grid gap-2 text-base text-slate-900 sm:grid-cols-3">
        {summaryItems.map(({ label, key }) => (
          <div key={key} className="rounded-lg bg-slate-50 px-3 py-2">
            <dt className="text-xs font-semibold text-slate-500">{label}</dt>
            <dd className="mt-1 font-semibold">
              {key === "cardNumber" && cardNumber}
              {key === "dateOfBirth" && dateOfBirth}
              {key === "fullName" && fullName}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
