import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { ArrowRight, Cake, Heart, Truck, Quote } from "lucide-react";
import { Metadata } from "next";
import StructuredData, {
  organizationData,
  localBusinessData,
  websiteData,
} from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Welcome to Sugar-o-logy - Where every dessert tells a story. Handcrafted cakes, cookies, and pastries made with love in Hyderabad. Order fresh, artisanal desserts for your special moments.",
  keywords: [
    "Sugar-o-logy homepage",
    "handcrafted desserts Hyderabad",
    "artisanal bakery",
    "fresh cakes",
    "custom desserts",
    "home bakery",
    "WhatsApp ordering",
  ],
  openGraph: {
    title: "Sugar-o-logy - Where Every Dessert Tells a Story",
    description:
      "Welcome to Sugar-o-logy - Where every dessert tells a story. Handcrafted cakes, cookies, and pastries made with love in Hyderabad.",
    url: "https://sugarology.com",
    images: [
      {
        url: "/images/hero-desserts.jpg",
        width: 1200,
        height: 630,
        alt: "Sugar-o-logy handcrafted desserts",
      },
    ],
  },
};

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <>
      <StructuredData data={organizationData} />
      <StructuredData data={localBusinessData} />
      <StructuredData data={websiteData} />

      <div className="min-h-screen bg-background text-text-dark">
        {/* Hero Section */}
        <section className="bg-primary-cream/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-16 md:py-24">
            {/* Left Content */}
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-serif text-primary-dark">
                Sugar-o-logy
              </h1>
              <p className="text-xl md:text-2xl mb-4 text-text-dark max-w-xl mx-auto md:mx-0">
                Desserts that spark joy and bring back memories.
              </p>
              <p className="text-lg md:text-xl mb-10 text-text-light max-w-xl mx-auto md:mx-0 italic">
                &quot;Crafted with warmth, creativity, and a story worth
                savoring&quot;
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/products"
                  className="px-8 py-4 bg-primary-dark text-gray font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg"
                >
                  <span>Explore Creations</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="#our-story"
                  className="px-8 py-4 border-2 border-primary-brown text-primary-brown font-semibold rounded-full hover:bg-primary-brown hover:text-gray transition-all duration-300 text-lg"
                >
                  Our Story
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative w-full h-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl order-first md:order-last">
              <Image
                src="/assets/cover.png"
                alt="A delicious assortment of Sugar-o-logy desserts"
                fill
                style={{ objectFit: "cover" }}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>
        {/* Our Story Section */}
        <section id="our-story" className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Column */}
            <div className="relative w-full h-96 md:h-[550px] rounded-2xl overflow-hidden shadow-2xl order-first md:order-last">
              <Image
                src="/assets/about.jpg"
                alt="The founder of Sugar-o-logy carefully preparing a dessert"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Text Content Column */}
            <div className="order-last md:order-first">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 font-serif text-primary-dark">
                Our Story
              </h2>
              <p className="text-lg mb-6 text-text-dark leading-relaxed">
                Sugar-o-logy was born from a simple thought — desserts should
                spark joy and bring back memories. It&apos;s not about a
                commercial kitchen; it&apos;s about creating something personal,
                nostalgic, and unforgettable right from our space to yours.
              </p>
              <p className="text-lg mb-8 text-text-dark leading-relaxed">
                Each creation blends comforting childhood flavors with exciting
                new twists. Every bite carries our promise: warmth, creativity,
                and a story worth savoring.
              </p>

              <div className="bg-primary-cream/40 rounded-xl p-6 border-l-4 border-primary-brown mt-8">
                <Quote className="w-6 h-6 text-primary-brown mb-3" />
                <blockquote className="text-lg italic text-primary-dark font-medium mb-3">
                  &quot;It&apos;s never just about baking. It&apos;s about
                  memories, emotions, and little sparks of joy hidden in every
                  dessert.&quot;
                </blockquote>
                <cite className="text-md font-semibold text-primary-brown not-italic">
                  — Chef Kishan, Founder & Head Baker
                </cite>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Products */}
        <section className="py-20 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 font-serif text-primary-dark">
                Featured Delights
              </h2>
              <p className="text-lg md:text-xl max-w-3xl mx-auto text-text-light leading-relaxed">
                Discover our most loved creations, handpicked for their
                exceptional taste and the memories they create with every bite.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <div
                  key={product.slug}
                  className="group bg-background rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-primary-cream/50"
                >
                  <div className="relative h-80">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      style={{ objectFit: "cover" }}
                      className="group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4 px-3 py-2 rounded-full text-sm font-semibold bg-white/90 text-primary-dark shadow-md">
                      {product.category}
                    </div>
                    {product.minOrder && (
                      <div className="absolute top-4 right-4 px-3 py-2 rounded-full text-xs font-medium bg-primary-brown text-white shadow-md">
                        Min {product.minOrder}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-text-dark group-hover:text-primary-brown transition-colors font-serif">
                      {product.name}
                    </h3>
                    <p className="text-sm mb-4 line-clamp-3 text-text-light leading-relaxed">
                      {product.description}
                    </p>
                    <div className="flex justify-between items-center mt-6">
                      <span className="text-2xl font-bold text-primary-dark">
                        {product.price}
                      </span>
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-primary-brown font-semibold group-hover:underline flex items-center space-x-2 hover:text-primary-dark transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <Link
                href="/products"
                className="inline-block px-12 py-4 text-gray-400 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-primary-dark hover:text-gray-950 text-lg"
              >
                View All Products
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 px-4 bg-gradient-to-b from-primary-cream/20 to-primary-cream/40">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 font-serif text-primary-dark">
                The Sugar-o-logy Promise
              </h2>
              <p className="text-lg md:text-xl max-w-3xl mx-auto text-text-dark leading-relaxed">
                Every creation carries our commitment to quality, nostalgia, and
                that special spark of joy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-primary-cream to-primary-brown/20 text-primary-dark">
                  <Heart size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-serif text-primary-dark">
                  Nostalgic Comfort
                </h3>
                <p className="text-text-light leading-relaxed">
                  Desserts that tickle your childhood memories while welcoming
                  experiments with flavors and the way they&apos;re served.
                </p>
              </div>

              <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-primary-cream to-primary-brown/20 text-primary-dark">
                  <Cake size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-serif text-primary-dark">
                  Personal & Unforgettable
                </h3>
                <p className="text-text-light leading-relaxed">
                  Each creation is carefully imagined, tested, and baked with
                  warmth, creativity, and a story worth savoring in every bite.
                </p>
              </div>

              <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br from-primary-cream to-primary-brown/20 text-primary-dark">
                  <Truck size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-serif text-primary-dark">
                  From Our Space to Yours
                </h3>
                <p className="text-text-light leading-relaxed">
                  Personal delivery service bringing our handcrafted desserts
                  from our kitchen directly to your doorstep with care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-4 text-center bg-gradient-to-br from-primary-dark to-primary-brown text-gray">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 font-serif">
              Ready to Create Memories?
            </h2>
            <p className="text-xl md:text-2xl mb-10 opacity-90 leading-relaxed">
              Join our community of dessert lovers who trust Sugar-o-logy to add
              sweetness to their special moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/products"
                className="px-12 py-4  text-gray font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-lg"
              >
                Order Now
              </Link>
              <Link
                href="/contact"
                className="px-12 py-4 border-2 border-white text-gray font-bold rounded-full transition-all duration-300 hover:bg-white hover:text-primary-dark text-lg"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
