import { useState, useEffect } from "react";
import { getClientes, addPresupuesto } from "../services/db";

interface Cliente {
  id: number;
  nombre: string;
}

interface Props {
  onSuccess: () => void;
}

export default function PresupuestoForm({ onSuccess }: Props) {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [clienteId, setClienteId] = useState<number | null>(null);
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState<number>(0);
  const [fecha, setFecha] = useState("");

  useEffect(() => {
    // Cargar clientes desde IndexedDB
    getClientes().then(setClientes);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clienteId) return;

    await addPresupuesto({
      cliente_id: clienteId,
      descripcion,
      monto,
      fecha,
    });

    // limpiar inputs
    setDescripcion("");
    setMonto(0);
    setFecha("");

    // notificar al padre
    onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-4 rounded shadow"
    >
      <h2 className="text-lg font-semibold">Nuevo Presupuesto</h2>
      <select
        className="w-full border p-2 rounded"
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
        className="w-full border p-2 rounded"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      />
      <input
        type="number"
        className="w-full border p-2 rounded"
        placeholder="Monto"
        value={monto}
        onChange={(e) => setMonto(Number(e.target.value))}
        required
      />
      <input
        type="date"
        className="w-full border p-2 rounded"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        required
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Guardar
      </button>
    </form>
  );
}