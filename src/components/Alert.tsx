interface AlertProps {
  type: "success" | "error";
  message: string;
}

export default function Alert({ type, message }: AlertProps) {
  const base = "px-4 py-2 rounded shadow mb-4";
  const styles =
    type === "success"
      ? "bg-green-100 text-green-700 border border-green-300"
      : "bg-red-100 text-red-700 border border-red-300";

  return <div className={`${base} ${styles}`}>{message}</div>;
}