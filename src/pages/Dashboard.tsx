import { useEffect, useState } from "react";
import { getClientes, getPresupuestos } from "../services/db";
import DashboardCard from "../components/DashboardCard";
import { ResponsivePie } from "@nivo/pie";

export default function Dashboard() {
  const [clientesCount, setClientesCount] = useState(0);
  const [presupuestosCount, setPresupuestosCount] = useState(0);
  const [chartData, setChartData] = useState<any[]>([]);
  const [totalMonto, setTotalMonto] = useState(0);

  useEffect(() => {
    Promise.all([getClientes(), getPresupuestos()]).then(([clientes, presupuestos]) => {
      setClientesCount(clientes.length);
      setPresupuestosCount(presupuestos.length);

      // Calcular total de montos
      const total = presupuestos.reduce((acc, p) => acc + p.monto, 0);
      setTotalMonto(total);

      // Agrupar presupuestos por cliente
      const counts: Record<number, number> = {};
      presupuestos.forEach((p) => {
        counts[p.cliente_id] = (counts[p.cliente_id] || 0) + 1;
      });

      const data = clientes.map((c) => ({
        id: c.nombre,
        value: counts[c.id] || 0,
      }));

      setChartData(data);
    });
  }, []);

  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      {/* Métricas simples */}
      <DashboardCard title="Clientes" value={clientesCount} />
      <DashboardCard title="Presupuestos" value={presupuestosCount} />
      <DashboardCard title="Total Monto" value={`$${totalMonto}`} />

      {/* Gráfico circular */}
      <div className="col-span-2 bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Distribución de Presupuestos por Cliente</h2>
        <div style={{ height: 400 }}>
          <ResponsivePie
            data={chartData}
            margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
            innerRadius={0.5}
            padAngle={1}
            cornerRadius={3}
            colors={{ scheme: "set2" }}
            borderWidth={1}
            borderColor={{ from: "color", modifiers: [["darker", 0.2]] }}
            arcLinkLabelsSkipAngle={10}
            arcLinkLabelsTextColor="#333333"
            arcLinkLabelsThickness={2}
            arcLinkLabelsColor={{ from: "color" }}
            arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
          />
        </div>
      </div>
    </div>
  );
}