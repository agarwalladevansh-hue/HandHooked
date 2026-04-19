import { X } from 'lucide-react';
import { WA_NUMBER } from '../products';

export default function CartDrawer({ cart, onClose, onChangeQty, onRemove }) {
  const items = Object.values(cart);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const checkoutWhatsApp = () => {
    if (!items.length) return;
    const itemList = items
      .map((i) => `• ${i.name} x${i.qty} — ₹${i.price * i.qty}`)
      .join('%0A');
    const msg = `Hi HandHooked! 🧶 I'd like to place an order:%0A%0A${itemList}%0A%0A*Total: ₹${total}*%0A%0APlease confirm availability and payment details. Thank you!`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank');
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[300]"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-96 max-w-[95vw] bg-[#221620] border-l border-[#e8a0b4]/15 z-[301] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-[#e8a0b4]/15">
          <span className="font-['Cormorant_Garamond'] text-2xl text-[#f0e8e0] font-medium">
            Your Cart 🧶
          </span>
          <button
            onClick={onClose}
            className="text-[#9a8090] hover:text-[#e8a0b4] transition-colors bg-transparent border-none cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-[#9a8090] text-center gap-3">
              <span className="text-5xl opacity-40">🛒</span>
              <p className="text-sm">Your cart is empty.<br />Add something beautiful!</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3.5 items-center py-4 border-b border-[#e8a0b4]/10">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-[#f0e8e0] font-medium mb-1">{item.name}</div>
                  <div className="text-sm text-[#e8a0b4] mb-2">₹{item.price} each</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onChangeQty(item.id, -1)}
                      className="w-6 h-6 bg-[#2c1d2a] border border-[#e8a0b4]/15 text-[#f0e8e0] rounded flex items-center justify-center hover:bg-[#e8a0b4] hover:text-[#1a1118] hover:border-[#e8a0b4] transition-all cursor-pointer text-sm"
                    >−</button>
                    <span className="text-sm text-[#f0e8e0] w-5 text-center">{item.qty}</span>
                    <button
                      onClick={() => onChangeQty(item.id, 1)}
                      className="w-6 h-6 bg-[#2c1d2a] border border-[#e8a0b4]/15 text-[#f0e8e0] rounded flex items-center justify-center hover:bg-[#e8a0b4] hover:text-[#1a1118] hover:border-[#e8a0b4] transition-all cursor-pointer text-sm"
                    >+</button>
                  </div>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-[#9a8090] hover:text-red-400 transition-colors bg-transparent border-none cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-6 border-t border-[#e8a0b4]/15 bg-[#2c1d2a]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-[#9a8090] tracking-widest uppercase">Total</span>
              <span className="font-['Cormorant_Garamond'] text-[1.6rem] text-[#f0e8e0] font-semibold">₹{total}</span>
            </div>
            <button
              onClick={checkoutWhatsApp}
              className="w-full bg-[#25D366] text-white py-4 text-sm font-semibold tracking-wider uppercase flex items-center justify-center gap-2.5 hover:bg-[#20ba58] hover:-translate-y-px transition-all cursor-pointer border-none shadow-[0_4px_20px_rgba(37,211,102,0.25)] hover:shadow-[0_6px_28px_rgba(37,211,102,0.4)]"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Checkout via WhatsApp
            </button>
            <button
              onClick={onClose}
              className="w-full mt-3 bg-transparent border border-[#e8a0b4]/20 text-[#9a8090] py-2.5 text-xs tracking-widest uppercase hover:border-[#9a8090] hover:text-[#f0e8e0] transition-all cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
