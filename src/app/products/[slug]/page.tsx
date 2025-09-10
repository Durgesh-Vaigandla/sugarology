import { Metadata } from "next";
import { products } from "@/data/products";
import ProductPageClient from "./ProductPageClient";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    return {
      title: "Product Not Found | Sugar-o-logy",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | Sugar-o-logy - Handcrafted Desserts`,
    description: product.description,
    keywords: `${product.name}, ${product.category}, desserts, sugar-o-logy, handcrafted, bakery`,
    openGraph: {
      title: `${product.name} | Sugar-o-logy`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: product.name,
        },
      ],
    },
  };
}

// Generate static paths for all products
export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  return <ProductPageClient slug={resolvedParams.slug} />;
}
