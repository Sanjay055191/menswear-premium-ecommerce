import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-ink-950 transition-colors duration-300">
      <Navbar />
      <CartDrawer />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}