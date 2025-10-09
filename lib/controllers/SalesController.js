import SalesRepository from "../dataAccess/SalesRepository.js";
import TotalSales from "../reports/TotalSales.js";
import SalesByProduct from "../reports/SalesByProduct.js";
import SalesByClient from "../reports/SalesByClient.js";
import SalesByRangeAnalitics from "../reports/SalesByRangeAnalitics.js";

const repo = new SalesRepository();

export default class SalesController {
  /**
   * Devuelve todas las ventas (con filtros opcionales de rango de fechas)
   * Adaptado para Next.js API Route
   */
  static async getAllSales(request) {
    try {
      const sales = await repo.getAllSales();

      // Tomamos parámetros de query desde la URL
      const urlParams = request.nextUrl.searchParams;
      const startDateStr = urlParams.get("startDate");
      const endDateStr = urlParams.get("endDate");

      let filteredSales = sales;

      if (startDateStr && endDateStr) {
        const [start, end] = normalizeRange(startDateStr, endDateStr);
        filteredSales = SalesByRangeAnalitics.filterSalesByRange(
          sales,
          start,
          end
        );
      }

      const totalSales = TotalSales.execute(filteredSales);
      const topProducts = SalesByProduct.execute(filteredSales);
      const topClients = SalesByClient.execute(filteredSales);

      // Transformamos cada venta a objeto plano
      const salesData = filteredSales.map((s) => s.getData());

      return { totalSales, topProducts, topClients, sales: salesData };
    } catch (error) {
      console.error("Error en SalesController:", error);
      // En Next.js, lanzamos error que la API Route capturará
      throw new Error("Error al obtener ventas");
    }
  }
}

/**
 * Normaliza rango de fechas (inicio a 00:00, fin a 23:59:59)
 */
function normalizeRange(startDateStr, endDateStr) {
  const start = new Date(startDateStr);
  start.setHours(0, 0, 0, 0);

  const end = new Date(endDateStr);
  end.setHours(23, 59, 59, 999);

  return [start, end];
}
