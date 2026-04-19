import { ShoppingBag } from 'lucide-react';

export default function Navbar({ cartCount, onCartOpen }) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1a1118]/90 backdrop-blur-xl border-b border-[#e8a0b4]/15 px-12 py-5 flex items-center justify-between">
      <div className="font-['Cormorant_Garamond'] text-[1.7rem] font-semibold tracking-[2px] text-[#f0e8e0]">
        Hand<span className="text-[#e8a0b4] italic">Hooked</span>
      </div>

      <ul className="hidden md:flex gap-8 list-none">
        {['Shop', 'Story', 'Reviews'].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="text-[#9a8090] text-xs tracking-[1.5px] uppercase font-medium hover:text-[#f5c6d5] transition-colors no-underline"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <button
        onClick={onCartOpen}
        className="relative p-1.5 text-[#f0e8e0] hover:text-[#e8a0b4] transition-colors bg-transparent border-none cursor-pointer"
      >
        <ShoppingBag size={22} strokeWidth={1.8} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#e8a0b4] text-[#1a1118] w-[18px] h-[18px] rounded-full text-[0.65rem] font-bold flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
}
