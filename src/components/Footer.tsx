import Link from "next/link";
import { Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <Facebook size={24} />,
      href: "https://facebook.com",
    },
    {
      name: "Instagram",
      icon: <Instagram size={24} />,
      href: "https://instagram.com",
    },
    {
      name: "Twitter",
      icon: <Twitter size={24} />,
      href: "https://twitter.com",
    },
  ];

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About Us", href: "/about" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "FAQ", href: "/contact#faq" },
        { name: "Custom Orders", href: "/contact" },
      ],
    },
  ];

  const WHATSAPP_NUMBER = "916305245808";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi! I have a question.`;

  return (
    <footer className="bg-primary-cream/40 text-text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold mb-4 text-primary-dark">
              Sugar-o-logy
            </h3>
            <p className="text-text-dark leading-relaxed">
              Handcrafted desserts made with love to create unforgettable
              moments.
            </p>
            <div className="mt-6">
              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary-dark text-gray font-semibold rounded-full hover:bg-primary-brown transition-colors"
              >
                <MessageCircle size={18} />
                <span>Chat with us</span>
              </Link>
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-lg mb-4 tracking-wider uppercase text-primary-dark">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-dark hover:text-primary-brown hover:underline transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Media Section */}
          <div>
            <h4 className="font-bold text-lg mb-4 tracking-wider uppercase text-primary-dark">
              Follow Us
            </h4>
            <p className="text-text-dark mb-4">
              Stay updated with our latest creations.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-dark hover:text-primary-brown transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-brown/20 pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-text-dark">
            &copy; {new Date().getFullYear()} Sugar-o-logy. All Rights Reserved.
          </p>
            <p className="text-sm text-text-dark mt-4 md:mt-0">
            Designed and developed by{" "}
            <a
              href="https://csedge.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary-brown"
            >
              CSEdge
            </a>
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
