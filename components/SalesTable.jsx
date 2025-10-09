export default function SalesTable({ sales = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border rounded shadow">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Client</th>
            <th className="px-4 py-2">Product</th>
            <th className="px-4 py-2">Quantity</th>
            <th className="px-4 py-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id} className="border-t">
              <td className="px-4 py-2">{new Date(s.date).toLocaleDateString()}</td>
              <td className="px-4 py-2">{s.client?.name || "N/A"}</td>
              <td className="px-4 py-2">{s.products?.map((p) => p.name).join(", ") || "N/A"}</td>
              <td className="px-4 py-2">
                {s.products?.reduce((acc, p) => acc + (p.quantity || 1), 0) || 0}
              </td>
              <td className="px-4 py-2">${s.total || 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
