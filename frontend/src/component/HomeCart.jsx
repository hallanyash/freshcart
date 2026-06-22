import { Link } from "react-router-dom";

const HomeCart = ({ name, image, category, price, loading, id }) => {
  if (!name) {
    return (
      <div className="card p-3">
        <div className="aspect-square bg-stone-100 rounded-xl animate-pulse" />
        <div className="mt-3 space-y-2">
          <div className="h-2 bg-stone-100 rounded w-1/3 animate-pulse" />
          <div className="h-3 bg-stone-100 rounded w-2/3 animate-pulse" />
          <div className="h-4 bg-stone-100 rounded w-1/4 animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <Link
      to={`/menu/${id}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="card-hover overflow-hidden group block"
    >
      <div className="aspect-square bg-stone-50 p-5 flex items-center justify-center">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <p className="text-[11px] font-medium text-stone-400 uppercase tracking-wider mb-1">
          {category}
        </p>
        <h3 className="font-medium text-stone-800 text-sm leading-snug line-clamp-2 mb-1.5">
          {name}
        </h3>
        <p className="text-lg font-bold text-stone-900">
          <span className="text-brand-500">₹</span>{price}
        </p>
      </div>
    </Link>
  );
};

export default HomeCart;
