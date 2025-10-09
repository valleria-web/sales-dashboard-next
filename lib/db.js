// lib/db.js
// Simula una base de datos en memoria para desarrollo (sin MongoDB)

const mockData = {
  clients: [
    { id: "1", name: "Alice", email: "alice@example.com" },
    { id: "2", name: "Bob", email: "bob@example.com" },
    { id: "3", name: "Charlie", email: "charlie@example.com" },
  ],

  products: [
    { id: "1", name: "Laptop", type: "laptop", price: 1200 },
    { id: "2", name: "Smartphone", type: "smartphone", price: 800 },
    { id: "3", name: "Tablet", type: "tablet", price: 600 },
    { id: "4", name: "Mouse", type: "accessory", price: 25 },
  ],

  sales: [
    {
      id: "1",
      clientId: "1",
      productId: "1",
      quantity: 1,
      total: 1200,
      date: "2025-10-09",
    },
    {
      id: "2",
      clientId: "2",
      productId: "4",
      quantity: 2,
      total: 50,
      date: "2025-10-09",
    },
    {
      id: "3",
      clientId: "3",
      productId: "2",
      quantity: 1,
      total: 800,
      date: "2025-10-09",
    },

    {
      id: "4",
      clientId: "1",
      productId: "2",
      quantity: 2,
      total: 1600,
      date: "2025-10-08",
    },
    {
      id: "5",
      clientId: "2",
      productId: "3",
      quantity: 1,
      total: 600,
      date: "2025-10-08",
    },
    {
      id: "6",
      clientId: "3",
      productId: "4",
      quantity: 3,
      total: 75,
      date: "2025-10-08",
    },
  ],
};

/**
 * Simula la conexión a una base de datos.
 * En un futuro, aquí puedes implementar la conexión real a MongoDB.
 */
export async function dbConnect() {
  console.log("🧠 Mock DB connected (in-memory mode)");
  return true;
}

/**
 * Devuelve el conjunto de datos simulado.
 */
export function getMockData() {
  return mockData;
}
