import { useState } from "react";
import toast from "react-hot-toast";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiClock } from "react-icons/hi";

const Contact = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const update = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.email || !form.message) { toast.error("Fill required fields"); return; }
    setLoading(true);
    setTimeout(() => {
      toast.success("Message sent! We'll be in touch.");
      setForm({ firstName: "", lastName: "", email: "", phone: "", message: "" });
      setLoading(false);
    }, 1000);
  };

  const info = [
    { icon: HiOutlineLocationMarker, label: "Visit Us", value: "Janakpuri, New Delhi, India" },
    { icon: HiOutlinePhone, label: "Call Us", value: "+91 98765 43210" },
    { icon: HiOutlineMail, label: "Email Us", value: "info@freshcart.com" },
    { icon: HiClock, label: "Open Hours", value: "Mon–Sat: 9 AM – 10 PM" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-stone-900 tracking-tight">Get in Touch</h1>
        <p className="text-stone-400 mt-2 max-w-md mx-auto">
          Have a question or feedback? We'd love to hear from you.
        </p>
      </div>
      <div className="grid lg:grid-cols-5 gap-8 max-w-4xl mx-auto">
        <div className="lg:col-span-3">
          <div className="card p-6 md:p-8">
            <form onSubmit={submit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">First Name *</label>
                  <input type="text" name="firstName" value={form.firstName} onChange={update} className="input" placeholder="First name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">Last Name</label>
                  <input type="text" name="lastName" value={form.lastName} onChange={update} className="input" placeholder="Last name" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={update} className="input" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1.5">Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={update} className="input" placeholder="+91 98765 43210" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1.5">Message *</label>
                <textarea name="message" rows="4" value={form.message} onChange={update} className="input resize-none" placeholder="Write your message..." />
              </div>
              <button type="submit" disabled={loading} className="btn-primary flex items-center justify-center gap-2">
                {loading ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Send Message"}
              </button>
            </form>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-3">
          {info.map((item) => (
            <div key={item.label} className="card p-4 flex gap-3.5 items-start">
              <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <item.icon className="text-base text-brand-500" />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-400 uppercase tracking-wider">{item.label}</p>
                <p className="text-sm font-medium text-stone-700 mt-0.5">{item.value}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl bg-stone-100 h-40 flex items-center justify-center">
            <span className="text-3xl">📍</span>
            <span className="text-sm text-stone-400 ml-2">Map Integration</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
