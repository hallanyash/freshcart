import { useState } from "react";
import { BsCloudUpload } from "react-icons/bs";
import ImagetoBase64 from "../utility/ImagetoBase64";
import { toast } from "react-hot-toast";

const NewProduct = () => {
  const [form, setForm] = useState({ name: "", category: "", image: "", price: "", description: "" });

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
    const { name, image, category, price } = form;
    if (!name || !image || !category || !price) { toast.error("Fill all required fields"); return; }
    try {
      const headers = { "content-type": "application/json" };
      const token = localStorage.getItem("adminToken");
      if (token) headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(`${import.meta.env.VITE_SERVER_DOMAIN}/uploadProduct`, {
        method: "POST",
        headers,
        body: JSON.stringify(form),
      });
      const data = await res.json();
      toast.success(data.message || "Product added!");
      setForm({ name: "", category: "", image: "", price: "", description: "" });
    } catch {
      toast.error("Failed to add product");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg">
        <div className="card p-8">
          <h1 className="text-xl font-bold text-stone-900 mb-6 text-center">Add Product</h1>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1.5">Product Name</label>
              <input type="text" name="name" value={form.name} onChange={update} className="input" placeholder="Enter name" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1.5">Category</label>
                <select name="category" value={form.category} onChange={update} className="input">
                  <option value="">Select</option>
                  <option value="fruit">Fruit</option>
                  <option value="vegetable">Vegetable</option>
                  <option value="cereal">Cereal</option>
                  <option value="pulses">Pulses</option>
                  <option value="dietfood">Diet Food</option>
                  <option value="beverages">Beverages</option>
                  <option value="rice">Rice</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-600 mb-1.5">Price (₹)</label>
                <input type="number" name="price" value={form.price} onChange={update} className="input" placeholder="0" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1.5">Image</label>
              <label className="flex flex-col items-center justify-center h-36 border-2 border-dashed border-stone-200 rounded-2xl cursor-pointer hover:border-brand-300 hover:bg-brand-50/30 transition-all">
                {form.image ? (
                  <img src={form.image} alt="" className="h-full object-contain" />
                ) : (
                  <div className="text-center">
                    <BsCloudUpload className="text-3xl text-stone-300 mx-auto mb-2" />
                    <p className="text-xs text-stone-400">Click to upload</p>
                  </div>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={upload} />
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1.5">Description</label>
              <textarea name="description" rows="3" value={form.description} onChange={update} className="input resize-none" placeholder="Product description..." />
            </div>
            <button type="submit" className="w-full btn-primary">Save Product</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewProduct;
