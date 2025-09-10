"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, X, Plus, Minus } from "lucide-react";
import Image from "next/image";

export default function Cart() {
  const [isClient, setIsClient] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const {
    items,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCartStore();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleWhatsAppOrder = () => {
    if (items.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderDetails = items
      .map((item) => `${item.quantity}x ${item.name} (${item.price})`)
      .join("\n");
    const message = `Hi! I'd like to place the following order:\n\n${orderDetails}\n\nTotal: ${totalPrice()}\n\nCan you please confirm availability and total cost? Thank you!`;
    const whatsappUrl = `https://wa.me/916305245808?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const toggleCart = () => {
    setIsOpen(!isOpen);
  };

  // Close cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isOpen && !target.closest(".cart-container")) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative cart-container">
      <div
        className="flex items-center space-x-2 cursor-pointer hover:text-primary-brown transition-colors"
        onClick={toggleCart}
      >
        <ShoppingCart className="text-primary-dark" />
        <span className="font-semibold text-primary-dark">
          Cart ({isClient ? totalItems() : 0})
        </span>
      </div>

      {/* Cart Dropdown */}
      <div
        className={`absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-2xl shadow-2xl z-50 border border-primary-cream/50 transition-all duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto transform translate-y-0"
            : "opacity-0 pointer-events-none transform -translate-y-2"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b border-primary-cream/30">
          <h3 className="text-lg font-bold text-primary-dark font-serif">
            Your Cart
          </h3>
          <button
            onClick={() => setIsOpen(false)}
            className="text-text-dark hover:text-red-500 transition-colors md:hidden"
          >
            <X size={20} />
          </button>
        </div>
        {!isClient || items.length === 0 ? (
          <div className="p-6 text-center text-text-dark">
            <p>Your cart is empty.</p>
          </div>
        ) : (
          <>
            <div className="max-h-80 overflow-y-auto p-4 space-y-4">
              {items.map((item) => (
                <div key={item.slug} className="flex items-start space-x-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-text-dark line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-sm text-text-dark">{item.price}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.slug, item.quantity - 1)
                        }
                        className="p-1 rounded-full border border-primary-cream/50 hover:bg-primary-cream/50 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-text-dark font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.slug, item.quantity + 1)
                        }
                        className="p-1 rounded-full border border-primary-cream/50 hover:bg-primary-cream/50 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.slug)}
                    className="text-text-dark hover:text-red-500 transition-colors flex-shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="p-4 space-y-4 border-t border-primary-cream/30">
              <div className="flex justify-between font-bold text-text-dark">
                <span>Subtotal</span>
                <span>{totalPrice()}</span>
              </div>
              <button
                onClick={handleWhatsAppOrder}
                className="w-full px-6 py-3 bg-primary-dark text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <ShoppingCart size={18} />
                <span>Checkout via WhatsApp</span>
              </button>
              <button
                onClick={clearCart}
                className="w-full text-center text-sm text-text-dark hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
