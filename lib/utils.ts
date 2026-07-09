// Utility functions untuk aplikasi kasir

/**
 * Format harga ke format Rupiah
 * @param price - Harga dalam angka
 * @returns String harga dengan format Rp
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
};

/**
 * Generate ID unik untuk produk atau transaksi
 * @returns String ID unik
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Hitung pajak (default 10%)
 * @param amount - Jumlah yang akan dipajak
 * @param taxRate - Persentase pajak (default 10)
 * @returns Jumlah pajak
 */
export const calculateTax = (amount: number, taxRate: number = 10): number => {
  return Math.round((amount * taxRate) / 100);
};

/**
 * Format tanggal ke format lokal Indonesia
 * @param date - Tanggal yang akan diformat
 * @returns String tanggal terformat
 */
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Validasi input harga
 * @param price - Harga yang akan divalidasi
 * @returns Boolean apakah harga valid
 */
export const isValidPrice = (price: number): boolean => {
  return typeof price === 'number' && price > 0 && isFinite(price);
};

/**
 * Hitung kembalian
 * @param paymentAmount - Jumlah uang yang diberikan
 * @param totalAmount - Jumlah yang harus dibayar
 * @returns Jumlah kembalian
 */
export const calculateChange = (
  paymentAmount: number,
  totalAmount: number
): number => {
  const change = paymentAmount - totalAmount;
  return change >= 0 ? change : 0;
};
