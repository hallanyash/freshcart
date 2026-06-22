import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiShowAlt, BiHide } from "react-icons/bi";
import toast from "react-hot-toast";
import ImagetoBase64 from "../utility/ImagetoBase64";

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState({ pwd: false, confirm: false });
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", password: "", confirmPassword: "", image: "",
  });

  const update = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const upload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const img = await ImagetoBase64(file);
      setForm((p) => ({ ...p, image: img }));
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const { firstName, email, password, confirmPassword } = form;
    if (!firstName || !email || !password || !confirmPassword) { toast.error("Fill all required fields"); return; }
    if (password !== confirmPassword) { toast.error("Passwords don't match"); return; }
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_DOMAIN}/signup`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.alert) {
        toast.success("Account created!");
        navigate("/login");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-sm">
        <div className="card p-8">
          <div className="text-center mb-6">
            <div className="relative w-16 h-16 mx-auto mb-4">
              <div className="w-full h-full rounded-2xl overflow-hidden bg-stone-100">
                {form.image ? (
                  <img src={form.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl text-stone-300">📷</div>
                )}
              </div>
              <label htmlFor="avatar" className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-500 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-brand-600 transition-colors shadow-sm text-sm leading-none">
                +
                <input type="file" id="avatar" accept="image/*" className="hidden" onChange={upload} />
              </label>
            </div>
            <h1 className="text-xl font-bold text-stone-900">Create account</h1>
            <p className="text-sm text-stone-400 mt-1">Join FreshCart today</p>
          </div>
          <form onSubmit={submit} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">First Name</label>
                <input type="text" name="firstName" value={form.firstName} onChange={update} className="input" placeholder="First" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1">Last Name</label>
                <input type="text" name="lastName" value={form.lastName} onChange={update} className="input" placeholder="Last" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Email</label>
              <input type="email" name="email" value={form.email} onChange={update} className="input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Password</label>
              <div className="relative">
                <input type={show.pwd ? "text" : "password"} name="password" value={form.password} onChange={update} className="input pr-10" placeholder="Min. 6 characters" />
                <button type="button" onClick={() => setShow((p) => ({ ...p, pwd: !p.pwd }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-stone-500">
                  {show.pwd ? <BiHide className="text-lg" /> : <BiShowAlt className="text-lg" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Confirm Password</label>
              <div className="relative">
                <input type={show.confirm ? "text" : "password"} name="confirmPassword" value={form.confirmPassword} onChange={update} className="input pr-10" placeholder="Re-enter password" />
                <button type="button" onClick={() => setShow((p) => ({ ...p, confirm: !p.confirm }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-stone-500">
                  {show.confirm ? <BiHide className="text-lg" /> : <BiShowAlt className="text-lg" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full btn-primary flex items-center justify-center gap-2 mt-1">
              {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Create Account"}
            </button>
          </form>
          <p className="text-center text-sm text-stone-400 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-500 hover:text-brand-600 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
