import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { HiOutlineUser, HiShoppingCart, HiMenu, HiX, HiSearch } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { logoutRedux } from "../redux/userSlice";
import { toast } from "react-hot-toast";
import Logo from "./Logo";

const categories = [
  { name: "All", path: "/menu/all", icon: "🛍️" },
  { name: "Fruits", path: "/menu/fruit", icon: "🍎" },
  { name: "Vegetables", path: "/menu/vegetable", icon: "🥬" },
  { name: "Cereal", path: "/menu/cereal", icon: "🌾" },
  { name: "Pulses", path: "/menu/pulses", icon: "🫘" },
  { name: "Beverages", path: "/menu/beverages", icon: "🧃" },
  { name: "Rice", path: "/menu/rice", icon: "🍚" },
  { name: "Diet Food", path: "/menu/dietfood", icon: "🥗" },
];

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/menu/all", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);
  const [shopDropdown, setShopDropdown] = useState(false);
  const user = useSelector((s) => s.user);
  const cartCount = useSelector((s) => s.product.cartItem.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const userRef = useRef();
  const shopRef = useRef();

  useEffect(() => {
    const handler = (e) => { if (userRef.current && !userRef.current.contains(e.target)) setMenuOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (shopRef.current && !shopRef.current.contains(e.target)) setShopDropdown(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logout = () => {
    dispatch(logoutRedux());
    toast.success("Signed out");
    setMenuOpen(false);
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu/${searchQuery.trim().toLowerCase()}`);
      setSearchQuery("");
    }
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-white/95 backdrop-blur-md border-b border-stone-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-6">
              <button
                className="md:hidden p-2 -ml-2 hover:bg-stone-100 rounded-xl transition-colors"
                onClick={() => setMobileOpen(true)}
                aria-label="Menu"
              >
                <HiMenu className="text-xl text-stone-500" />
              </button>
              <Logo />

              <nav className="hidden md:flex items-center gap-0.5 ml-2">
                {navLinks.map((l) =>
                  l.label === "Shop" ? (
                    <div key={l.to} className="relative" ref={shopRef}>
                      <button
                        onClick={() => setShopDropdown(!shopDropdown)}
                        className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-xl transition-all ${
                          isActive(l.to)
                            ? "text-fresh-600 bg-fresh-50"
                            : "text-stone-400 hover:text-stone-700 hover:bg-stone-50"
                        }`}
                      >
                        Shop
                        <svg className={`w-3.5 h-3.5 mt-0.5 transition-transform duration-200 ${shopDropdown ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {shopDropdown && (
                        <div className="absolute left-0 top-full mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-stone-100 py-2 animate-fade-in">
                          {categories.map((cat) => (
                            <Link
                              key={cat.path}
                              to={cat.path}
                              onClick={() => setShopDropdown(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-stone-500 hover:text-stone-800 hover:bg-stone-50 transition-colors"
                            >
                              <span className="text-base w-5 text-center">{cat.icon}</span>
                              {cat.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={l.to}
                      to={l.to}
                      className={`px-3.5 py-2 text-sm font-medium rounded-xl transition-all ${
                        isActive(l.to)
                          ? "text-fresh-600 bg-fresh-50"
                          : "text-stone-400 hover:text-stone-700 hover:bg-stone-50"
                      }`}
                    >
                      {l.label}
                    </Link>
                  )
                )}
              </nav>
            </div>

            <div className="flex items-center gap-1.5">
              <form onSubmit={handleSearch} className="hidden md:block relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocus(true)}
                  onBlur={() => setSearchFocus(false)}
                  placeholder="Search products..."
                  className={`pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-fresh-500 focus:bg-white focus:border-transparent transition-all placeholder-stone-400 ${
                    searchFocus ? "w-60" : "w-40 lg:w-48"
                  }`}
                />
                <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-400 pointer-events-none" />
              </form>

              <Link
                to="/cart"
                className="relative p-2.5 hover:bg-stone-100 rounded-xl transition-colors"
              >
                <HiShoppingCart className="text-xl text-stone-500" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white text-[11px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none px-1 shadow-sm">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              <div className="relative" ref={userRef}>
                <button
                  className="p-1.5 hover:bg-stone-100 rounded-xl transition-colors"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Account"
                >
                  {user.image ? (
                    <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-stone-100 hover:ring-fresh-300 transition-all">
                      <img src={user.image} alt="" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center hover:bg-stone-200 transition-colors">
                      <HiOutlineUser className="text-lg text-stone-400" />
                    </div>
                  )}
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-2xl shadow-xl border border-stone-100 py-1.5 animate-fade-in">
                    {user.email ? (
                      <>
                        <div className="px-4 py-3 border-b border-stone-100">
                          <p className="font-medium text-sm text-stone-800 truncate">{user.firstName || "User"}</p>
                          <p className="text-xs text-stone-400 truncate">{user.email}</p>
                        </div>
                        {user.email === import.meta.env.VITE_ADMIN_EMAIL && (
                          <Link to="/newproduct" onClick={() => setMenuOpen(false)}
                            className="block px-4 py-2.5 text-sm text-stone-500 hover:text-fresh-600 hover:bg-fresh-50 transition-colors">
                            Add Product
                          </Link>
                        )}
                        <button onClick={logout}
                          className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                          Sign Out
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="px-4 py-3 border-b border-stone-100">
                          <p className="text-sm text-stone-400">Guest</p>
                        </div>
                        <Link to="/login" onClick={() => setMenuOpen(false)}
                          className="block px-4 py-2.5 text-sm text-stone-500 hover:text-fresh-600 hover:bg-fresh-50 transition-colors">
                          Sign In
                        </Link>
                        <Link to="/signup" onClick={() => setMenuOpen(false)}
                          className="block px-4 py-2.5 text-sm text-stone-500 hover:text-fresh-600 hover:bg-fresh-50 transition-colors">
                          Create Account
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-stone-100">
              <Logo />
              <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-stone-100 rounded-xl transition-colors">
                <HiX className="text-lg text-stone-400" />
              </button>
            </div>

            <div className="px-4 py-4 border-b border-stone-100">
              {user.email ? (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-stone-100 flex-shrink-0 ring-2 ring-stone-100">
                    {user.image ? (
                      <img src={user.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <HiOutlineUser className="text-lg text-stone-400" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-stone-800 truncate">{user.firstName || "User"}</p>
                    <p className="text-xs text-stone-400 truncate">{user.email}</p>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Link to="/login" onClick={() => setMobileOpen(false)}
                    className="flex-1 py-2.5 text-sm font-medium text-center text-white bg-fresh-500 hover:bg-fresh-600 rounded-xl transition-colors">
                    Sign In
                  </Link>
                  <Link to="/signup" onClick={() => setMobileOpen(false)}
                    className="flex-1 py-2.5 text-sm font-medium text-center text-stone-600 border border-stone-200 hover:border-stone-300 rounded-xl transition-colors">
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            <div className="px-4 py-3 border-b border-stone-100">
              <form onSubmit={(e) => { handleSearch(e); setMobileOpen(false); }} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-fresh-500 focus:bg-white focus:border-transparent placeholder-stone-400"
                />
                <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-400 pointer-events-none" />
              </form>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
              <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest px-3 pb-2">Navigation</p>
              {navLinks.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                    isActive(l.to)
                      ? "text-fresh-600 bg-fresh-50"
                      : "text-stone-500 hover:text-stone-700 hover:bg-stone-50"
                  }`}>
                  {l.label}
                </Link>
              ))}
              <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest px-3 pt-4 pb-2">Categories</p>
              {categories.map((cat) => (
                <Link key={cat.path} to={cat.path} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-stone-500 hover:text-stone-700 hover:bg-stone-50 rounded-xl transition-colors">
                  <span className="text-base w-5 text-center">{cat.icon}</span>
                  {cat.name}
                </Link>
              ))}
              {user.email === import.meta.env.VITE_ADMIN_EMAIL && (
                <>
                  <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest px-3 pt-4 pb-2">Admin</p>
                  <Link to="/newproduct" onClick={() => setMobileOpen(false)}
                    className="block px-4 py-2.5 text-sm font-medium text-stone-500 hover:text-fresh-600 hover:bg-fresh-50 rounded-xl transition-colors">
                    Add Product
                  </Link>
                </>
              )}
            </nav>

            <div className="p-4 border-t border-stone-100">
              {user.email ? (
                <button onClick={() => { logout(); setMobileOpen(false); }}
                  className="w-full py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  Sign Out
                </button>
              ) : (
                <p className="text-xs text-center text-stone-400">Sign in for a better experience</p>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
