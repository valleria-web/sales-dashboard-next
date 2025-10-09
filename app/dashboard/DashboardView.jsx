"use client";

import { useState, useEffect } from "react";
import ChartView from "@/components/ChartView";
import SalesTable from "@/components/SalesTable";
import ReportsPanel from "@/components/ReportsPanel";

export default function DashboardView({ salesData: initialData }) {
  const [salesData, setSalesData] = useState({
    totalSales: 0,
    topProducts: [],
    topClients: [],
    sales: [],
    ...initialData,
  });

  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Función para actualizar datos desde la API con filtros de fechas
  async function fetchSales() {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (startDate) query.append("startDate", startDate);
      if (endDate) query.append("endDate", endDate);

      const res = await fetch(`/api/sales?${query.toString()}`, { cache: "no-store" });
      const data = await res.json();
      setSalesData(data);
    } catch (err) {
      console.error("Error fetching sales:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Refresca datos si cambian las fechas
    if (startDate && endDate) {
      fetchSales();
    }
  }, [startDate, endDate]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Sales Dashboard</h1>

      {/* Filtros de fechas */}
      <div className="flex gap-4 items-center">
        <label>
          Start Date:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="ml-2 p-1 border rounded"
          />
        </label>
        <label>
          End Date:
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="ml-2 p-1 border rounded"
          />
        </label>
        <button
          onClick={fetchSales}
          className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Filtrar
        </button>
      </div>

      {loading ? (
        <p>Cargando datos...</p>
      ) : (
        <>
          {/* Panel de reportes */}
          <ReportsPanel
            totalSales={salesData.totalSales}
            topProducts={salesData.topProducts}
            topClients={salesData.topClients}
          />

          {/* Gráficos */}
          <ChartView
            sales={salesData.sales}
            topProducts={salesData.topProducts}
            topClients={salesData.topClients}
          />

          {/* Tabla de ventas */}
          <SalesTable sales={salesData.sales} />
        </>
      )}
    </div>
  );
}
