import { useState } from "react";
import { addPresupuesto, getClientes } from "../services/db";

interface Props {
  onSuccess: () => void;
}

export default function PresupuestoForm({ onSuccess }: Props) {
  const [clienteId, setClienteId] = useState<number | null>(null);
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState<number>(0);
  const [fecha, setFecha] = useState("");
  const [clientes, setClientes] = useState<{ id: number; nombre: string }[]>([]);

  // cargar clientes al montar
  useState(() => {
    getClientes().then(setClientes);
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!clienteId) return;

    await addPresupuesto({ cliente_id: clienteId, descripcion, monto, fecha });

    setClienteId(null);
    setDescripcion("");
    setMonto(0);
    setFecha("");

    onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded shadow text-gray-900 dark:text-gray-100"
    >
      <h2 className="text-lg font-semibold">Nuevo Presupuesto</h2>

      <select
        className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        value={clienteId ?? ""}
        onChange={(e) => setClienteId(Number(e.target.value))}
        required
      >
        <option value="">Seleccione un cliente</option>
        {clientes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nombre}
          </option>
        ))}
      </select>

      <input
        className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      />

      <input
        type="number"
        className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400"
        placeholder="Monto"
        value={monto}
        onChange={(e) => setMonto(Number(e.target.value))}
        required
      />

      <input
        type="date"
        className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
      >
        Guardar
      </button>
    </form>
  );
}