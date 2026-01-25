interface Props {
  title: string;
  value: string | number;
}

export default function DashboardCard({ title, value }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded p-6 text-center">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        {value}
      </p>
    </div>
  );
}