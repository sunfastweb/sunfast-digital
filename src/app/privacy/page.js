import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 md:p-12">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <Link href="/" className="text-[#FF6B00] font-semibold text-sm hover:underline">? Back to Store</Link>
        <h1 className="text-3xl font-bold text-[#0B1F3A] mt-4 mb-6">Privacy Policy</h1>
        <p className="mb-4">At Sunfast Digital, we respect your privacy. We collect only basic details such as your name, email address, and phone number during checkout to deliver your purchased digital products (E-Books/PDFs).</p>
        <p className="mb-4">We do not store your credit/debit card or UPI details. All payments are processed securely through trusted third-party payment gateways.</p>
        <p className="text-sm text-slate-500 mt-6">For any privacy-related queries, contact us at: ktpdpawan51@gmail.com</p>
      </div>
    </div>
  );
}
