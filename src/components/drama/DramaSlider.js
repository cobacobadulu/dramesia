import DramaCard from "./DramaCard"

export default function DramaSlider({ title, dramas = [] }) {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <h2 className="text-base font-bold">
          {title}
        </h2>
        <span className="text-xs text-muted">
          Geser →
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar">
        {dramas.length > 0 ? (
          dramas.map((drama) => (
            <div
              key={drama.id}
              className="w-32 shrink-0 snap-start"
            >
              <DramaCard drama={drama} />
            </div>
          ))
        ) : (
          <div className="w-full py-8 text-center text-xs text-muted border border-dashed border-line rounded-2xl">
            Belum ada drama di kategori ini.
          </div>
        )}
      </div>
    </section>
  )
}
