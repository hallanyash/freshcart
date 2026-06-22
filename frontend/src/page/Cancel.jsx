import { Link } from "react-router-dom";
import { HiXCircle } from "react-icons/hi";

const Cancel = () => (
  <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
    <div className="text-center max-w-sm">
      <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <HiXCircle className="text-3xl text-red-400" />
      </div>
      <h1 className="text-2xl font-bold text-stone-900 mb-2">Payment Canceled</h1>
      <p className="text-stone-400 text-sm mb-7">No charges were made. Feel free to try again.</p>
      <div className="flex gap-3 justify-center">
        <Link to="/cart" className="btn-primary">Try Again</Link>
        <Link to="/" className="btn-secondary">Browse</Link>
      </div>
    </div>
  </div>
);

export default Cancel;
