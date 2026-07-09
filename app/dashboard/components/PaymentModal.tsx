'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';
import { formatPrice, calculateChange } from '@/lib/utils';
import { X } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

/**
 * PaymentModal Component
 * Modal untuk input pembayaran dan hitung kembalian
 */
export default function PaymentModal({
  isOpen,
  onClose,
  onPaymentSuccess,
}: PaymentModalProps) {
  const { cart, getCartTotal, clearCart, addTransaction } = useStore();
  const [paymentAmount, setPaymentAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<
    'cash' | 'card' | 'digital'
  >('cash');

  const total = getCartTotal();
  const change = calculateChange(
    parseFloat(paymentAmount) || 0,
    total
  );
  const isPaymentValid = parseFloat(paymentAmount) >= total;

  // Reset form saat modal ditutup
  useEffect(() => {
    if (!isOpen) {
      setPaymentAmount('');
      setPaymentMethod('cash');
    }
  }, [isOpen]);

  const handlePayment = () => {
    if (!isPaymentValid) {
      alert('Uang yang diberikan tidak cukup!');
      return;
    }

    // Buat transaksi
    const transaction = {
      id: `TRX-${Date.now()}`,
      items: cart,
      subtotal: cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
      tax: total - cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      total,
      paymentAmount: parseFloat(paymentAmount),
      change,
      timestamp: new Date(),
      paymentMethod,
    };

    addTransaction(transaction);
    clearCart();
    onPaymentSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex justify-between items-center bg-blue-600 text-white p-6 rounded-t-lg">
          <h2 className="text-xl font-bold">Pembayaran</h2>
          <button
            onClick={onClose}
            className="hover:bg-blue-700 p-1 rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Total */}
          <div className="bg-blue-50 p-4 rounded-lg border-2 border-blue-200">
            <p className="text-gray-600 mb-1">Total yang harus dibayar:</p>
            <p className="text-3xl font-bold text-blue-600">
              {formatPrice(total)}
            </p>
          </div>

          {/* Metode Pembayaran */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Metode Pembayaran:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['cash', 'card', 'digital'] as const).map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2 px-3 rounded-lg font-medium transition ${
                    paymentMethod === method
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {method === 'cash'
                    ? 'Tunai'
                    : method === 'card'
                      ? 'Kartu'
                      : 'Digital'}
                </button>
              ))}
            </div>
          </div>

          {/* Input Pembayaran */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Jumlah Uang Diterima:
            </label>
            <input
              type="number"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              placeholder="Masukkan jumlah"
              className="input-field"
              min="0"
            />
          </div>

          {/* Kembalian */}
          {paymentAmount && (
            <div
              className={`p-4 rounded-lg text-center ${
                isPaymentValid
                  ? 'bg-green-50 border-2 border-green-200'
                  : 'bg-red-50 border-2 border-red-200'
              }`}
            >
              <p className="text-sm text-gray-600 mb-1">Kembalian:</p>
              <p
                className={`text-2xl font-bold ${
                  isPaymentValid ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {formatPrice(change)}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t bg-gray-50 rounded-b-lg">
          <button
            onClick={onClose}
            className="flex-1 btn-secondary"
          >
            Batalkan
          </button>
          <button
            onClick={handlePayment}
            disabled={!isPaymentValid}
            className={`flex-1 font-bold py-2 px-4 rounded-lg transition ${
              isPaymentValid
                ? 'bg-green-600 hover:bg-green-700 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Bayar
          </button>
        </div>
      </div>
    </div>
  );
}
