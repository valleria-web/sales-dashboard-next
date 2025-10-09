import DashboardView from "./DashboardView";

export const revalidate = 0; // evita cache, siempre obtiene datos frescos

export default async function DashboardPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/sales`, {
    cache: "no-store",
  });
  const data = await res.json();

  return <DashboardView salesData={data} />;
}
