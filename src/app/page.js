import Link from "next/link";
import { products } from "./lib/products";
import { ShoppingBag, CheckCircle, ShieldCheck, Zap, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-[#0B1F3A] text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="text-[#FF6B00] w-7 h-7" />
            <span className="text-xl font-bold tracking-tight">
              Sunfast <span className="text-[#FF6B00]">Digital</span>
            </span>
          </div>
          <a
            href="#store"
            className="bg-[#FF6B00] hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Browse E-Books
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#0B1F3A] text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-orange-500/20 text-[#FF6B00] text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Instant Digital Download • 100% Secure
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
            Upgrade Your Skills &amp; Ace Your Exams with{" "}
            <span className="text-[#FF6B00]">Sunfast Digital</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg mb-8">
            High-quality E-Books, Exam Revision Guides, and Digital Resources delivered instantly to your phone.
          </p>
          <a
            href="#store"
            className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg transition"
          >
            <ShoppingBag className="w-5 h-5" />
            Explore Store
          </a>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-5xl mx-auto px-4 -mt-6">
        <div className="bg-white rounded-xl shadow-md p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-center border border-slate-100">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700">
            <Zap className="text-[#FF6B00] w-5 h-5" /> Instant PDF Delivery
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700">
            <ShieldCheck className="text-green-600 w-5 h-5" /> Secure UPI / Card Payment
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700">
            <CheckCircle className="text-[#0B1F3A] w-5 h-5" /> Lifetime Access
          </div>
        </div>
      </section>

      {/* Product Store Section */}
      <section id="store" className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-[#0B1F3A] mb-8 text-center">
          Featured Digital Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:shadow-lg transition"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-[#FF6B00] bg-orange-50 px-2.5 py-1 rounded">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-[#0B1F3A] mt-3">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1">{item.subtitle}</p>
                <p className="text-sm text-slate-700 mt-3">{item.description}</p>

                <ul className="mt-4 space-y-2">
                  {item.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-sm text-slate-400 line-through mr-2">
                    ₹{item.originalPrice}
                  </span>
                  <span className="text-2xl font-extrabold text-[#0B1F3A]">
                    ₹{item.price}
                  </span>
                </div>
                <a
                  href={item.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FF6B00] hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl transition flex items-center gap-2"
                >
                  Buy Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer with Required Policy Links */}
      <footer className="bg-[#0B1F3A] text-slate-300 py-8 px-4 mt-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} Sunfast Digital. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link href="/refund" className="hover:text-white">Refund Policy</Link>
            <a href="mailto:ktpdpawan51@gmail.com" className="hover:text-white">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}