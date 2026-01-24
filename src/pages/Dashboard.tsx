import { useEffect, useState } from "react";
import { getClientes, getPresupuestos } from "../services/db";
import DashboardCard from "../components/DashboardCard";

export default function Dashboard() {
  const [clientesCount, setClientesCount] = useState(0);
  const [presupuestosCount, setPresupuestosCount] = useState(0);

  useEffect(() => {
    // Cargar clientes y presupuestos desde IndexedDB
    getClientes().then((clientes) => setClientesCount(clientes.length));
    getPresupuestos().then((presupuestos) =>
      setPresupuestosCount(presupuestos.length)
    );
  }, []);

  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      <DashboardCard title="Clientes" value={clientesCount} />
      <DashboardCard title="Presupuestos" value={presupuestosCount} />
    </div>
  );
}