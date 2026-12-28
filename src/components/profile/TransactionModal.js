"use client"

import { useState } from "react"
import { X, Crown, Coins, History, Loader2 } from "lucide-react"

const VIP_PACKAGES = [
  { id: "vip3", label: "VIP 3 Hari", desc: "Akses penuh 100% episode selama 3 hari", price: 2000 },
  { id: "vip7", label: "VIP 7 Hari", desc: "Paling hemat · Akses penuh 7 hari", price: 3500 },
  { id: "vip30", label: "VIP 30 Hari", desc: "Bebas tonton 100% episode selama 1 bulan", price: 14000 },
]

const COIN_PACKAGES = [
  { id: "c50", label: "50 Koin", desc: "Minimal pembelian · Buka 50 episode", price: 1000, coins: 50 },
  { id: "c100", label: "100 Koin + Bonus 5", desc: "Total 105 Koin · Buka 105 episode", price: 2000, coins: 105 },
  { id: "c500", label: "500 Koin + Bonus 20", desc: "Paling hemat · Total 520 Koin", price: 10000, coins: 520 },
]

const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n)

export default function TransactionModal({ isOpen, onClose, initialTab = "vip" }) {
  const [tab, setTab] = useState(initialTab)
  const [loadingPkg, setLoadingPkg] = useState(null)
  const [order, setOrder] = useState(null)
  const [errorMsg, setErrorMsg] = useState("")
  const [sandboxLoading, setSandboxLoading] = useState(false)

  if (!isOpen) return null

  const resetOrder = () => {
    setOrder(null)
    setErrorMsg("")
  }

  const handleClose = () => {
    resetOrder()
    onClose?.()
  }

  const handleBuy = async (type, pkg) => {
    setErrorMsg("")
    setLoadingPkg(pkg.id)
    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          packageId: pkg.id,
          amount: pkg.price,
          coins: pkg.coins || 0,
        }),
      })
      const data = await res.json()
      if (!data.success) {
        setErrorMsg(data.message || "Gagal membuat order.")
        return
      }
      setOrder(data.order)
    } catch {
      setErrorMsg("Gagal menghubungi server.")
    } finally {
      setLoadingPkg(null)
    }
  }

  const handleSandboxPay = async () => {
    if (!order?.transactionId) return
    setSandboxLoading(true)
    setErrorMsg("")
    try {
      const r = await fetch("/api/payment/test-pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactionId: order.transactionId }),
      })
      const d = await r.json()
      if (d.success) {
        setErrorMsg("Sandbox: pembayaran ditandai lunas. Cek Profil.")
      } else {
        setErrorMsg(d.message || "Gagal tandai lunas.")
      }
    } catch {
      setErrorMsg("Gagal menghubungi server.")
    } finally {
      setSandboxLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl bg-surface border border-line overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-line">
          <h2 className="text-sm font-bold">
            {order ? "Selesaikan Pembayaran" : "Beli Koin & Akses VIP Dramesia"}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 rounded-full border border-line text-muted"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4">
          {order ? (
            <div className="flex flex-col items-center gap-3">
              <p className="text-xs text-muted text-center">
                Scan QRIS di bawah untuk menyelesaikan pembayaran
              </p>

              <div className="w-56 h-56 rounded-2xl bg-white p-2 flex items-center justify-center">
                {order.qrUrl ? (
                  <img
                    src={order.qrUrl}
                    alt="QRIS"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      if (order.qrisImage) e.currentTarget.src = order.qrisImage
                    }}
                  />
                ) : (
                  <span className="text-[10px] text-gray-500">QR tidak tersedia</span>
                )}
              </div>

              <div className="w-full rounded-2xl bg-surface-2 border border-line p-3 text-center">
                <p className="text-[10px] text-muted">Total Bayar</p>
                <p className="text-lg font-extrabold text-gold">
                  {formatRupiah(order.totalAmount || order.amount)}
                </p>
              </div>

              <p className="text-[10px] text-muted text-center">
                Status: {order.status || "pending"} · Pembayaran otomatis terkonfirmasi setelah kamu bayar.
              </p>

              {errorMsg && (
                <div className="w-full rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-300 text-center">
                  {errorMsg}
                </div>
              )}

              {order.paymentUrl && (
                <a
                  href={order.paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white accent-gradient text-center"
                >
                  Buka Halaman Pembayaran
                </a>
              )}

              <button
                onClick={resetOrder}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-muted border border-line bg-surface-2"
              >
                Buat QR Baru
              </button>

              {/* TOMBOL SEMENTARA (SANDBOX) — hapus sebelum go-live */}
              <button
                onClick={handleSandboxPay}
                disabled={sandboxLoading}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-emerald-300 border border-emerald-500/30 bg-emerald-500/10 disabled:opacity-60"
              >
                {sandboxLoading ? "Memproses..." : "Tandai Lunas (Sandbox)"}
              </button>
            </div>
          ) : (
            <>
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

              {errorMsg && (
                <div className="mb-3 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-[11px] text-red-400">
                  {errorMsg}
                </div>
              )}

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
                      <button
                        onClick={() => handleBuy("vip", pkg)}
                        disabled={loadingPkg === pkg.id}
                        className="px-3 py-2 rounded-xl text-xs font-bold text-white accent-gradient flex items-center gap-1 disabled:opacity-60"
                      >
                        {loadingPkg === pkg.id ? (
                          <>
                            <Loader2 size={12} className="animate-spin" />
                            Memproses
                          </>
                        ) : (
                          formatRupiah(pkg.price)
                        )}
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
                      <button
                        onClick={() => handleBuy("coin", pkg)}
                        disabled={loadingPkg === pkg.id}
                        className="px-3 py-2 rounded-xl text-xs font-bold text-white accent-gradient flex items-center gap-1 disabled:opacity-60"
                      >
                        {loadingPkg === pkg.id ? (
                          <>
                            <Loader2 size={12} className="animate-spin" />
                            Memproses
                          </>
                        ) : (
                          formatRupiah(pkg.price)
                        )}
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
            </>
          )}
        </div>
      </div>
    </div>
  )
}
