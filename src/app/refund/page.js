import Link from "next/link";

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6 md:p-12">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <Link href="/" className="text-[#FF6B00] font-semibold text-sm hover:underline">? Back to Store</Link>
        <h1 className="text-3xl font-bold text-[#0B1F3A] mt-4 mb-6">Refund &amp; Cancellation Policy</h1>
        <p className="mb-4">Since Sunfast Digital sells downloadable digital products (E-Books/PDFs), <strong>all sales are final and non-refundable</strong> once the payment is completed and the file link is delivered.</p>
        <p className="mb-4">If you face any issue downloading your file or paid twice by mistake, please email us with your payment screenshot/transaction ID at <strong>ktpdpawan51@gmail.com</strong> within 24 hours, and we will resolve it immediately.</p>
      </div>
    </div>
  );
}
