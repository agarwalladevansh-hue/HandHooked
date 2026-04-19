const reviews = [
  { stars: 5, text: '"Ordered the heart clips as a gift and she absolutely loved them. The quality is stunning — you can feel the care in every stitch."', name: 'Priya S.', loc: 'Mumbai', emoji: '🌸', color: 'bg-[#e8a0b4]/20' },
  { stars: 5, text: '"The purple flower scrunchie is the most beautiful hair accessory I own. Worth every rupee and then some."', name: 'Aanya R.', loc: 'Delhi', emoji: '💜', color: 'bg-[#b8a0d0]/20' },
  { stars: 5, text: '"HandHooked is genuinely my favourite small brand. The packaging, the product, the story — everything just hits different."', name: 'Simran K.', loc: 'Bangalore', emoji: '🌿', color: 'bg-[#80c8b0]/20' },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-[#1a1118] px-6 md:px-12 py-24">
      <div className="text-center mb-14">
        <span className="text-[0.72rem] font-medium tracking-[3px] uppercase text-[#e8a0b4] block mb-4">💬 Reviews</span>
        <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#f0e8e0] font-medium">
          Worn with <em className="text-[#b8a0d0]">Love</em>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px border border-[#e8a0b4]/15 max-w-4xl mx-auto">
        {reviews.map((r) => (
          <div key={r.name} className="bg-[#221620] border border-[#e8a0b4]/10 p-9 hover:bg-[#2c1d2a] transition-colors">
            <div className="text-[#d4a882] tracking-[3px] text-sm mb-4">{'★'.repeat(r.stars)}</div>
            <p className="font-['Cormorant_Garamond'] text-[1.05rem] text-[#f0e8e0] leading-[1.7] italic mb-6">{r.text}</p>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full ${r.color} flex items-center justify-center text-base`}>{r.emoji}</div>
              <div>
                <div className="text-sm font-medium text-[#f0e8e0]">{r.name}</div>
                <div className="text-xs text-[#9a8090]">{r.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
