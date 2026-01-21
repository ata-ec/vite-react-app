export default function StatsCards() {
  const stats = [
    { label: "Total Books", value: 1250 },
    { label: "Total Members", value: 340 },
    { label: "Active Borrows", value: 89 },
    { label: "Overdue Books", value: 12, danger: true },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-white rounded-lg border p-5"
        >
          <p className="text-sm text-gray-500">{s.label}</p>
          <p className={`text-2xl font-bold mt-1 ${s.danger ? "text-red-600" : "text-gray-800"}`}>
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}
