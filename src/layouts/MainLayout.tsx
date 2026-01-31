import { Outlet, Link } from "react-router-dom";
import { FaShoppingCart, FaHome, FaSun, FaMoon } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Badge } from "../components/ui/Badge";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/Button";

export const MainLayout = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const cartItemsCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );

  useEffect(() => {
    if (darkMode) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div
      className={`min-h-screen flex flex-col  ${darkMode ? "dark bg-gray-900 text-white" : "bg-gray-50"}`}
    >
      <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <FaHome className="text-blue-600" />
            <span>Shop</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setDarkMode(!darkMode)}
              variant="outline"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 border-0"
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </Button>
            <Link to="/cart" className="relative p-2">
              <FaShoppingCart className="text-xl" />
              <Badge count={cartItemsCount} />
            </Link>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 flex-grow">
        <Outlet />
      </main>
      <footer className="mt-8 py-4 border-t dark:border-gray-700 text-center text-gray-500 dark:text-gray-400">
        <p>© {new Date().getFullYear()} Shop. Built with React.</p>
      </footer>
    </div>
  );
};
