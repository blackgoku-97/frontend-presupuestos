import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="bg-gray-100 w-64 h-screen p-4 border-r">
      <ul className="space-y-2">
        <li><Link to="/" className="block p-2 hover:bg-gray-200 rounded">Dashboard</Link></li>
        <li><Link to="/clientes" className="block p-2 hover:bg-gray-200 rounded">Clientes</Link></li>
        <li><Link to="/presupuestos" className="block p-2 hover:bg-gray-200 rounded">Presupuestos</Link></li>
      </ul>
    </aside>
  );
}