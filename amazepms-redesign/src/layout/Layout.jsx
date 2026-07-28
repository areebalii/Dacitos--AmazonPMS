import { Outlet } from "react-router-dom";
import { useLenis } from "../hooks/useLenis";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";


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

      <Footer />
    </div>
  );
}