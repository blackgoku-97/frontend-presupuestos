import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="px-6 py-3 flex justify-between items-center bg-blue-600 text-white dark:bg-gray-800 dark:text-gray-100 shadow">
      <h1 className="text-xl font-bold">Gestor de Presupuestos</h1>
      <div className="space-x-4">
        <Link to="/clientes" className="px-3 py-1 rounded inline-block hover:bg-blue-700 dark:hover:bg-gray-700">
          Clientes
        </Link>
        <Link to="/presupuestos" className="px-3 py-1 rounded inline-block hover:bg-blue-700 dark:hover:bg-gray-700">
          Presupuestos
        </Link>
      </div>
    </nav>
  );
}