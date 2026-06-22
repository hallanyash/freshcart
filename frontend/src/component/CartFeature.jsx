import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addCartItem } from "../redux/productSlice";

const CartFeature = ({ image, name, price, category, loading, id }) => {
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addCartItem({ _id: id, name, price, category, image }));
  };

  if (!image) {
    return (
      <div className="min-w-[190px] max-w-[190px] card p-4">
        <div className="aspect-square bg-stone-100 rounded-xl animate-pulse mb-3" />
        <div className="h-2 bg-stone-100 rounded animate-pulse mb-2 w-1/3" />
        <div className="h-3 bg-stone-100 rounded animate-pulse mb-1 w-2/3" />
        <div className="h-4 bg-stone-100 rounded animate-pulse w-1/4" />
      </div>
    );
  }

  return (
    <div className="min-w-[190px] max-w-[190px] card-hover group">
      <Link
        to={`/menu/${id}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="block"
      >
        <div className="aspect-square bg-stone-50 p-5 rounded-t-2xl flex items-center justify-center">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-3">
          <p className="text-[10px] font-medium text-stone-400 uppercase tracking-wider mb-1">
            {category}
          </p>
          <h3 className="font-medium text-stone-800 text-sm leading-snug line-clamp-2 mb-1">
            {name}
          </h3>
          <p className="font-bold text-stone-900">
            <span className="text-brand-500">₹</span>{price}
          </p>
        </div>
      </Link>
      <div className="px-3 pb-3">
        <button
          onClick={handleAdd}
          className="w-full text-sm font-medium py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white transition-colors active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default CartFeature;
