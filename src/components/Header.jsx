import { useState } from "react";
import { Search, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/shop?search=${encodeURIComponent(search)}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="mx-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            to="/"
            className="relative text-5xl font-semibold text-slate-700"
          >
            <span className="text-green-600">vastra</span>
            cart
            <span className="text-green-600 text-5xl">.</span>

            <span className="absolute -top-1 -right-6 bg-green-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
              plus
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex items-center gap-5 lg:gap-8 text-slate-600">
            <Link className="hover:text-green-600 transition" to="/">
              Home
            </Link>

            <Link className="hover:text-green-600 transition" to="/shop">
              Shop
            </Link>

            <Link className="hover:text-green-600 transition" to="/about">
              About
            </Link>

            <Link className="hover:text-green-600 transition" to="/contact">
              Contact
            </Link>

            {/* Search */}
            <form
              onSubmit={handleSearch}
              className="hidden xl:flex items-center gap-2 bg-slate-100 rounded-full px-4 py-3 w-72"
            >
              <Search size={18} className="text-slate-500" />

              <input
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none w-full placeholder:text-slate-500"
              />
            </form>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 hover:text-green-600 transition"
            >
              <ShoppingCart size={20} />

              <span>Cart</span>

              <span className="absolute -top-1 left-3 flex items-center justify-center w-4 h-4 rounded-full bg-slate-700 text-white text-[9px]">
                0
              </span>
            </Link>

            {/* Login */}
            <button className="px-8 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition">
              Login
            </button>
          </div>

          {/* Mobile Login */}
          <div className="sm:hidden">
            <button className="px-6 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition text-sm">
              Login
            </button>
          </div>
        </div>
      </div>

      <hr className="border-slate-200" />
    </header>
  );
};

export default Header;