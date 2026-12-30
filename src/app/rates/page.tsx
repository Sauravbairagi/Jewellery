// src/app/rates/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Badge from "@/components/ui/Badge";
import { ratesApi } from "@/lib/api/services";
import { apiMetalToUi } from "@/lib/api/adapters";
import type { ApiMetal, ApiRate, ApiRateHistory } from "@/lib/api/types";
import { formatINR } from "@/lib/formatters";

/* Hardcoded fallback disabled — loaded strictly from backend GET /rates
const FALLBACK_RATES: ApiRate[] = [
  { metal: "gold", purity: "22K", ratePerGram: 6840, source: "indicative", note: "BIS 916 Gold" },
  { metal: "gold", purity: "18K", ratePerGram: 5620, source: "indicative", note: "Hallmarked 750 Gold" },
  { metal: "rose_gold", purity: "18K", ratePerGram: 5620, source: "indicative", note: "18K Rose Gold Alloy" },
  { metal: "platinum", purity: "950", ratePerGram: 3450, source: "indicative", note: "95% Pure Platinum" },
  { metal: "silver", purity: "925", ratePerGram: 92, source: "indicative", note: "Sterling Silver 925" },
];
*/

export default function MetalRatesPage() {
  const [rates, setRates] = useState<ApiRate[]>([]);
  const [loadingRates, setLoadingRates] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [selected, setSelected] = useState<{ metal: ApiMetal; purity: string } | null>(null);
  const [history, setHistory] = useState<ApiRateHistory | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    let active = true;
    ratesApi
      .list()
      .then((res) => {
        if (!active) return;
        const list = Array.isArray(res.rates) ? res.rates : [];
        setRates(list);
        if (list.length > 0) {
          setIsLive(true);
          setSelected({ metal: list[0].metal, purity: list[0].purity });
        }
      })
      .catch(() => {
        if (active) setRates([]);
      })
      .finally(() => {
        if (active) setLoadingRates(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) setLoadingHistory(true);
    });
    ratesApi
      .getHistory(selected.metal, selected.purity)
      .then((res) => {
        if (active) setHistory(res);
      })
      .catch(() => {
        if (active) setHistory(null);
      })
      .finally(() => {
        if (active) setLoadingHistory(false);
      });
    return () => {
      active = false;
    };
  }, [selected]);

  const activeRate = selected
    ? rates.find((r) => r.metal === selected.metal && r.purity === selected.purity) ??
      rates[0]
    : rates[0];

  return (
    <div className="container-luxury py-12">
      <nav className="mb-6 text-xs text-[#141414]/45">
        <Link href="/" className="hover:text-[#B89758]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141414]/70">Live Metal Rates</span>
      </nav>

      <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89758]">
            Transparent Pricing
          </p>
          <h1 className="heading-serif mt-2 text-4xl font-medium sm:text-5xl">
            Today&apos;s Metal Rates
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#141414]/60">
            Every Aurelia piece is priced using live per-gram rates plus transparent making charges
            and 3% GST. Select any metal below to inspect its rate history.
          </p>
        </div>
        <Badge tone={isLive ? "gold" : "light"}>
          {isLive ? "Live Feed" : "Indicative Rates"}
        </Badge>
      </header>

      {/* Rate Cards */}
      {loadingRates ? (
        <p className="py-10 text-center text-sm text-[#141414]/50">Loading live metal rates…</p>
      ) : rates.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#141414]/20 py-14 text-center">
          <p className="heading-serif text-2xl text-[#141414]/65">No metal rates configured</p>
          <p className="mt-1 text-xs text-[#141414]/50">
            Add live rates from the Admin Panel to display them here.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {rates.map((r) => {
              const isActive =
                selected?.metal === r.metal && selected?.purity === r.purity;
              const label = `${r.purity} ${apiMetalToUi(r.metal)}`;
              return (
                <button
                  key={`${r.metal}-${r.purity}`}
                  type="button"
                  onClick={() => setSelected({ metal: r.metal, purity: r.purity })}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? "border-[#B89758] bg-[#141414] text-[#FAF8F5] shadow-md"
                      : "border-[#141414]/10 bg-white text-[#141414] hover:border-[#B89758]/60"
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B89758]">
                    {label}
                  </p>
                  <p className="heading-serif mt-3 text-3xl font-semibold">
                    {formatINR(r.ratePerGram)}
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isActive ? "text-[#FAF8F5]/60" : "text-[#141414]/50"
                    }`}
                  >
                    per gram
                  </p>
                  {r.source && (
                    <p
                      className={`mt-3 truncate text-[11px] ${
                        isActive ? "text-[#e5cfa1]" : "text-[#141414]/55"
                      }`}
                    >
                      Source: {r.source}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* History Panel */}
          {selected && activeRate && (
            <section className="mt-10 rounded-3xl border border-[#141414]/10 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141414]/8 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89758]">
                    Rate Audit History
                  </p>
                  <h2 className="heading-serif mt-1 text-2xl font-medium sm:text-3xl">
                    {selected.purity} {apiMetalToUi(selected.metal)}
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-[#141414]/45">
                    Current Rate / g
                  </p>
                  <p className="heading-serif text-3xl font-semibold text-[#B89758]">
                    {formatINR(history?.currentRatePerGram ?? activeRate.ratePerGram)}
                  </p>
                </div>
              </div>

              {loadingHistory ? (
                <p className="py-10 text-center text-sm text-[#141414]/50">
                  Loading rate history…
                </p>
              ) : !history || history.history.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="heading-serif text-2xl text-[#141414]/65">
                    Current rate: {formatINR(activeRate.ratePerGram)} / gram
                  </p>
                  <p className="mt-2 text-xs text-[#141414]/50">
                    Historical rate updates will appear here automatically once recorded.
                  </p>
                </div>
              ) : (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#141414]/10 text-[11px] uppercase tracking-wider text-[#141414]/50">
                        <th className="py-2.5 pr-4">Date</th>
                        <th className="py-2.5 pr-4">Rate / Gram</th>
                        <th className="py-2.5">Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#141414]/6">
                      {history.history.map((entry, idx) => {
                        const timestamp = entry.changedAt || entry.effectiveDate;
                        return (
                          <tr key={entry._id || `${timestamp || idx}-${idx}`}>
                            <td className="py-3 pr-4 text-xs text-[#141414]/65">
                              {timestamp
                                ? new Date(timestamp).toLocaleString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                    ...(entry.changedAt
                                      ? { hour: "2-digit", minute: "2-digit" }
                                      : {}),
                                  })
                                : "—"}
                            </td>
                            <td className="py-3 pr-4 font-semibold text-[#141414]">
                              {formatINR(entry.ratePerGram)}
                            </td>
                            <td className="py-3 text-xs text-[#141414]/60">
                              {entry.note || "Rate update"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
