import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary-dark mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-text-dark mb-4">
          Page Not Found
        </h2>
        <p className="text-text-light mb-8">
          Oops! The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-primary-dark text-white font-semibold rounded-full hover:bg-primary-brown transition-colors duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
