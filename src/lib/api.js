export async function fetchDramas() {
  const res = await fetch("/api/drama")
  if (!res.ok) throw new Error("Gagal mengambil daftar drama")
  return res.json()
}

export async function fetchEpisodes(dramaId) {
  const res = await fetch(`/api/episode?dramaId=${encodeURIComponent(dramaId)}`)
  if (!res.ok) throw new Error("Gagal mengambil episode")
  return res.json()
}

export async function apiPost(url, body = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error("Permintaan API gagal")
  return res.json()
}
