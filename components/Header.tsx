'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Package, Home } from 'lucide-react';

/**
 * Header dengan Navigation
 * Menampilkan logo, nama aplikasi, dan tombol navigasi
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container-main flex justify-between items-center py-4">
        {/* Logo & Title */}
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span className="text-blue-600 font-bold">₹</span>
          </div>
          <span>KASIR</span>
        </Link>

        {/* Navigation Menu - Desktop */}
        <nav className="hidden md:flex gap-8">
          <Link
            href="/"
            className="hover:bg-blue-700 px-3 py-2 rounded transition flex items-center gap-2"
          >
            <Home size={20} />
            Dashboard
          </Link>
          <Link
            href="/products"
            className="hover:bg-blue-700 px-3 py-2 rounded transition flex items-center gap-2"
          >
            <Package size={20} />
            Produk
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-blue-700 rounded transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <nav className="md:hidden bg-blue-700 px-4 py-4 space-y-2">
          <Link
            href="/"
            className="block hover:bg-blue-600 px-3 py-2 rounded transition"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <Link
            href="/products"
            className="block hover:bg-blue-600 px-3 py-2 rounded transition"
            onClick={() => setIsOpen(false)}
          >
            Produk
          </Link>
        </nav>
      )}
    </header>
  );
}
