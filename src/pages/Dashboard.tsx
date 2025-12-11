import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardCard from "../components/DashboardCard";

export default function Dashboard() {
  const [clientesCount, setClientesCount] = useState(0);
  const [presupuestosCount, setPresupuestosCount] = useState(0);

  useEffect(() => {
    api.get("/clientes").then(res => setClientesCount(res.data.length));
    api.get("/presupuestos").then(res => setPresupuestosCount(res.data.length));
  }, []);

  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      <DashboardCard title="Clientes" value={clientesCount} />
      <DashboardCard title="Presupuestos" value={presupuestosCount} />
    </div>
  );
}