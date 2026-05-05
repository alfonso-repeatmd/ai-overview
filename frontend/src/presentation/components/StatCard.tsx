interface Props {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  colorClass?: string;
  subtitle?: string;
}

export default function StatCard({ title, value, icon, colorClass = 'text-indigo-600', subtitle }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className={`text-3xl font-bold mt-1 ${colorClass}`}>{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg bg-gray-50 ${colorClass}`}>{icon}</div>
      </div>
    </div>
  );
}
