import { MusicPlayer } from "@/components/music-player"

export function MusicSection() {
  return (
    <section id="musicas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-[#9FC33C] mb-8 text-balance">Cantar pra encantar</h2>

        <div className="flex justify-center">
          <MusicPlayer />
        </div>
      </div>
    </section>
  )
}
