import { useState } from "react";
import { addCliente } from "../services/db";

interface Props {
  onSuccess: () => void;
}

export default function ClienteForm({ onSuccess }: Props) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await addCliente({ nombre, correo, telefono });

    // limpiar inputs
    setNombre("");
    setCorreo("");
    setTelefono("");

    // notificar al padre
    onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-4 rounded shadow"
    >
      <h2 className="text-lg font-semibold">Nuevo Cliente</h2>
      <input
        className="w-full border p-2 rounded"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Correo"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
      />
      <input
        className="w-full border p-2 rounded"
        placeholder="Teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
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