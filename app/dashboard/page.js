import DashboardView from "./DashboardView";

export const revalidate = 0; // evita cache, siempre obtiene datos frescos

export default async function DashboardPage() {
  // Asegúrate de definir NEXT_PUBLIC_BASE_URL en Vercel
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_BASE_URL is not defined. Please set it in your environment variables.");
  }

  const res = await fetch(`${baseUrl}/api/sales`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch sales data");
  }

  const data = await res.json();

  return <DashboardView salesData={data} />;
}
