import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="bg-gray-100 dark:bg-gray-900 w-64 h-screen p-4 border-r border-gray-200 dark:border-gray-700">
      <h2 className="text-lg font-bold mb-6 text-gray-700 dark:text-gray-200">
        Navegación
      </h2>
      <ul className="space-y-2">
        <li>
          <Link
            to="/"
            className="block p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100"
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/clientes"
            className="block p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100"
          >
            Clientes
          </Link>
        </li>
        <li>
          <Link
            to="/presupuestos"
            className="block p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-100"
          >
            Presupuestos
          </Link>
        </li>
      </ul>
    </aside>
  );
}