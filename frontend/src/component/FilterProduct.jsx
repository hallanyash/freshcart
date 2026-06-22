const FilterProduct = ({ category, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-brand-500 text-white shadow-sm"
        : "bg-white text-stone-500 border border-stone-200 hover:border-brand-300 hover:text-brand-600"
    }`}
  >
    {category}
  </button>
);

export default FilterProduct;
