import { p1, p2, p3, p5 } from '../images';

export default function About() {
  return (
    <section id="about" className="bg-[#221620] px-6 md:px-12 py-24 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      {/* Image collage */}
      <div className="hidden md:grid grid-cols-2 gap-3">
        <div className="h-56 overflow-hidden rounded-tl-sm rounded-tr-[40px] rounded-br-sm rounded-bl-sm">
          <img src={p3} alt="crochet" className="w-full h-full object-cover brightness-[0.85] saturate-[0.85]" />
        </div>
        <div className="h-56 overflow-hidden rounded-[40px_4px_4px_4px] mt-8">
          <img src={p1} alt="crochet" className="w-full h-full object-cover brightness-[0.85] saturate-[0.85]" />
        </div>
        <div className="h-44 overflow-hidden rounded-[4px_4px_4px_40px]">
          <img src={p5} alt="crochet" className="w-full h-full object-cover brightness-[0.85] saturate-[0.85]" />
        </div>
        <div className="h-44 overflow-hidden rounded-[4px_4px_40px_4px] -mt-8">
          <img src={p2} alt="crochet" className="w-full h-full object-cover brightness-[0.85] saturate-[0.85]" />
        </div>
      </div>

      {/* Content */}
      <div>
        <span className="text-[0.72rem] font-medium tracking-[3px] uppercase text-[#e8a0b4] block mb-4">
          💛 Our Story
        </span>
        <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#f0e8e0] font-medium leading-tight mb-7">
          More than a craft.<br />
          <em className="text-[#e8a0b4]">A journey.</em>
        </h2>
        <p className="text-[0.95rem] text-[#9a8090] leading-[1.9] font-light italic border-l-2 border-[#e8a0b4] pl-5 mb-9">
          This didn't start with perfection — it started with struggle. In the middle of life's
          constant ups and downs, crochet became my escape… and then my strength. One stitch at a
          time, it helped me stay connected to my own vision, even when everything felt uncertain.
          <br /><br />
          Every piece I create carries that journey — of resilience, patience, and refusing to give up.
          <br /><br />
          This isn't just crochet. It's my story, woven through every stitch. 🧶
        </p>
        <div className="flex gap-10">
          {[['100%', 'Handmade Always'], ['∞', 'Love Per Stitch'], ['0', 'Machine Made']].map(([num, label]) => (
            <div key={label}>
              <div className="font-['Cormorant_Garamond'] text-[2.2rem] text-[#e8a0b4] font-semibold">{num}</div>
              <div className="text-[0.75rem] text-[#9a8090] tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
