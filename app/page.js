import { redirect } from "next/navigation";

/**
 * Página principal que redirige automáticamente al dashboard
 */
export default function HomePage() {
  redirect("/dashboard");
}
