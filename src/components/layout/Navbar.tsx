import Image from "next/image";
import Link from "next/link";

import Container from "./Container";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Industries", href: "/industries" },
  { name: "Applications", href: "/applications" },
  { name: "Downloads", href: "/downloads" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <Container>
        <nav className="flex h-24 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logos/adofil-logo.png"
              alt="ADOfil UK"
              width={240}
              height={70}
              priority
              className="h-auto w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-10 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[15px] font-medium text-gray-700 transition-colors duration-200 hover:text-[#3A5B7A]"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden rounded-xl bg-[#3A5B7A] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#2E4A63] lg:inline-flex"
          >
            Request Quote
          </Link>

          {/* Mobile Menu Button (Temporary) */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 lg:hidden"
            aria-label="Open menu"
          >
            ☰
          </button>
        </nav>
      </Container>
    </header>
  );
}