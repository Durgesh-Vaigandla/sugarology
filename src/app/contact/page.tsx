import { Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Contact Us | Sugar-o-logy",
  description:
    "Get in touch with Sugar-o-logy for custom orders, inquiries, or feedback. We're here to help make your moments sweeter.",
};

const contactDetails = [
  {
    icon: <MessageCircle className="w-8 h-8 text-primary-dark" />,
    title: "WhatsApp (Preferred)",
    value: "6305245808",
    href: "https://wa.me/916305245808",
    cta: "Chat with Us",
  },
  {
    icon: <Mail className="w-8 h-8 text-primary-dark" />,
    title: "Email Address",
    value: "kskishan77@gmail.com",
    href: "mailto:kskishan77@gmail.com",
    cta: "Send an Email",
  },
  {
    icon: <MapPin className="w-8 h-8 text-primary-dark" />,
    title: "Our Location",
    value: "Santhosh Nagar Colony, Jawahar Nagar, Balaji Nagar, Hyderabad",
    href: "https://www.google.com/maps/search/?api=1&query=Santhosh+Nagar+Colony,+Jawahar+Nagar,+Balaji+Nagar,+Hyderabad",
    cta: "View on Map",
  },
];

export default function ContactPage() {
  const WHATSAPP_NUMBER = "916305245808";
  const prefilledMessage =
    "Hi Sugar-o-logy! I'd like to make an inquiry about an order.";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    prefilledMessage
  )}`;

  return (
    <div className="bg-background text-text-dark">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-cream/30 to-primary-cream/60 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif text-primary-dark">
            Get in Touch
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-text-dark max-w-3xl mx-auto leading-relaxed">
            We&apos;d love to hear from you! Whether it&apos;s for a custom
            order, a question, or just to say hello.
          </p>
          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-primary-dark text-gray font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Chat on WhatsApp
          </Link>
        </div>
      </section>

      {/* Contact Details Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {contactDetails.map((detail) => (
              <div
                key={detail.title}
                className="bg-white p-8 rounded-2xl shadow-lg border border-primary-cream/50 flex flex-col items-center"
              >
                <div className="mb-4">{detail.icon}</div>
                <h3 className="text-2xl font-bold font-serif text-primary-dark mb-2">
                  {detail.title}
                </h3>
                <p className="text-text-light mb-4 flex-grow">{detail.value}</p>
                <Link
                  href={detail.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary-brown hover:underline"
                >
                  {detail.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-primary-cream/20">
        <div className="w-full h-[500px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.258872658251!2d78.5394123148772!3d17.4474459880427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb997a7d383c21%3A0x8854a8a7b4433c6!2sSanthosh%20Nagar%20Colony%2C%20Jawahar%20Nagar%2C%20Balaji%20Nagar%2C%20Secunderabad%2C%20Telangana%20500087!5e0!3m2!1sen!2sin!4v1662800000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sugar-o-logy Location"
          ></iframe>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary-dark mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-text-light">
              Quick answers to common questions.
            </p>
          </div>
          <div className="space-y-6">
            <details className="bg-white p-6 rounded-xl shadow-md border border-primary-cream/50 group">
              <summary className="font-semibold text-lg text-primary-dark cursor-pointer list-none flex justify-between items-center">
                How do I place a custom order?
                <span className="transform transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="mt-4 text-text-light">
                The best way to place a custom order is to chat with us directly
                on WhatsApp! We can discuss your design, flavors, and pricing to
                create the perfect dessert for your event.
              </div>
            </details>
            <details className="bg-white p-6 rounded-xl shadow-md border border-primary-cream/50 group">
              <summary className="font-semibold text-lg text-primary-dark cursor-pointer list-none flex justify-between items-center">
                What is your delivery area?
                <span className="transform transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="mt-4 text-text-light">
                We currently offer personal delivery within the greater
                Hyderabad area. Contact us with your address to confirm if you
                are within our delivery zone and to get a delivery quote.
              </div>
            </details>
            <details className="bg-white p-6 rounded-xl shadow-md border border-primary-cream/50 group">
              <summary className="font-semibold text-lg text-primary-dark cursor-pointer list-none flex justify-between items-center">
                How much notice do you need for orders?
                <span className="transform transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="mt-4 text-text-light">
                Since all our desserts are made fresh, we typically require
                24-48 hours notice. For larger or more complex custom orders, we
                recommend reaching out at least a week in advance.
              </div>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
