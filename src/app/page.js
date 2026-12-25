import AnimatedTitle from "@/components/drama/AnimatedTitle"
import DramaSlider from "@/components/drama/DramaSlider"

const dummyDramas = [
  {
    id: "pewaris-raja-naga",
    title: "Pewaris Tersembunyi Raja Naga",
    poster: "https://picsum.photos/seed/drama1/300/400",
    provider: "DramaBox",
  },
  {
    id: "ksatria",
    title: "Kisah Asmara Sang Ksatria",
    poster: "https://picsum.photos/seed/drama2/300/400",
    provider: "ReelShort",
  },
  {
    id: "konglomerat",
    title: "Modal Suara, Taklukkan Konglomerat",
    poster: "https://picsum.photos/seed/drama3/300/400",
    provider: "DramaBox",
  },
  {
    id: "game-cinta-pewaris",
    title: "Game Cinta Para Pewaris",
    poster: "https://picsum.photos/seed/drama4/300/400",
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
