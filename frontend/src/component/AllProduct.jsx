import { useEffect, useState } from "react";
import FilterProduct from "./FilterProduct";
import CartFeature from "./CartFeature";
import { useSelector } from "react-redux";

const AllProduct = ({ heading }) => {
  const productData = useSelector((s) => s.product.productList);
  const categories = [...new Set(productData.map((el) => el.category))];
  const [active, setActive] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    setFiltered(productData);
  }, [productData]);

  const filter = (cat) => {
    setActive(cat);
    setFiltered(productData.filter((el) => el.category.toLowerCase() === cat.toLowerCase()));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        {heading && <h2 className="section-title">{heading}</h2>}
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          <button
            onClick={() => { setActive(""); setFiltered(productData); }}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              !active ? "bg-brand-500 text-white shadow-sm" : "bg-white text-stone-500 border border-stone-200 hover:border-brand-300"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <FilterProduct key={c} category={c} isActive={c.toLowerCase() === active.toLowerCase()} onClick={() => filter(c)} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.length > 0
          ? filtered.map((el) => (
              <CartFeature key={el._id} id={el._id} image={el.image} name={el.name} category={el.category} price={el.price} />
            ))
          : Array.from({ length: 10 }).map((_, i) => <CartFeature key={i} loading />)}
      </div>
    </div>
  );
};

export default AllProduct;
