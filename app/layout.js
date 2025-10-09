import "./globals.css";

export const metadata = {
  title: "Sales Dashboard",
  description: "Dashboard de ventas usando Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head />
      <body className="bg-gray-50 text-gray-800">
        {/* Header global */}
        <header className="bg-blue-600 text-white p-4 shadow">
          <h1 className="text-xl font-bold">Sales Dashboard</h1>
        </header>

        {/* Contenido principal */}
        <main className="p-6">{children}</main>

        {/* Footer global */}
        <footer className="bg-gray-100 text-gray-600 p-4 text-center mt-10">
          2025 VdSR. Built with ❤️ and Next.js.
        </footer>
      </body>
    </html>
  );
}
