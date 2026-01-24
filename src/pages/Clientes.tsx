import { useEffect, useState } from "react";
import { getClientes, deleteCliente } from "../services/db";
import Table, { type Column } from "../components/Table";
import ClienteForm from "../components/ClienteForm";
import { Toaster, toast } from "react-hot-toast";

interface Cliente {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
}

export default function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [search, setSearch] = useState("");
  const [clienteToDelete, setClienteToDelete] = useState<Cliente | null>(null);

  const cargarClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const handleDelete = async () => {
    if (!clienteToDelete) return;
    try {
      await deleteCliente(clienteToDelete.id);
      setClientes((prev) => prev.filter((c) => c.id !== clienteToDelete.id));
      toast.success("Cliente eliminado correctamente");
    } catch {
      toast.error("Error al eliminar cliente");
    } finally {
      setClienteToDelete(null);
    }
  };

  const columns: Column<Cliente>[] = [
    { header: "ID", accessor: "id" },
    { header: "Nombre", accessor: "nombre" },
    { header: "Correo", accessor: "correo" },
    { header: "Teléfono", accessor: "telefono" },
  ];

  const filteredClientes = clientes.filter((c) =>
    c.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <Toaster position="top-right" />
      <h1 className="text-2xl font-bold">Clientes</h1>

      {/* Buscador */}
      <input
        type="text"
        placeholder="Buscar cliente..."
        className="border p-2 rounded w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Formulario */}
      <ClienteForm
        onSuccess={() => {
          cargarClientes();
          toast.success("Cliente creado correctamente");
        }}
      />

      {/* Tabla */}
      <Table
        columns={columns}
        data={filteredClientes}
        onDelete={(cliente) => setClienteToDelete(cliente)}
      />

      {/* Modal de confirmación */}
      {clienteToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow space-y-4 w-96">
            <h2 className="text-lg font-semibold">Confirmar eliminación</h2>
            <p>
              ¿Seguro que deseas eliminar al cliente{" "}
              <span className="font-bold">{clienteToDelete.nombre}</span>?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setClienteToDelete(null)}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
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