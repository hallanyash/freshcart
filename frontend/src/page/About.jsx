import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";

const stats = [
  { value: "20+", label: "Years in business" },
  { value: "1000+", label: "Products" },
  { value: "50K+", label: "Happy customers" },
  { value: "500+", label: "Brand partners" },
];

const values = [
  { icon: "✅", title: "Quality First", desc: "We source only the freshest products from trusted suppliers to ensure every item meets our high standards." },
  { icon: "💰", title: "Best Prices", desc: "Our direct relationships with farmers and manufacturers mean we pass the savings on to you." },
  { icon: "🚚", title: "Fast Delivery", desc: "With our efficient logistics network, your order reaches your doorstep in record time." },
  { icon: "❤️", title: "Customer First", desc: "Your satisfaction is our priority. We're here to help with any questions or concerns." },
];

const About = () => {
  return (
    <div>
      <section className="bg-stone-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">About Us</h1>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Your trusted neighborhood supermarket since 2005.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold text-stone-900 tracking-tight">Our Story</h2>
            <p className="text-stone-500 leading-relaxed">
              Founded by Mr. Rajkishan Shukla in 2005, FreshCart Super Mart started from a modest 200-yard space in Janakpuri, New Delhi. What began as a small neighborhood store has grown into one of the largest supermarkets in Delhi NCR.
            </p>
            <p className="text-stone-500 leading-relaxed">
              Today, we offer 1000+ products across grocery, cosmetics, confectionery, and household categories, partnering with top brands like Hindustan Unilever, P&G, ITC, and Amul.
            </p>
            <p className="text-stone-500 leading-relaxed">
              We also take pride in our own manufactured products — papad, moong vari, urad vari, and festive specialties — available at wholesale rates.
            </p>
            <Link to="/menu/all" className="btn-primary inline-flex items-center gap-2 mt-2">
              Explore Products
              <HiArrowRight />
            </Link>
          </div>
          <div className="bg-stone-50 rounded-2xl p-8 md:p-10 text-center">
            <div className="text-7xl mb-4">🏪</div>
            <p className="text-stone-500 italic leading-relaxed">
              "Quality products at the lowest prices — that's our promise to every customer."
            </p>
            <p className="font-semibold text-stone-700 mt-3">— Mr. Rajkishan Shukla, Founder</p>
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-stone-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center p-6 rounded-2xl bg-stone-50">
                <p className="text-3xl font-bold text-brand-500 mb-1">{s.value}</p>
                <p className="text-sm text-stone-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-center text-stone-900 mb-10">Why Choose FreshCart?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="card-hover p-6 text-center">
              <span className="text-3xl mb-3 block">{v.icon}</span>
              <h3 className="font-semibold text-stone-800 mb-1.5">{v.title}</h3>
              <p className="text-sm text-stone-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
