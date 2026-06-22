import { AiOutlineMinus, AiOutlinePlus, AiTwotoneDelete } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { deleteCardItem, increaseQty, decreaseQty } from "../redux/productSlice";

const CartProduct = ({ id, name, image, category, price, qty, total }) => {
  const dispatch = useDispatch();

  return (
    <div className="card-hover p-4 flex gap-4">
      <div className="w-24 h-24 md:w-28 md:h-28 bg-stone-50 rounded-xl overflow-hidden flex-shrink-0">
        <img src={image} alt={name} className="w-full h-full object-contain" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="font-semibold text-stone-800 text-sm md:text-base capitalize truncate">{name}</h3>
            <p className="text-xs text-stone-400 mt-0.5">{category}</p>
          </div>
          <button
            onClick={() => dispatch(deleteCardItem(id))}
            className="p-1.5 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <AiTwotoneDelete className="text-base" />
          </button>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1">
            <button
              onClick={() => dispatch(decreaseQty(id))}
              className="w-8 h-8 flex items-center justify-center bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors text-stone-600"
            >
              <AiOutlineMinus className="text-sm" />
            </button>
            <span className="w-8 text-center font-semibold text-sm text-stone-700">{qty}</span>
            <button
              onClick={() => dispatch(increaseQty(id))}
              className="w-8 h-8 flex items-center justify-center bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors text-stone-600"
            >
              <AiOutlinePlus className="text-sm" />
            </button>
          </div>
          <div className="text-right">
            <p className="text-xs text-stone-400">₹{price} ea</p>
            <p className="font-bold text-stone-900">₹{total}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartProduct;
