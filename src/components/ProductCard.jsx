import { useState } from 'react';

const pillColors = {
  lavender: 'bg-[#b8a0d0]',
  mint: 'bg-[#80c8b0]',
  '': 'bg-[#e8a0b4]',
};

export default function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="bg-[#221620] border border-[#e8a0b4]/15 overflow-hidden group cursor-pointer hover:-translate-y-1 hover:bg-[#2c1d2a] hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-300">
      {/* Image */}
      <div className="h-64 overflow-hidden relative">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-500 brightness-[0.92] saturate-90 group-hover:scale-105 group-hover:brightness-100 group-hover:saturate-100"
        />
        <span className={`absolute top-3.5 left-3.5 ${pillColors[product.pill] || pillColors['']} text-[#1a1118] text-[0.65rem] font-semibold tracking-[1.5px] uppercase px-3 py-1`}>
          {product.tag}
        </span>
      </div>

      {/* Info */}
      <div className="p-5 pb-6">
        <h3 className="font-['Cormorant_Garamond'] text-xl text-[#f0e8e0] font-medium mb-1.5">
          {product.name}
        </h3>
        <p className="text-[0.8rem] text-[#9a8090] leading-relaxed mb-4">
          {product.desc}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-['Cormorant_Garamond'] text-[1.4rem] text-[#e8a0b4] font-semibold">
              ₹{product.price}
            </span>
            <span className="text-[0.82rem] text-[#9a8090] line-through">₹{product.orig}</span>
            <span className="text-[0.68rem] font-semibold text-[#80c8b0] tracking-wider">20% OFF</span>
          </div>
          <button
            onClick={handleAdd}
            className={`border px-4 py-2 text-[0.75rem] font-medium tracking-wider uppercase transition-all cursor-pointer ${
              added
                ? 'bg-[#80c8b0] border-[#80c8b0] text-[#1a1118]'
                : 'bg-transparent border-[#e8a0b4] text-[#e8a0b4] hover:bg-[#e8a0b4] hover:text-[#1a1118]'
            }`}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
