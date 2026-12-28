import Link from "next/link";

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 md:p-12">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <Link href="/" className="text-[#FF6B00] font-semibold text-sm hover:underline">? Back to Store</Link>
        <h1 className="text-3xl font-bold text-[#0B1F3A] mt-4 mb-6">Terms &amp; Conditions</h1>
        <p className="mb-4">All digital products, E-Books, and study materials sold on Sunfast Digital are for personal educational use only.</p>
        <p className="mb-4">Reselling, copying, sharing, or redistributing any PDF or digital file purchased from our store is strictly prohibited.</p>
        <p className="text-sm text-slate-500 mt-6">Contact: ktpdpawan51@gmail.com</p>
      </div>
    </div>
  );
}
