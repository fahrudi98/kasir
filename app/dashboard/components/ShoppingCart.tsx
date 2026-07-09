'use client';

import { useStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { Trash2, Plus, Minus } from 'lucide-react';

/**
 * ShoppingCart Component
 * Menampilkan item-item yang ada di keranjang dengan opsi tambah/kurang dan hapus
 */
export default function ShoppingCart() {
  const {
    cart,
    removeFromCart,
    updateCartItemQuantity,
    getCartSubtotal,
    getCartTax,
    getCartTotal,
    clearCart,
  } = useStore();

  const subtotal = getCartSubtotal();
  const tax = getCartTax();
  const total = getCartTotal();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
      {/* Header */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Keranjang</h2>

      {/* List Item */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {cart.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>Keranjang kosong</p>
          </div>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 p-3 rounded-lg flex justify-between items-start gap-3"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800">
                  {item.product.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {formatPrice(item.product.price)} x {item.quantity}
                </p>
                <p className="text-blue-600 font-semibold mt-1">
                  {formatPrice(item.product.price * item.quantity)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-1 bg-white border border-gray-300 rounded">
                <button
                  onClick={() =>
                    updateCartItemQuantity(
                      item.product.id,
                      item.quantity - 1
                    )
                  }
                  className="p-1 hover:bg-gray-100 transition"
                  title="Kurangi"
                >
                  <Minus size={16} className="text-gray-600" />
                </button>
                <span className="px-2 text-center w-8 font-semibold">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateCartItemQuantity(
                      item.product.id,
                      item.quantity + 1
                    )
                  }
                  className="p-1 hover:bg-gray-100 transition"
                  title="Tambah"
                >
                  <Plus size={16} className="text-gray-600" />
                </button>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="p-2 hover:bg-red-100 text-red-600 rounded transition"
                title="Hapus"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Divider */}
      {cart.length > 0 && <div className="border-t my-4"></div>}

      {/* Summary */}
      {cart.length > 0 && (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-semibold">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Pajak (10%):</span>
            <span className="font-semibold">{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between bg-blue-50 p-2 rounded border-2 border-blue-200">
            <span className="text-blue-900 font-bold">Total:</span>
            <span className="text-blue-600 font-bold text-lg">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4">
        <button
          onClick={clearCart}
          disabled={cart.length === 0}
          className="flex-1 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 text-gray-800 font-semibold py-2 rounded-lg transition"
        >
          Bersihkan
        </button>
      </div>
    </div>
  );
}
