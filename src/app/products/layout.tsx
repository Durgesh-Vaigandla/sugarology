import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Sugar-o-logy - Handcrafted Desserts",
  description:
    "Discover our complete collection of handcrafted desserts, brownies, cookies, cakes, and classic desserts. Each creation is made with love and designed to create unforgettable moments.",
  keywords:
    "desserts, brownies, cookies, cakes, handcrafted, sugar-o-logy, bakery, custom orders",
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
