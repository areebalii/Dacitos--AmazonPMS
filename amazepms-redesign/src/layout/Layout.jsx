import { Outlet } from "react-router-dom";
import { useLenis } from "../hooks/useLenis";
import { Navbar } from "../components/Navbar";

export function Layout() {
  // Initialize Lenis smooth scroll globally across all routes
  useLenis();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500 selection:text-white flex flex-col justify-between">
      <Navbar />

      {/* Route page content renders here */}
      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="py-10 border-t border-zinc-800/80 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} AmazePMS Redesign — Built with React & React Router
      </footer>
    </div>
  );
}