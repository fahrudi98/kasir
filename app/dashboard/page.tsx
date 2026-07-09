'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ProductGrid from './components/ProductGrid';
import ShoppingCart from './components/ShoppingCart';
import PaymentModal from './components/PaymentModal';
import ReceiptModal from './components/ReceiptModal';
import { useStore } from '@/lib/store';
import { Transaction } from '@/lib/types';
import { CreditCard, CheckCircle } from 'lucide-react';

/**
 * Dashboard Kasir - Halaman Utama
 * Menampilkan grid produk, keranjang belanja, dan fitur pembayaran
 */
export default function DashboardPage() {
  const { cart, getCartTotal } = useStore();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(
    null
  );

  const handlePaymentSuccess = () => {
    // Ambil transaksi terakhir dari store
    const transactions = useStore.getState().getTransactionHistory();
    if (transactions.length > 0) {
      setLastTransaction(transactions[transactions.length - 1]);
      setIsReceiptOpen(true);
    }
  };

  return (
    <>
      <Header />

      <main className="container-main py-8">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Kasir</h1>
          <p className="text-gray-600">
            Kelola penjualan produk dengan mudah
          </p>
        </div>

        {/* Layout: Grid + Cart (Desktop), Stack (Mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Product Section - 3 columns */}
          <div className="lg:col-span-3">
            <ProductGrid />
          </div>

          {/* Cart Section - 1 column, sticky di desktop */}
          <div className="lg:col-span-1 h-fit lg:sticky lg:top-24">
            <ShoppingCart />

            {/* Checkout Button */}
            {cart.length > 0 && (
              <button
                onClick={() => setIsPaymentOpen(true)}
                className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 text-lg"
              >
                <CreditCard size={20} />
                Bayar (Rp {getCartTotal().toLocaleString('id-ID')})
              </button>
            )}
          </div>
        </div>

        {/* Success Notification */}
        {isReceiptOpen && (
          <div className="fixed bottom-4 right-4 bg-green-600 text-white p-4 rounded-lg shadow-lg flex items-center gap-2 z-40">
            <CheckCircle size={20} />
            Transaksi berhasil!
          </div>
        )}
      </main>

      {/* Modals */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <ReceiptModal
        isOpen={isReceiptOpen}
        transaction={lastTransaction}
        onClose={() => setIsReceiptOpen(false)}
      />
    </>
  );
}
