export default function WatchPage({ params }) {
  return (
    <div className="px-4 pt-6">
      <h1 className="text-2xl font-bold">
        Nonton Drama
      </h1>
      <p className="text-muted mt-2">
        ID Drama: {params.id}
      </p>
      <p className="text-muted mt-1">
        Halaman pemutar episode dan daftar episode akan diisi di sini.
      </p>
    </div>
  )
}
