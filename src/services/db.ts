import { openDB } from "idb";

// Inicializa la base de datos
export const dbPromise = openDB("presupuestos-db", 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("presupuestos")) {
      db.createObjectStore("presupuestos", { keyPath: "id", autoIncrement: true });
    }
    if (!db.objectStoreNames.contains("clientes")) {
      db.createObjectStore("clientes", { keyPath: "id", autoIncrement: true });
    }
  },
});

// Presupuestos
export async function getPresupuestos() {
  return (await dbPromise).getAll("presupuestos");
}
export async function addPresupuesto(presupuesto: any) {
  return (await dbPromise).add("presupuestos", presupuesto);
}
export async function updatePresupuesto(presupuesto: any) {
  return (await dbPromise).put("presupuestos", presupuesto);
}
export async function deletePresupuesto(id: number) {
  return (await dbPromise).delete("presupuestos", id);
}

// Clientes
export async function getClientes() {
  return (await dbPromise).getAll("clientes");
}
export async function addCliente(cliente: any) {
  return (await dbPromise).add("clientes", cliente);
}
export async function updateCliente(cliente: any) {
  return (await dbPromise).put("clientes", cliente);
}
export async function deleteCliente(id: number) {
  return (await dbPromise).delete("clientes", id);
}