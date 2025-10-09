import { NextResponse } from "next/server";
import SalesRepository from "@/lib/dataAccess/SalesRepository.js";

const repo = new SalesRepository();

export async function GET(req) {
  try {
    // Obtener query params para filtro de fechas
    const { searchParams } = new URL(req.url);
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    let sales = await repo.getAllSales();

    // Filtrar por rango de fechas si existen
    if (startDate && endDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      sales = sales.filter((s) => {
        const saleDate = new Date(s.date);
        return saleDate >= start && saleDate <= end;
      });
    }

    // Calcular totalSales y topProducts / topClients
    const totalSales = sales.reduce((acc, s) => acc + (s.total || 0), 0);

    const topProductsMap = {};
    const topClientsMap = {};

    sales.forEach((s) => {
      s.products.forEach((p) => {
        if (!topProductsMap[p.name]) topProductsMap[p.name] = 0;
        topProductsMap[p.name] += p.quantity || 1;
      });

      if (!topClientsMap[s.client.name]) topClientsMap[s.client.name] = 0;
      topClientsMap[s.client.name] += s.total || 0;
    });

    const topProducts = Object.entries(topProductsMap).map(([name, quantity]) => ({ name, quantity }));
    const topClients = Object.entries(topClientsMap).map(([name, total]) => ({ name, total }));

    return NextResponse.json({
      totalSales,
      topProducts,
      topClients,
      sales: sales.map((s) => ({
        id: s.id,
        date: s.date,
        client: { name: s.client.name },
        products: s.products.map((p) => ({ name: p.name, quantity: p.quantity || 1 })),
        total: s.total,
      })),
    });
  } catch (err) {
    console.error("Error en API /sales:", err);
    return NextResponse.json({ error: "Error al obtener ventas" }, { status: 500 });
  }
}
