import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiShowAlt, BiHide } from "react-icons/bi";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { loginRedux } from "../redux/userSlice";

const Login = () => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const update = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error("Fill all fields"); return; }
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_DOMAIN}/login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.alert) {
        dispatch(loginRedux(data));
        toast.success(`Welcome${data.data.firstName ? " " + data.data.firstName : ""}!`);
        navigate("/");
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
            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-stone-900">Welcome back</h1>
            <p className="text-sm text-stone-400 mt-1">Sign in to your account</p>
          </div>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1.5">Email</label>
              <input type="email" name="email" value={form.email} onChange={update} className="input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1.5">Password</label>
              <div className="relative">
                <input type={show ? "text" : "password"} name="password" value={form.password} onChange={update} className="input pr-10" placeholder="Enter password" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-300 hover:text-stone-500">
                  {show ? <BiHide className="text-lg" /> : <BiShowAlt className="text-lg" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full btn-primary flex items-center justify-center gap-2">
              {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Sign In"}
            </button>
          </form>
          <p className="text-center text-sm text-stone-400 mt-6">
            New here?{" "}
            <Link to="/signup" className="text-brand-500 hover:text-brand-600 font-medium">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
