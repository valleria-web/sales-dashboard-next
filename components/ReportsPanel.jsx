export default function ReportsPanel({ totalSales = 0, topProducts = [], topClients = [] }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="p-4 bg-blue-100 rounded shadow">
        <h2 className="font-semibold">Total Sales</h2>
        <p>${totalSales}</p>
      </div>

      <div className="p-4 bg-green-100 rounded shadow">
        <h2 className="font-semibold">Top Products</h2>
        <ul>
          {topProducts.map((p, idx) => (
            <li key={idx}>{p.name}: {p.quantity}</li>
          ))}
        </ul>
      </div>

      <div className="p-4 bg-yellow-100 rounded shadow">
        <h2 className="font-semibold">Top Clients</h2>
        <ul>
          {topClients.map((c, idx) => (
            <li key={idx}>{c.name}: {c.total}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
