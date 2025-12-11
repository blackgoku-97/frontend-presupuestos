import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="text-xl font-bold">Gestor de Presupuestos</h1>
      <div className="space-x-4">
        <Link
          to="/clientes"
          className="hover:bg-blue-700 px-3 py-1 rounded inline-block"
        >
          Clientes
        </Link>
        <Link
          to="/presupuestos"
          className="hover:bg-blue-700 px-3 py-1 rounded inline-block"
        >
          Presupuestos
        </Link>
      </div>
    </nav>
  );
}