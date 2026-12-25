import AnimatedTitle from "@/components/drama/AnimatedTitle"
import DramaSlider from "@/components/drama/DramaSlider"

const dummyDramas = [
  {
    id: "demo-1",
    title: "Pewaris Tersembunyi Raja Naga",
    poster: "",
    provider: "DramaBox",
  },
  {
    id: "demo-2",
    title: "Kisah Asmara Sang Ksatria",
    poster: "",
    provider: "ReelShort",
  },
  {
    id: "demo-3",
    title: "Modal Suara, Taklukkan Konglomerat",
    poster: "",
    provider: "DramaBox",
  },
  {
    id: "demo-4",
    title: "Game Cinta Para Pewaris",
    poster: "",
    provider: "ReelShort",
  },
]

export default function Home() {
  return (
    <div className="px-4 pt-6">
      <AnimatedTitle
        text="Tonton Drama Pendek Favoritmu"
        className="text-2xl font-extrabold leading-tight"
      />

      <p className="text-muted mt-2 text-sm">
        Mini series & short drama pilihan, langsung dari HP kamu.
      </p>

      <DramaSlider title="Untukmu" dramas={dummyDramas} />
      <DramaSlider title="Romansa" dramas={dummyDramas} />
      <DramaSlider title="CEO" dramas={dummyDramas} />
    </div>
  )
}
