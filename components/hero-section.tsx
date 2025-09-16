import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-[872px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url("/matthew-reyes-eZj5QVf_dZo-unsplash 1.png")',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-0 tracking-tight text-balance">Colhendo e semeando</h1>
        <p className="text-lg md:text-xl mb-4 text-balance opacity-90">
          através do incentivo a exploração do talento nas escolas.
        </p>
        <Button className="bg-[#9FC33C] hover:bg-[#9FC33C] text-white px-8 py-6 rounded- text-lg font-semibold">
          Faça uma doação ↗
        </Button>
      </div>
    </section>
  )
}
