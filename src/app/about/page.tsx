import Image from "next/image";
import Link from "next/link";
import { Heart, Users, Cake, Star } from "lucide-react";

export const metadata = {
  title: "About Us | Sugar-o-logy",
  description:
    "Learn the story behind Sugar-o-logy, our passion for baking, and our commitment to creating joyful dessert experiences.",
};

export default function AboutPage() {
  return (
    <div className="bg-background text-text-dark">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-center px-4">
        <Image
          src="/images/bakery-background.png" // Replace with a high-quality background image
          alt="Artisanal baking process"
          fill
          style={{ objectFit: "cover" }}
          className="z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20 z-10"></div>
        <div className="relative z-20 text-white">
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-4 text-white">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Crafting happiness, one dessert at a time.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary-dark mb-6">
            From a Simple Thought to a Sweet Reality
          </h2>
          <div className="prose prose-lg max-w-none text-text-dark leading-loose">
            <p>
              Sugar-o-logy was born from a simple thought — desserts should
              spark joy and bring back memories. In a world of mass-produced
              sweets, we wanted to create something special: handcrafted
              desserts that tell a story. Our founder, Kishan, started this
              journey in a home kitchen, armed with family recipes and a passion
              for perfection.
            </p>
            <p>
              Every cake, every pastry, every cookie is a piece of our heart. We
              believe in the magic of quality ingredients, the art of patience,
              and the joy of seeing a smile on someone&apos;s face as they take
              their first bite. We don&apos;t just sell desserts; we craft
              experiences.
            </p>
            <p>
              Our mission is to be a part of your celebrations, big or small.
              From a quiet evening treat to a grand birthday bash, Sugar-o-logy
              is here to make your moments a little sweeter and a lot more
              memorable.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-primary-cream/30 py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary-dark mb-4">
              What We Stand For
            </h2>
            <p className="text-lg text-text-light max-w-2xl mx-auto">
              Our core values guide every step of our baking process.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
              <Heart className="w-12 h-12 text-primary-brown mx-auto mb-4" />
              <h3 className="text-2xl font-bold font-serif text-primary-dark mb-2">
                Passion
              </h3>
              <p className="text-text-light">
                Every creation is infused with our love for the art of baking.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
              <Star className="w-12 h-12 text-primary-brown mx-auto mb-4" />
              <h3 className="text-2xl font-bold font-serif text-primary-dark mb-2">
                Quality
              </h3>
              <p className="text-text-light">
                We use only the finest, freshest ingredients to ensure
                exceptional taste.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
              <Cake className="w-12 h-12 text-primary-brown mx-auto mb-4" />
              <h3 className="text-2xl font-bold font-serif text-primary-dark mb-2">
                Creativity
              </h3>
              <p className="text-text-light">
                We delight in designing unique and beautiful desserts for every
                occasion.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
              <Users className="w-12 h-12 text-primary-brown mx-auto mb-4" />
              <h3 className="text-2xl font-bold font-serif text-primary-dark mb-2">
                Community
              </h3>
              <p className="text-text-light">
                We are honored to be a part of our customers&apos; joyful
                moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Founder Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/founder-kishan.jpg" // Replace with a photo of the founder
                alt="Kishan, Founder of Sugar-o-logy"
                fill
                style={{ objectFit: "cover", objectPosition: "center" }}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary-dark mb-6">
                Meet Kishan
              </h2>
              <div className="prose prose-lg max-w-none text-text-dark leading-loose">
                <p>
                  The heart and soul behind Sugar-o-logy, Kishan turned his
                  lifelong passion for baking into a profession. With a keen eye
                  for detail and a palate for perfection, he personally oversees
                  the creation of every dessert that leaves our kitchen.
                </p>
                <p>
                  &quot;For me, baking is more than just a job—it&apos;s a way
                  to connect with people and share happiness. I&apos;m thrilled
                  to share my creations with you and hope they bring as much joy
                  to your home as they do to mine.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-primary-cream/40 to-primary-cream/60 py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 font-serif text-primary-dark">
            Ready to Taste the Magic?
          </h2>
          <p className="text-lg mb-8 text-text-dark leading-relaxed">
            Browse our collection of handcrafted desserts and find your next
            favorite treat.
          </p>
          <Link
            href="/products"
            className="px-10 py-4 bg-primary-dark text-gray font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Explore Our Products
          </Link>
        </div>
      </section>
    </div>
  );
}
