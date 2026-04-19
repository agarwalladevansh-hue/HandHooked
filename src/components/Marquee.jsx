const items = [
  'Handmade with Love', '✦', '100% Crochet', '✦',
  'Launch Sale — 20% Off', '✦', 'Made to Last', '✦',
  'Every Stitch, A Story', '✦',
];

export default function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-[#e8a0b4] py-3 overflow-hidden flex">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`text-xs font-medium tracking-[2px] uppercase ${
              item === '✦' ? 'text-[#1a1118]/40' : 'text-[#1a1118]'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
