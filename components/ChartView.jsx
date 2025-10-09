"use client";

import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";

// Registrar los componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ChartView({ sales = [], topProducts = [], topClients = [] }) {
  // Datos para gráfico de productos
  const productData = {
    labels: topProducts.map((p) => p.name),
    datasets: [
      {
        label: "Cantidad Vendida",
        data: topProducts.map((p) => p.quantity),
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };

  // Opciones básicas del gráfico
  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Top Products Sales" },
    },
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="font-semibold mb-2">Top Products Chart</h2>
      {topProducts.length > 0 ? (
        <Bar data={productData} options={options} />
      ) : (
        <p className="text-gray-500">No hay datos de productos para mostrar.</p>
      )}
    </div>
  );
}
