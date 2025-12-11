export interface Column<T> {
  header: string;
  accessor: keyof T;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}

export default function Table<T extends { id: number }>({
  columns,
  data,
  onEdit,
  onDelete,
}: TableProps<T>) {
  return (
    <table className="table-auto w-full border-collapse border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          {columns.map((col, idx) => (
            <th key={idx} className="border px-4 py-2 text-left">
              {col.header}
            </th>
          ))}
          {(onEdit || onDelete) && <th className="border px-4 py-2">Acciones</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id} className="hover:bg-gray-50">
            {columns.map((col, idx) => (
              <td key={idx} className="border px-4 py-2">
                {String(row[col.accessor] ?? "")}
              </td>
            ))}
            {(onEdit || onDelete) && (
              <td className="border px-4 py-2 space-x-2">
                {onEdit && (
                  <button
                    onClick={() => onEdit(row)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                  >
                    Editar
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(row)}
                    className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                )}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}