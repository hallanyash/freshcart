import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addCartItem } from "../redux/productSlice";
import AllProduct from "../component/AllProduct";
import { HiSearch, HiArrowRight } from "react-icons/hi";

const Home = () => {
  const [search, setSearch] = useState("");
  const products = useSelector((s) => s.product.productList);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isEmpty = products.length === 0;
  const featured = products.slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/menu/${search.trim().toLowerCase()}`);
  };

  const addToCart = (p, e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addCartItem({ _id: p._id, name: p.name, price: p.price, category: p.category, image: p.image }));
  };

  const Skeleton = () => (
    <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      <div className="aspect-square bg-stone-100 animate-pulse" />
      <div className="p-4 space-y-2">
        <div className="h-2 w-12 bg-stone-100 rounded animate-pulse" />
        <div className="h-3 w-24 bg-stone-100 rounded animate-pulse" />
        <div className="h-4 w-16 bg-stone-100 rounded animate-pulse" />
      </div>
    </div>
  );

  return (
    <div>
      <section className="bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-fresh-50 text-fresh-600 text-xs font-medium rounded-full mb-4">
              🚚 Free delivery on orders over ₹499
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-stone-900 leading-[1.1] tracking-tight mb-4">
              Fresh groceries,<br />
              <span className="text-fresh-500">delivered.</span>
            </h1>
            <p className="text-stone-500 text-base md:text-lg mb-6 max-w-md leading-relaxed">
              From farm-fresh produce to daily essentials — skip the hassle and get everything at the best prices.
            </p>
            <form onSubmit={handleSearch} className="relative max-w-md mb-6">
              <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 text-lg" />
              <input
                type="text"
                placeholder="Search 1000+ products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-fresh-500 focus:bg-white focus:border-transparent transition-all text-sm placeholder-stone-400"
              />
            </form>
            <div className="flex items-center gap-3">
              <Link to="/menu/all" className="btn-primary inline-flex items-center gap-2">
                Shop Now
                <HiArrowRight className="text-base" />
              </Link>
              <Link to="/about" className="btn-secondary inline-flex items-center gap-2">
                About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-stone-900">Featured Products</h2>
          <Link to="/menu/all" className="text-sm font-medium text-fresh-500 hover:text-fresh-600 transition-colors">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {isEmpty
            ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} />)
            : featured.map((p) => (
                <Link
                  key={p._id}
                  to={`/menu/${p._id}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="group bg-white rounded-2xl border border-stone-100 hover:border-stone-200 hover:shadow-md transition-all overflow-hidden"
                >
                  <div className="aspect-square bg-stone-50 p-6 flex items-center justify-center">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-medium text-stone-400 uppercase tracking-wider mb-1">{p.category}</p>
                    <h3 className="font-medium text-stone-800 text-sm leading-snug line-clamp-2 mb-2">{p.name}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-base font-bold text-stone-900">₹{p.price}</p>
                      <button
                        onClick={(e) => addToCart(p, e)}
                        className="px-3 py-1.5 text-xs font-semibold bg-fresh-500 hover:bg-fresh-600 text-white rounded-lg transition-all active:scale-95"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-fresh-500 to-emerald-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2">Limited Offer</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Get ₹100 off your first order</h3>
              <p className="text-white/80 text-sm mt-1.5">
                Use code <span className="font-bold text-white bg-white/20 px-2 py-0.5 rounded-md">FRESH100</span> · Min. order ₹499
              </p>
            </div>
            <Link
              to="/menu/all"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-fresh-600 font-semibold rounded-xl hover:bg-stone-50 transition-all active:scale-[0.98]"
            >
              Shop Deals
              <HiArrowRight className="text-base" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <AllProduct heading="All Products" />
      </section>
    </div>
  );
};

export default Home;
