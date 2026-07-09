'use client';

import { Transaction } from '@/lib/types';
import { formatPrice, formatDate } from '@/lib/utils';
import { X, Printer } from 'lucide-react';

interface ReceiptModalProps {
  isOpen: boolean;
  transaction: Transaction | null;
  onClose: () => void;
}

/**
 * ReceiptModal Component
 * Menampilkan struk digital dan opsi cetak
 */
export default function ReceiptModal({
  isOpen,
  transaction,
  onClose,
}: ReceiptModalProps) {
  if (!isOpen || !transaction) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex justify-between items-center bg-green-600 text-white p-6 rounded-t-lg no-print">
          <h2 className="text-xl font-bold">Struk Transaksi</h2>
          <button
            onClick={onClose}
            className="hover:bg-green-700 p-1 rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-96 overflow-y-auto" id="receipt">
          {/* Receipt Header */}
          <div className="text-center border-b pb-4">
            <h1 className="text-2xl font-bold text-gray-800">KASIR APP</h1>
            <p className="text-sm text-gray-600">Modern Point of Sale</p>
            <p className="text-xs text-gray-500 mt-2">
              {formatDate(transaction.timestamp)}
            </p>
          </div>

          {/* Items */}
          <div className="space-y-2">
            <div className="border-b pb-2">
              <div className="flex justify-between text-xs font-semibold text-gray-600 mb-2">
                <span>Item</span>
                <span>Qty</span>
                <span>Harga</span>
              </div>
            </div>

            {transaction.items.map((item) => (
              <div key={item.id} className="border-b pb-2">
                <div className="text-sm font-semibold text-gray-800">
                  {item.product.name}
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>
                    {formatPrice(item.product.price)} x {item.quantity}
                  </span>
                  <span>{formatPrice(item.product.price * item.quantity)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-2 border-t pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">{formatPrice(transaction.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Pajak:</span>
              <span className="font-semibold">{formatPrice(transaction.tax)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold bg-blue-50 p-2 rounded border-2 border-blue-200">
              <span className="text-gray-800">Total:</span>
              <span className="text-blue-600">{formatPrice(transaction.total)}</span>
            </div>
          </div>

          {/* Payment Info */}
          <div className="space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Metode:</span>
              <span className="font-semibold capitalize">
                {transaction.paymentMethod === 'cash'
                  ? 'Tunai'
                  : transaction.paymentMethod === 'card'
                    ? 'Kartu'
                    : 'Digital'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Dibayar:</span>
              <span className="font-semibold">
                {formatPrice(transaction.paymentAmount)}
              </span>
            </div>
            <div className="flex justify-between bg-green-50 p-2 rounded border-2 border-green-200">
              <span className="text-green-900 font-semibold">Kembalian:</span>
              <span className="text-green-600 font-bold">
                {formatPrice(transaction.change)}
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-gray-500 border-t pt-4">
            <p>Terima kasih telah berbelanja!</p>
            <p>ID Transaksi: {transaction.id}</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 p-6 border-t bg-gray-50 rounded-b-lg no-print">
          <button
            onClick={handlePrint}
            className="flex-1 btn-primary flex items-center justify-center gap-2"
          >
            <Printer size={18} />
            Cetak
          </button>
          <button onClick={onClose} className="flex-1 btn-secondary">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
