"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ShoppingCart, CheckCircle } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    addItem(product);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000); // Reset after 2 seconds
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-primary-cream/50 flex flex-col">
      <div className="relative h-64">
        <Link href={`/products/${product.slug}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            style={{ objectFit: "cover" }}
            className="group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        </Link>
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-primary-dark shadow-md">
          {product.category}
        </div>
        {product.minOrder && (
          <div className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium bg-primary-brown text-white shadow-md">
            Min {product.minOrder}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold mb-2 text-text-dark group-hover:text-primary-brown transition-colors font-serif line-clamp-2 flex-grow">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="text-sm mb-4 line-clamp-2 text-text-light leading-relaxed">
          {product.description}
        </p>
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-primary-dark">
              {product.price}
            </span>
            <Link
              href={`/products/${product.slug}`}
              className="text-primary-brown font-semibold hover:underline flex items-center space-x-1 text-sm"
            >
              <span>Details</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`w-full px-4 py-2 font-semibold rounded-full transition-all duration-300 text-sm flex items-center justify-center space-x-2 ${
              addedToCart
                ? "bg-green-500 text-white"
                : "bg-primary-dark text-white hover:bg-primary-brown"
            }`}
          >
            {addedToCart ? (
              <>
                <CheckCircle size={16} />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
