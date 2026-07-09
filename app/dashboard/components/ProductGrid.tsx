'use client';

import { useStore } from '@/lib/store';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart as CartIcon } from 'lucide-react';

/**
 * ProductGrid Component
 * Menampilkan daftar produk dalam bentuk grid yang bisa diklik untuk ditambahkan ke keranjang
 */
export default function ProductGrid() {
  const { products, addToCart } = useStore();

  // Group produk berdasarkan kategori
  const categories = Array.from(
    new Set(products.map((p) => p.category))
  );

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  return (
    <div className="space-y-8">
      {categories.map((category) => (
        <div key={category}>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {category}
          </h2>

          {/* Grid Produk */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products
              .filter((product) => product.category === category)
              .map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden cursor-pointer"
                  onClick={() => handleAddToCart(product)}
                >
                  {/* Gambar Placeholder */}
                  <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-4xl">
                    ☕
                  </div>

                  {/* Info Produk */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-blue-600 font-bold text-lg mt-2">
                      {formatPrice(product.price)}
                    </p>

                    {/* Tombol Tambah */}
                    <button className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition flex items-center justify-center gap-2">
                      <CartIcon size={18} />
                      Tambah
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}

      {/* Jika tidak ada produk */}
      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            Tidak ada produk. Silakan tambahkan produk terlebih dahulu.
          </p>
        </div>
      )}
    </div>
  );
}
