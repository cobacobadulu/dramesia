"use client"

import { useState } from "react"
import { X, Crown, Coins, History } from "lucide-react"

const VIP_PACKAGES = [
  { id: "vip3", label: "VIP 3 Hari", desc: "Akses penuh 100% episode selama 3 hari", price: 2000 },
  { id: "vip7", label: "VIP 7 Hari", desc: "Paling hemat · Akses penuh 7 hari", price: 3500 },
  { id: "vip30", label: "VIP 30 Hari", desc: "Bebas tonton 100% episode selama 1 bulan", price: 14000 },
]

const COIN_PACKAGES = [
  { id: "c50", label: "50 Koin", desc: "Minimal pembelian · Buka 50 episode", price: 1000, bonus: 0 },
  { id: "c100", label: "100 Koin + Bonus 5", desc: "Total 105 Koin · Buka 105 episode", price: 2000, bonus: 5 },
  { id: "c500", label: "500 Koin + Bonus 20", desc: "Paling hemat · Total 520 Koin", price: 10000, bonus: 20 },
]

const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n)

export default function TransactionModal({ isOpen, onClose, initialTab = "vip" }) {
  const [tab, setTab] = useState(initialTab)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl bg-surface border border-line overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-line">
          <h2 className="text-sm font-bold">Beli Koin & Akses VIP Dramesia</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-line text-muted"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-3 gap-2 mb-4">
            <button
              onClick={() => setTab("vip")}
              className={`py-2 rounded-xl text-xs font-bold border ${
                tab === "vip" ? "text-gold border-gold/40 bg-gold/10" : "text-muted border-line"
              }`}
            >
              Paket VIP
            </button>
            <button
              onClick={() => setTab("coin")}
              className={`py-2 rounded-xl text-xs font-bold border ${
                tab === "coin" ? "text-gold border-gold/40 bg-gold/10" : "text-muted border-line"
              }`}
            >
              Beli Koin
            </button>
            <button
              onClick={() => setTab("history")}
              className={`py-2 rounded-xl text-xs font-bold border ${
                tab === "history" ? "text-gold border-gold/40 bg-gold/10" : "text-muted border-line"
              }`}
            >
              Riwayat
            </button>
          </div>

          {tab === "vip" && (
            <div className="space-y-2">
              <p className="text-xs text-muted mb-2">
                Buka 100% semua episode secara instan via QRIS.
              </p>
              {VIP_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-center justify-between p-3 rounded-2xl border border-line bg-surface-2"
                >
                  <div>
                    <p className="text-sm font-bold">{pkg.label}</p>
                    <p className="text-[10px] text-muted">{pkg.desc}</p>
                  </div>
                  <button className="px-3 py-2 rounded-xl text-xs font-bold text-white accent-gradient">
                    {formatRupiah(pkg.price)}
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "coin" && (
            <div className="space-y-2">
              <p className="text-xs text-muted mb-2">
                1 Koin = buka 1 episode terkunci permanen (Rp20/koin).
              </p>
              {COIN_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-center justify-between p-3 rounded-2xl border border-line bg-surface-2"
                >
                  <div>
                    <p className="text-sm font-bold">{pkg.label}</p>
                    <p className="text-[10px] text-muted">{pkg.desc}</p>
                  </div>
                  <button className="px-3 py-2 rounded-xl text-xs font-bold text-white accent-gradient">
                    {formatRupiah(pkg.price)}
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "history" && (
            <div className="py-10 text-center text-xs text-muted">
              Belum ada riwayat transaksi.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
