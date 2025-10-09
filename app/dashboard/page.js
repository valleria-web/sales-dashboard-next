import DashboardView from "./DashboardView";

export const revalidate = 0;

export default async function DashboardPage() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  // fallback seguro en producción (solo si realmente quieres)
  const fetchUrl = baseUrl ? `${baseUrl}/api/sales` : `/api/sales`;

  let data = [];
  try {
    const res = await fetch(fetchUrl, { cache: "no-store" });
    if (res.ok) {
      data = await res.json();
    } else {
      console.error("Failed to fetch sales data", res.status);
    }
  } catch (err) {
    console.error("Error fetching sales data", err);
  }

  return <DashboardView salesData={data} />;
}
