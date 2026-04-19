import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WAFloat from './components/WAFloat';
import { PRODUCTS } from './products';

export default function App() {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = Object.values(cart).reduce((s, i) => s + i.qty, 0);

  const addToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: prev[product.id]
        ? { ...prev[product.id], qty: prev[product.id].qty + 1 }
        : { ...product, qty: 1 },
    }));
    setCartOpen(true);
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const updated = { ...prev };
      updated[id] = { ...updated[id], qty: updated[id].qty + delta };
      if (updated[id].qty <= 0) delete updated[id];
      return updated;
    });
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-[#1a1118]">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onChangeQty={changeQty}
          onRemove={removeItem}
        />
      )}

      <Hero />
      <Marquee />

      {/* Products */}
      <section id="shop" className="bg-[#1a1118] px-6 md:px-12 py-24">
        <div className="text-center mb-16">
          <span className="text-[0.72rem] font-medium tracking-[3px] uppercase text-[#e8a0b4] block mb-4">
            🧶 The Collection
          </span>
          <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#f0e8e0] font-medium">
            Pieces Made to be <em className="text-[#b8a0d0]">Felt</em>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5 max-w-5xl mx-auto border border-[#e8a0b4]/15">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </section>

      <About />
      <Testimonials />
      <Footer />
      <WAFloat />
    </div>
  );
}
