import { useEffect, useState } from "react";
import {
  getPresupuestos,
  deletePresupuesto,
  updatePresupuesto,
  getClientes,
} from "../services/db";
import Table, { type Column } from "../components/Table";
import PresupuestoForm from "../components/PresupuestoForm";
import { Toaster, toast } from "react-hot-toast";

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
  const [presupuestoToDelete, setPresupuestoToDelete] = useState<Presupuesto | null>(null);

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

  const handleDelete = async () => {
    if (!presupuestoToDelete) return;
    try {
      await deletePresupuesto(presupuestoToDelete.id);
      setPresupuestos((prev) => prev.filter((p) => p.id !== presupuestoToDelete.id));
      toast.success("Presupuesto eliminado correctamente");
    } catch {
      toast.error("Error al eliminar presupuesto");
    } finally {
      setPresupuestoToDelete(null);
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
      toast.success("Presupuesto actualizado correctamente");
      setEditing(null);
      setClienteId(null);
      setDescripcion("");
      setMonto(0);
      setFecha("");
      cargarPresupuestos();
    } catch {
      toast.error("Error al actualizar presupuesto");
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
    <div className="p-6 space-y-6 bg-gray-900 text-gray-100 min-h-screen">
      <Toaster position="top-right" />
      <h1 className="text-2xl font-bold">Presupuestos</h1>

      <PresupuestoForm
        onSuccess={() => {
          cargarPresupuestos();
          toast.success("Presupuesto creado correctamente");
        }}
      />

      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <form
            onSubmit={handleUpdate}
            className="bg-gray-800 text-gray-100 p-6 rounded-lg shadow-lg space-y-4 w-96"
          >
            <h2 className="text-lg font-semibold">Editar Presupuesto</h2>
            <select
              className="w-full border border-gray-700 p-2 rounded bg-gray-700 text-gray-100"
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
              className="w-full border border-gray-700 p-2 rounded bg-gray-700 text-gray-100 placeholder-gray-400"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
              placeholder="Descripción"
            />
            <input
              type="number"
              className="w-full border border-gray-700 p-2 rounded bg-gray-700 text-gray-100 placeholder-gray-400"
              value={monto}
              onChange={(e) => setMonto(Number(e.target.value))}
              required
              placeholder="Monto"
            />
            <input
              type="date"
              className="w-full border border-gray-700 p-2 rounded bg-gray-700 text-gray-100"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
            />
            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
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
        onDelete={(presupuesto) => setPresupuestoToDelete(presupuesto)}
      />

      {presupuestoToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="bg-gray-800 text-gray-100 p-6 rounded-lg shadow-lg space-y-4 w-96">
            <h2 className="text-lg font-semibold">Confirmar eliminación</h2>
            <p>
              ¿Seguro que deseas eliminar el presupuesto{" "}
              <span className="font-bold">{presupuestoToDelete.descripcion}</span>?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setPresupuestoToDelete(null)}
                className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}