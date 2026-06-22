import { Link } from "react-router-dom";
import { HiCheckCircle } from "react-icons/hi";

const Success = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
    <div className="text-center max-w-sm">
      <div className="w-16 h-16 bg-fresh-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <HiCheckCircle className="text-3xl text-fresh-500" />
      </div>
      <h1 className="text-2xl font-bold text-stone-900 mb-2">Payment Successful!</h1>
      <p className="text-stone-400 text-sm mb-7">Thank you for your order. You'll receive a confirmation shortly.</p>
      <Link to="/" className="btn-primary inline-flex items-center gap-2">Continue Shopping</Link>
    </div>
  </div>
);

export default Success;
