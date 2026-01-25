import { useEffect, useState } from "react";
import { getClientes, getPresupuestos } from "../services/db";
import DashboardCard from "../components/DashboardCard";
import { ResponsivePie } from "@nivo/pie";

interface ChartData {
  id: string;
  value: number;
}

export default function Dashboard() {
  const [clientesCount, setClientesCount] = useState(0);
  const [presupuestosCount, setPresupuestosCount] = useState(0);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [totalMonto, setTotalMonto] = useState(0);

  useEffect(() => {
    Promise.all([getClientes(), getPresupuestos()]).then(([clientes, presupuestos]) => {
      setClientesCount(clientes.length);
      setPresupuestosCount(presupuestos.length);

      const total = presupuestos.reduce((acc, p) => acc + p.monto, 0);
      setTotalMonto(total);

      const counts: Record<number, number> = {};
      presupuestos.forEach((p) => {
        counts[p.cliente_id] = (counts[p.cliente_id] || 0) + 1;
      });

      const data: ChartData[] = clientes.map((c) => ({
        id: c.nombre,
        value: counts[c.id] || 0,
      }));

      setChartData(data);
    });
  }, []);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(value);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900 text-gray-100 min-h-screen">
      <DashboardCard title="Clientes" value={clientesCount} />
      <DashboardCard title="Presupuestos" value={presupuestosCount} />
      <DashboardCard title="Total Monto" value={formatCurrency(totalMonto)} />

      <div className="col-span-1 md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
          Distribución de Presupuestos por Cliente
        </h2>
        <div style={{ height: 400 }}>
          <ResponsivePie
            data={chartData}
            margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
            innerRadius={0.6}
            padAngle={1}
            cornerRadius={4}
            colors={{ scheme: "nivo" }}
            borderWidth={2}
            borderColor={{ from: "color", modifiers: [["darker", 0.3]] }}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="#ddd"
            arcLinkLabelsThickness={2}
            arcLinkLabelsColor={{ from: "color" }}
            arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
            motionConfig="gentle"
            tooltip={({ datum }) => (
              <div className="bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 p-2 rounded shadow text-sm">
                <strong>{datum.id}</strong>: {datum.value} presupuestos
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}