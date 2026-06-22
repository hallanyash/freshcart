import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CartProduct from "../component/CartProduct";
import { toast } from "react-hot-toast";
import { loadStripe } from "@stripe/stripe-js";
import { HiArrowLeft, HiShoppingCart, HiLockClosed } from "react-icons/hi";

const Cart = () => {
  const items = useSelector((s) => s.product.cartItem);
  const user = useSelector((s) => s.user);
  const navigate = useNavigate();

  const subtotal = items.reduce((acc, curr) => acc + parseInt(curr.total || 0), 0);
  const qty = items.reduce((acc, curr) => acc + parseInt(curr.qty || 0), 0);
  const delivery = subtotal >= 499 ? 0 : 49;
  const total = subtotal + delivery;

  const handlePayment = async () => {
    if (!user.email) {
      toast.error("Please sign in to continue");
      navigate("/login");
      return;
    }
    try {
      const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
      const res = await fetch(`${import.meta.env.VITE_SERVER_DOMAIN}/create-checkout-session`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(items),
      });
      if (res.status === 500) { toast.error("Something went wrong"); return; }
      const id = await res.json();
      toast.success("Redirecting to payment...");
      stripe.redirectToCheckout({ sessionId: id });
    } catch {
      toast.error("Payment failed. Try again.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate("/")} className="p-2 hover:bg-stone-100 rounded-xl transition-colors">
          <HiArrowLeft className="text-xl text-stone-400" />
        </button>
        <h1 className="section-title">Shopping Cart</h1>
        {items.length > 0 && (
          <span className="text-sm text-stone-400">({qty} {qty === 1 ? "item" : "items"})</span>
        )}
      </div>

      {items.length > 0 ? (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {items.map((el) => (
              <CartProduct key={el._id} id={el._id} name={el.name} image={el.image} category={el.category} qty={el.qty} total={el.total} price={el.price} />
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-20">
              <h2 className="text-base font-semibold text-stone-800 mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal ({qty} items)</span>
                  <span className="text-stone-700 font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Delivery</span>
                  <span className={delivery === 0 ? "text-fresh-600 font-medium" : "text-stone-700"}>
                    {delivery === 0 ? "Free" : `₹${delivery}`}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-xs text-brand-500">Add ₹{499 - subtotal} more for free delivery</p>
                )}
                <hr className="border-stone-100" />
                <div className="flex justify-between text-base font-bold text-stone-900">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
              <button onClick={handlePayment} className="w-full mt-6 btn-primary flex items-center justify-center gap-2">
                <HiLockClosed className="text-sm" />
                Checkout
              </button>
              <Link to="/menu/all" className="block text-center text-sm text-stone-400 hover:text-brand-500 mt-3 transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <HiShoppingCart className="text-3xl text-stone-300" />
          </div>
          <h2 className="text-xl font-semibold text-stone-800 mb-2">Your cart is empty</h2>
          <p className="text-stone-400 text-sm mb-6 max-w-xs mx-auto">
            Looks like you haven't added anything yet. Start exploring our products!
          </p>
          <Link to="/menu/all" className="btn-primary inline-flex items-center gap-2">
            Start Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
