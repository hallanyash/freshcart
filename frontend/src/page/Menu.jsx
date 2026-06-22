import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import AllProduct from "../component/AllProduct";
import { addCartItem } from "../redux/productSlice";
import { HiShoppingCart, HiArrowLeft, HiMinus, HiPlus } from "react-icons/hi";

const Menu = () => {
  const { filterby } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector((s) => s.product.productList);
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p._id === filterby);

  if (filterby === "all") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-6">
          <Link to="/" className="p-2 hover:bg-stone-100 rounded-xl transition-colors">
            <HiArrowLeft className="text-xl text-stone-400" />
          </Link>
          <h1 className="section-title">All Products</h1>
        </div>
        <AllProduct />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-stone-400">
        Loading...
      </div>
    );
  }

  const total = product.price * qty;

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) dispatch(addCartItem(product));
  };

  const handleBuy = () => {
    handleAdd();
    navigate("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-stone-400 hover:text-brand-500 mb-4 transition-colors">
        <HiArrowLeft className="text-base" />
        Back
      </button>

      <div className="card overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-6 md:p-10">
          <div className="bg-stone-50 rounded-2xl p-8 md:p-12 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-sm object-contain hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-xs font-medium text-stone-400 uppercase tracking-wider mb-2">
                {product.category}
              </p>
              <h1 className="text-2xl md:text-4xl font-bold text-stone-900 capitalize">
                {product.name}
              </h1>
            </div>

            <p className="text-3xl md:text-4xl font-bold text-stone-900">
              <span className="text-brand-500">₹</span>{product.price}
            </p>

            <div className="flex items-center gap-1.5 text-sm text-stone-400">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="text-amber-400">★</span>
              ))}
              <span className="ml-1">4.8 (120+ reviews)</span>
            </div>

            <hr className="border-stone-100" />

            <p className="text-stone-500 text-sm leading-relaxed">
              {product.description || "Fresh and high-quality product sourced directly from trusted farms. Perfect for your daily needs."}
            </p>

            <hr className="border-stone-100" />

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-stone-600">Quantity:</span>
              <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 hover:bg-stone-50 transition-colors text-stone-500">
                  <HiMinus className="text-sm" />
                </button>
                <span className="px-5 py-2 font-semibold text-sm text-stone-700 border-x border-stone-200 min-w-[48px] text-center">
                  {qty}
                </span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 hover:bg-stone-50 transition-colors text-stone-500">
                  <HiPlus className="text-sm" />
                </button>
              </div>
              <span className="text-sm text-stone-400">₹{total} total</span>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button onClick={handleBuy} className="flex-1 min-w-[160px] btn-primary flex items-center justify-center gap-2">
                Buy Now
              </button>
              <button onClick={handleAdd} className="flex-1 min-w-[160px] btn-secondary flex items-center justify-center gap-2">
                <HiShoppingCart className="text-base" />
                Add to Cart
              </button>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-stone-400 pt-1">
              <span className="flex items-center gap-1">✓ Free delivery</span>
              <span className="flex items-center gap-1">✓ Easy returns</span>
              <span className="flex items-center gap-1">✓ Pay on delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <AllProduct heading="Related Products" />
      </div>
    </div>
  );
};

export default Menu;
