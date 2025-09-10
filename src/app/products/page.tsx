"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background text-text-dark">
      {/* Products Grid */}
      <section id="products-grid" className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-cream/50 flex items-center justify-center">
                <Search className="text-primary-brown" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-text-dark font-serif">
                No products found
              </h3>
              <p className="text-text-light mb-6">
                Try adjusting your search or category filters to find what
                you&apos;re looking for.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                }}
                className="px-6 py-3 bg-primary-dark text-white font-semibold rounded-full hover:bg-primary-brown transition-all duration-300"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 text-center bg-gradient-to-r from-primary-cream/40 to-primary-cream/60">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 font-serif text-primary-dark">
            Have a Special Request?
          </h2>
          <p className="text-lg mb-8 text-text-dark leading-relaxed">
            We love bringing your sweet dreams to life! For custom orders,
            special events, or any inquiries, please get in touch with us.
          </p>
          <Link
            href="/contact"
            className="px-10 py-4 bg-primary-dark text-gray font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
