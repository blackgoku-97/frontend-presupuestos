import { useEffect, useState } from "react";
import {
  getPresupuestos,
  deletePresupuesto,
  updatePresupuesto,
  getClientes,
} from "../services/db";
import Table, { type Column } from "../components/Table";
import PresupuestoForm from "../components/PresupuestoForm";
import Alert from "../components/Alert";

interface Presupuesto {
  id: number;
  cliente_id: number;
  descripcion: string;
  monto: number;
  fecha: string;
}

interface Cliente {
  id: number;
  nombre: string;
}

export default function Presupuestos() {
  const [presupuestos, setPresupuestos] = useState<Presupuesto[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [editing, setEditing] = useState<Presupuesto | null>(null);
  const [clienteId, setClienteId] = useState<number | null>(null);
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState<number>(0);
  const [fecha, setFecha] = useState("");
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const cargarPresupuestos = async () => {
    const data = await getPresupuestos();
    setPresupuestos(data);
  };

  const cargarClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  useEffect(() => {
    cargarPresupuestos();
    cargarClientes();
  }, []);

  const handleEdit = (presupuesto: Presupuesto) => {
    setEditing(presupuesto);
    setClienteId(presupuesto.cliente_id);
    setDescripcion(presupuesto.descripcion);
    setMonto(presupuesto.monto);
    setFecha(presupuesto.fecha);
  };

  const handleDelete = async (presupuesto: Presupuesto) => {
    try {
      if (confirm(`¿Eliminar presupuesto "${presupuesto.descripcion}"?`)) {
        await deletePresupuesto(presupuesto.id);
        setAlert({
          type: "success",
          message: "Presupuesto eliminado correctamente",
        });
        cargarPresupuestos();
      }
    } catch {
      setAlert({ type: "error", message: "Error al eliminar presupuesto" });
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !clienteId) return;
    try {
      await updatePresupuesto({
        id: editing.id,
        cliente_id: clienteId,
        descripcion,
        monto,
        fecha,
      });
      setAlert({
        type: "success",
        message: "Presupuesto actualizado correctamente",
      });
      setEditing(null);
      setClienteId(null);
      setDescripcion("");
      setMonto(0);
      setFecha("");
      cargarPresupuestos();
    } catch {
      setAlert({ type: "error", message: "Error al actualizar presupuesto" });
    }
  };

  const columns: Column<Presupuesto>[] = [
    { header: "ID", accessor: "id" },
    { header: "Cliente ID", accessor: "cliente_id" },
    { header: "Descripción", accessor: "descripcion" },
    { header: "Monto", accessor: "monto" },
    { header: "Fecha", accessor: "fecha" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Presupuestos</h1>
      {alert && <Alert type={alert.type} message={alert.message} />}
      <PresupuestoForm
        onSuccess={() => {
          cargarPresupuestos();
          setAlert({
            type: "success",
            message: "Presupuesto creado correctamente",
          });
        }}
      />
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <form
            onSubmit={handleUpdate}
            className="bg-white p-6 rounded shadow space-y-4 w-96"
          >
            <h2 className="text-lg font-semibold">Editar Presupuesto</h2>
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
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
            />
            <input
              type="number"
              className="w-full border p-2 rounded"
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
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded bg-gray-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-blue-600 text-white"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}
      <Table
        columns={columns}
        data={presupuestos}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}