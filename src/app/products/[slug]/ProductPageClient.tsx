"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import ProductCard from "@/components/ProductCard";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingCart,
  Heart,
  Share2,
  Package,
  Clock,
  Star,
} from "lucide-react";

interface ProductPageClientProps {
  slug: string;
}

export default function ProductPageClient({ slug }: ProductPageClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const addToCart = useCartStore((state) => state.addItem);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const minQuantity = product.minOrder || 1;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= minQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Optionally, you can add a toast notification here
    alert(`${quantity}x ${product.name} added to cart!`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-background text-text-dark">
      {/* Breadcrumb */}
      <section className="py-6 px-4 bg-primary-cream/20 border-b border-primary-cream/50">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              href="/"
              className="text-text-light hover:text-primary-brown transition-colors"
            >
              Home
            </Link>
            <ArrowRight size={16} className="text-text-light" />
            <Link
              href="/products"
              className="text-text-light hover:text-primary-brown transition-colors"
            >
              Products
            </Link>
            <ArrowRight size={16} className="text-text-light" />
            <span className="text-primary-dark font-medium">
              {product.name}
            </span>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative w-full h-96 md:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: "cover" }}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-4 left-4 px-3 py-2 rounded-full text-sm font-semibold bg-white/90 text-primary-dark shadow-md">
                  {product.category}
                </div>
                {product.minOrder && (
                  <div className="absolute top-4 right-4 px-3 py-2 rounded-full text-sm font-medium bg-primary-brown text-white shadow-md">
                    Minimum Order: {product.minOrder}
                  </div>
                )}
              </div>

              {/* Additional Info Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-md border border-primary-cream/50">
                  <Package className="w-6 h-6 text-primary-brown mb-2" />
                  <h4 className="font-semibold text-text-dark mb-1">
                    Fresh Made
                  </h4>
                  <p className="text-sm text-text-light">
                    Prepared fresh for each order
                  </p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-md border border-primary-cream/50">
                  <Clock className="w-6 h-6 text-primary-brown mb-2" />
                  <h4 className="font-semibold text-text-dark mb-1">
                    Ready Time
                  </h4>
                  <p className="text-sm text-text-light">24-48 hours notice</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-primary-dark">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl md:text-4xl font-bold text-primary-dark">
                    {product.price}
                  </span>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="fill-yellow-400 text-yellow-400"
                      />
                    ))}
                    <span className="text-sm text-text-light ml-2">
                      (4.9/5)
                    </span>
                  </div>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-text-dark leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-text-dark mb-2">
                    Quantity{" "}
                    {product.minOrder && `(Minimum: ${product.minOrder})`}
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= minQuantity}
                      className="w-10 h-10 rounded-full border border-primary-cream flex items-center justify-center hover:bg-primary-cream/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      -
                    </button>
                    <span className="w-16 text-center text-lg font-semibold">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(quantity + 1)}
                      className="w-10 h-10 rounded-full border border-primary-cream flex items-center justify-center hover:bg-primary-cream/50 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {product.minOrder && quantity < product.minOrder && (
                  <p className="text-sm text-red-600">
                    Minimum order quantity is {product.minOrder}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 px-8 py-4 bg-primary-dark text-gray font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart size={20} />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`px-6 py-4 border-2 border-primary-brown rounded-full font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                      isWishlisted
                        ? "bg-primary-brown text-white"
                        : "text-primary-brown hover:bg-primary-brown hover:text-white"
                    }`}
                  >
                    <Heart
                      size={20}
                      className={isWishlisted ? "fill-current" : ""}
                    />
                    <span>
                      {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                    </span>
                  </button>
                </div>

                <button
                  onClick={handleShare}
                  className="w-full px-6 py-3 border border-primary-cream text-primary-dark font-semibold rounded-full hover:bg-primary-cream/50 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Share2 size={18} />
                  <span>Share this product</span>
                </button>
              </div>

              {/* Additional Info */}
              <div className="bg-primary-cream/30 rounded-xl p-6 space-y-3">
                <h3 className="font-bold text-lg text-primary-dark">
                  What makes this special?
                </h3>
                <ul className="space-y-2 text-text-dark">
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-primary-brown rounded-full mt-2 flex-shrink-0"></span>
                    <span>Handcrafted with premium ingredients</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-primary-brown rounded-full mt-2 flex-shrink-0"></span>
                    <span>Made fresh to order with 24-48 hour notice</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-primary-brown rounded-full mt-2 flex-shrink-0"></span>
                    <span>Personal delivery within local area</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-primary-brown rounded-full mt-2 flex-shrink-0"></span>
                    <span>Chef Kishan&apos;s signature recipe</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-20 px-4 bg-primary-cream/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif text-primary-dark">
                You Might Also Like
              </h2>
              <p className="text-lg text-text-light">
                More delicious options from the {product.category} collection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.slug}
                  product={relatedProduct}
                />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/products"
                className="inline-block px-8 py-4 bg-primary-dark text-gray font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-8 px-4 bg-white border-t border-primary-cream/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            <Link
              href="/products"
              className="flex items-center space-x-2 text-primary-brown hover:text-primary-dark transition-colors font-semibold"
            >
              <ArrowLeft size={20} />
              <span>Back to Products</span>
            </Link>

            <Link
              href="/contact"
              className="flex items-center space-x-2 text-primary-brown hover:text-primary-dark transition-colors font-semibold"
            >
              <span>Questions? Contact Us</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
