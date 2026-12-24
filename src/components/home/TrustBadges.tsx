// src/components/home/TrustBadges.tsx

const badges = [
  {
    title: "BIS 916 Hallmarked",
    desc: "Every gold piece independently assayed with a unique HUID.",
    icon: "M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-4Z",
  },
  {
    title: "100% Certified Diamonds",
    desc: "IGI-certified, conflict-free diamonds with full transparency.",
    icon: "M6 3h12l4 6-10 12L2 9l4-6Z",
  },
  {
    title: "Lifetime Exchange",
    desc: "Lifetime exchange on gold at prevailing rates, no questions asked.",
    icon: "M4 12a8 8 0 0 1 14-5m2-3v6h-6M20 12a8 8 0 0 1-14 5m-2 3v-6h6",
  },
  {
    title: "Insured Free Shipping",
    desc: "Fully insured, tamper-proof delivery across India.",
    icon: "M3 7h18v10H3zM3 7l9 6 9-6",
  },
];

export default function TrustBadges() {
  return (
    <section className="container-luxury py-16">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((b) => (
          <div key={b.title} className="flex flex-col items-start">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#B89758]/10">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B89758" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={b.icon} />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-[#141414]">{b.title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#141414]/55">{b.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}