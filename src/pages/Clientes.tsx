import { useEffect, useState } from "react";
import { getClientes, deleteCliente } from "../services/db";
import Table, { type Column } from "../components/Table";
import ClienteForm from "../components/ClienteForm";
import Alert from "../components/Alert";

interface Cliente {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
}

export default function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const cargarClientes = async () => {
    const data = await getClientes();
    setClientes(data);
  };

  useEffect(() => {
    cargarClientes();
  }, []);

  const handleDelete = async (cliente: Cliente) => {
    try {
      if (confirm(`¿Eliminar cliente ${cliente.nombre}?`)) {
        await deleteCliente(cliente.id);
        setAlert({
          type: "success",
          message: "Cliente eliminado correctamente",
        });
        cargarClientes();
      }
    } catch {
      setAlert({ type: "error", message: "Error al eliminar cliente" });
    }
  };

  const columns: Column<Cliente>[] = [
    { header: "ID", accessor: "id" },
    { header: "Nombre", accessor: "nombre" },
    { header: "Correo", accessor: "correo" },
    { header: "Teléfono", accessor: "telefono" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Clientes</h1>
      {alert && <Alert type={alert.type} message={alert.message} />}
      <ClienteForm
        onSuccess={() => {
          cargarClientes();
          setAlert({
            type: "success",
            message: "Cliente creado correctamente",
          });
        }}
      />
      <Table columns={columns} data={clientes} onDelete={handleDelete} />
    </div>
  );
}