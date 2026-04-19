import { p2, p4 } from '../images';

export default function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-12 pt-32 pb-20 gap-16 relative overflow-hidden bg-[#1a1118]">
      {/* Glows */}
      <div className="absolute w-[500px] h-[500px] rounded-full blur-[80px] bg-[#e8a0b4]/8 -top-24 -right-24 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full blur-[80px] bg-[#b8a0d0]/6 -bottom-12 -left-12 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 animate-fadeUp">
        <div className="inline-flex items-center gap-2 text-[#e8a0b4] text-xs tracking-[3px] uppercase font-medium mb-7 before:content-[''] before:w-8 before:h-px before:bg-[#e8a0b4]">
          Handmade with intention
        </div>
        <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-[#f0e8e0] font-medium mb-6">
          Crochet that
          <em className="block text-[#e8a0b4] not-italic font-['Cormorant_Garamond'] italic">
            carries a story
          </em>
        </h1>
        <p className="text-[#9a8090] text-base leading-relaxed mb-10 font-light max-w-md">
          Every loop, every knot — made slowly, lovingly, and entirely by hand.
          Pieces that hold warmth you can actually feel.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="#shop"
            className="bg-[#e8a0b4] text-[#1a1118] px-9 py-3.5 text-sm font-medium tracking-widest uppercase transition-all hover:bg-[#f5c6d5] hover:-translate-y-px shadow-[0_0_30px_rgba(232,160,180,0.2)] hover:shadow-[0_0_40px_rgba(232,160,180,0.35)] no-underline"
          >
            Shop Collection
          </a>
          <a
            href="#about"
            className="bg-transparent text-[#f0e8e0] px-9 py-3.5 text-sm font-medium tracking-widest uppercase border border-white/25 hover:border-white/60 transition-all no-underline"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Visual */}
      <div className="relative h-[520px] hidden md:block animate-fadeUpDelay">
        <div className="absolute w-80 h-[360px] right-0 top-0 rounded-tl-sm rounded-tr-[40px] rounded-br-sm rounded-bl-[40px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
          <img src={p2} alt="HandHooked product" className="w-full h-full object-cover" />
        </div>
        <div className="absolute w-48 h-60 left-0 bottom-8 rounded-tl-[40px] rounded-tr-sm rounded-br-[40px] rounded-bl-sm overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.4)] border-2 border-[#e8a0b4]/15">
          <img src={p4} alt="HandHooked product" className="w-full h-full object-cover" />
        </div>
        <div className="absolute bottom-20 right-2 bg-[#221620] border border-[#e8a0b4]/15 rounded-xl p-4">
          <div className="font-['Cormorant_Garamond'] text-[2rem] text-[#e8a0b4] font-semibold leading-none">20%</div>
          <div className="text-[0.7rem] text-[#9a8090] tracking-wider mt-1">Launch Offer</div>
        </div>
      </div>
    </section>
  );
}
