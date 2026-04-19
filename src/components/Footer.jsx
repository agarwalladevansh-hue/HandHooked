import { WA_NUMBER } from '../products';

export default function Footer() {
  return (
    <footer className="bg-[#2c1d2a] border-t border-[#e8a0b4]/15 px-6 md:px-12 py-16 text-center">
      <div className="font-['Cormorant_Garamond'] text-[2rem] text-[#f0e8e0] tracking-[3px] mb-2">
        Hand<span className="text-[#e8a0b4] italic">Hooked</span>
      </div>
      <p className="text-sm text-[#9a8090] mb-8">Crafted slowly. Worn forever. 🧶</p>
      <div className="flex gap-8 justify-center flex-wrap mb-8">
        {[
          { label: 'Shop', href: '#shop' },
          { label: 'Our Story', href: '#about' },
          { label: 'Custom Orders', href: `https://wa.me/${WA_NUMBER}` },
          { label: 'Instagram', href: '#' },
          { label: 'Contact', href: `https://wa.me/${WA_NUMBER}` },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="text-[#9a8090] no-underline text-xs tracking-[1.5px] uppercase hover:text-[#e8a0b4] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
      <p className="text-xs text-[#9a8090]/50">© 2025 HandHooked. All rights reserved. Made with 💕</p>
    </footer>
  );
}
