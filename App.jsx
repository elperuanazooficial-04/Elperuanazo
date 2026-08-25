import React, { useState, useMemo } from "react";
import { Search, ShoppingBag, Heart, X, Plus, Minus, Star, Flame, Menu, ChevronRight, Truck, Filter, CheckCircle2 } from "lucide-react";

const CATEGORIES = ["Todo", "Polos", "Vestidos", "Jeans", "Casacas", "Zapatillas", "Accesorios"];

const PRODUCTS = [
  { id: 1, name: "Polo oversize 'Chalaca'", cat: "Polos", price: 29.9, old: 59.9, rating: 4.6, sold: 812, seed: "peru01" },
  { id: 2, name: "Vestido floral Barranco", cat: "Vestidos", price: 49.9, old: 89.9, rating: 4.8, sold: 1290, seed: "peru02" },
  { id: 3, name: "Jean mom fit Arequipa", cat: "Jeans", price: 69.9, old: 119.9, rating: 4.5, sold: 430, seed: "peru03" },
  { id: 4, name: "Casaca windbreaker Cusco", cat: "Casacas", price: 89.9, old: 149.9, rating: 4.7, sold: 260, seed: "peru04" },
  { id: 5, name: "Zapatillas urbanas Lima", cat: "Zapatillas", price: 99.9, old: 169.9, rating: 4.4, sold: 610, seed: "peru05" },
  { id: 6, name: "Chullo moderno unisex", cat: "Accesorios", price: 24.9, old: 39.9, rating: 4.9, sold: 980, seed: "peru06" },
  { id: 7, name: "Polo estampado 'Tumi'", cat: "Polos", price: 34.9, old: 64.9, rating: 4.3, sold: 355, seed: "peru07" },
  { id: 8, name: "Vestido playero Máncora", cat: "Vestidos", price: 44.9, old: 79.9, rating: 4.6, sold: 720, seed: "peru08" },
  { id: 9, name: "Jean skinny negro", cat: "Jeans", price: 64.9, old: 109.9, rating: 4.2, sold: 190, seed: "peru09" },
  { id: 10, name: "Casaca jean bordada", cat: "Casacas", price: 94.9, old: 159.9, rating: 4.8, sold: 505, seed: "peru10" },
  { id: 11, name: "Zapatillas running blancas", cat: "Zapatillas", price: 119.9, old: 199.9, rating: 4.5, sold: 340, seed: "peru11" },
  { id: 12, name: "Chompa alpaca gris", cat: "Accesorios", price: 79.9, old: 129.9, rating: 4.9, sold: 1120, seed: "peru12" },
];

function soles(n) { return `S/ ${n.toFixed(2)}`; }
function discount(price, old) { return Math.round(100 - (price / old) * 100); }

function ProductCard({ p, onAdd, onLike, liked }) {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        <img
          src={`https://picsum.photos/seed/${p.seed}/400/500`}
          alt={p.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 left-2 bg-peru-red text-white text-[11px] font-extrabold tracking-wide px-2 py-1 rounded-md">
          -{discount(p.price, p.old)}%
        </span>
        <button
          onClick={() => onLike(p.id)}
          aria-label="Guardar en favoritos"
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm"
        >
          <Heart size={16} className={liked ? "fill-peru-red text-peru-red" : "text-stone-500"} />
        </button>
      </div>
      <div className="p-2.5">
        <p className="text-[13px] text-stone-800 leading-snug line-clamp-2 h-[34px]">{p.name}</p>
        <div className="flex items-baseline gap-1.5 mt-1">
          <span className="text-peru-red font-extrabold text-[15px]">{soles(p.price)}</span>
          <span className="text-stone-400 text-[11px] line-through">{soles(p.old)}</span>
        </div>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-center gap-0.5 text-[11px] text-stone-500">
            <Star size={11} className="fill-peru-gold text-peru-gold" />
            <span>{p.rating}</span>
            <span className="text-stone-300">·</span>
            <span>{p.sold} vendidos</span>
          </div>
          <button
            onClick={() => onAdd(p)}
            aria-label={`Agregar ${p.name} a la bolsa`}
            className="w-7 h-7 rounded-full bg-peru-dark text-white flex items-center justify-center active:scale-90 transition-transform"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckoutModal({ open, onClose, total, onConfirm }) {
  const [form, setForm] = useState({ nombre: "", direccion: "", telefono: "" });
  const [placed, setPlaced] = useState(false);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    setPlaced(true);
    setTimeout(() => {
      onConfirm();
      setPlaced(false);
      setForm({ nombre: "", direccion: "", telefono: "" });
    }, 1600);
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
      <div onClick={onClose} className="absolute inset-0 bg-black/50" />
      <div className="relative bg-white w-full sm:max-w-sm sm:rounded-2xl rounded-t-2xl p-5 max-h-[90vh] overflow-y-auto">
        {placed ? (
          <div className="flex flex-col items-center text-center gap-2 py-10">
            <CheckCircle2 size={48} className="text-green-600" />
            <p className="font-bold text-lg">¡Pedido confirmado!</p>
            <p className="text-sm text-stone-500">Te contactaremos para coordinar el pago y envío.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-lg">Finalizar pedido</h3>
              <button onClick={onClose}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-medium text-stone-600">Nombre completo</label>
                <input
                  required
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="w-full mt-1 border border-stone-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-peru-red"
                  placeholder="Juan Pérez"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-stone-600">Dirección de entrega</label>
                <input
                  required
                  value={form.direccion}
                  onChange={(e) => setForm({ ...form, direccion: e.target.value })}
                  className="w-full mt-1 border border-stone-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-peru-red"
                  placeholder="Av. Ejemplo 123, Lima"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-stone-600">Teléfono</label>
                <input
                  required
                  value={form.telefono}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  className="w-full mt-1 border border-stone-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-peru-red"
                  placeholder="999 999 999"
                />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-stone-200">
                <span className="text-sm text-stone-600">Total a pagar</span>
                <span className="font-black text-lg">{soles(total)}</span>
              </div>
              <button type="submit" className="w-full bg-peru-red text-white font-bold rounded-full py-3 active:scale-[0.98] transition-transform">
                Confirmar pedido
              </button>
              <p className="text-[11px] text-stone-400 text-center">Pago contra entrega o Yape/Plin — se coordina por WhatsApp.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, updateQty, removeItem, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-sm bg-peru-cream shadow-2xl transition-transform duration-300 flex flex-col ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-4 py-4 border-b border-stone-300">
          <h2 className="font-black text-lg text-peru-dark">Tu bolsa ({cart.length})</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-stone-200">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {cart.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center gap-2 text-stone-500 py-16">
              <ShoppingBag size={36} className="text-stone-300" />
              <p className="text-sm">Tu bolsa está vacía todavía.</p>
              <p className="text-xs text-stone-400">Agrega productos para verlos aquí.</p>
            </div>
          )}
          {cart.map((item) => (
            <div key={item.id} className="flex gap-3 bg-white rounded-xl p-2 border border-stone-200">
              <img src={`https://picsum.photos/seed/${item.seed}/120/150`} alt={item.name} className="w-16 h-20 object-cover rounded-lg" />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-stone-800 line-clamp-2">{item.name}</p>
                <p className="text-peru-red font-bold text-sm mt-1">{soles(item.price)}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center border border-stone-300 rounded-full">
                    <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 flex items-center justify-center" aria-label="Reducir cantidad"><Minus size={12} /></button>
                    <span className="w-6 text-center text-xs">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 flex items-center justify-center" aria-label="Aumentar cantidad"><Plus size={12} /></button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="text-[11px] text-stone-400 hover:text-peru-red">Quitar</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-stone-300 p-4 space-y-3 bg-peru-cream">
            <div className="flex items-center gap-2 text-[11px] text-stone-600 bg-white rounded-lg px-3 py-2">
              <Truck size={14} className="text-peru-red" />
              <span>Envío gratis en pedidos mayores a S/ 99</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-600">Total</span>
              <span className="font-black text-xl text-peru-dark">{soles(total)}</span>
            </div>
            <button onClick={onCheckout} className="w-full bg-peru-red text-white font-bold rounded-full py-3 active:scale-[0.98] transition-transform">
              Ir a pagar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeCat, setActiveCat] = useState("Todo");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [liked, setLiked] = useState(new Set());
  const [toast, setToast] = useState(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(
      (p) => (activeCat === "Todo" || p.cat === activeCat) && p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [activeCat, query]);

  function addToCart(p) {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === p.id);
      if (exists) return prev.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...p, qty: 1 }];
    });
    setToast(`${p.name} agregado a la bolsa`);
    setTimeout(() => setToast(null), 1800);
  }

  function updateQty(id, delta) {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function toggleLike(id) {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleCheckoutConfirm() {
    setCart([]);
    setCheckoutOpen(false);
    setCartOpen(false);
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="min-h-screen bg-peru-cream">
      <header className="sticky top-0 z-40 bg-peru-dark text-white">
        <div className="flex items-center gap-3 px-4 py-3 max-w-6xl mx-auto">
          <button className="md:hidden" aria-label="Menú"><Menu size={20} /></button>
          <h1 className="font-black tracking-tight text-xl select-none">
            EL <span className="text-peru-gold">PERUANAZO</span>
          </h1>
          <div className="flex-1" />
          <button onClick={() => setCartOpen(true)} className="relative w-9 h-9 flex items-center justify-center" aria-label="Abrir bolsa de compras">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-peru-red text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
        <div className="px-4 pb-3 max-w-6xl mx-auto">
          <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-2">
            <Search size={16} className="text-white/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca polos, jeans, casacas..."
              className="bg-transparent text-sm text-white placeholder-white/50 outline-none flex-1"
            />
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-r from-peru-red to-peru-redLight text-white text-center py-2 text-xs font-semibold flex items-center justify-center gap-1.5">
        <Flame size={13} />
        VENTA PATRIA: hasta 70% dscto + envío gratis desde S/ 99
      </div>

      <div className="max-w-6xl mx-auto px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCat(c)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              activeCat === c ? "bg-peru-dark text-white border-peru-dark" : "bg-white text-stone-600 border-stone-300"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between mb-2">
        <h2 className="font-black text-peru-dark text-base">{activeCat === "Todo" ? "Lo más vendido" : activeCat}</h2>
        <button className="flex items-center gap-1 text-xs text-stone-500"><Filter size={13} /> Filtrar</button>
      </div>

      <main className="max-w-6xl mx-auto px-4 pb-24">
        {filtered.length === 0 ? (
          <p className="text-center text-stone-500 text-sm py-16">No encontramos productos para "{query}".</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} onAdd={addToCart} onLike={toggleLike} liked={liked.has(p.id)} />
            ))}
          </div>
        )}
      </main>

      {cartCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 right-5 z-30 bg-peru-red text-white rounded-full pl-4 pr-5 py-3 shadow-xl flex items-center gap-2 font-bold text-sm active:scale-95 transition-transform"
        >
          <ShoppingBag size={18} />
          Ver bolsa
          <ChevronRight size={16} />
        </button>
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-peru-dark text-white text-xs px-4 py-2 rounded-full shadow-lg z-40">
          {toast}
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        onCheckout={() => setCheckoutOpen(true)}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        total={cartTotal}
        onConfirm={handleCheckoutConfirm}
      />
    </div>
  );
}
