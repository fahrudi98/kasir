'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, Transaction, StoreState } from './types';
import { generateId, calculateTax } from './utils';

/**
 * Zustand Store untuk aplikasi kasir
 * Menggunakan middleware persist untuk menyimpan data ke localStorage
 */
export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // ==================== PRODUCTS ====================
      products: [
        // Data produk default
        {
          id: '1',
          name: 'Kopi Espresso',
          price: 15000,
          category: 'Minuman',
          stock: 50,
        },
        {
          id: '2',
          name: 'Kopi Americano',
          price: 12000,
          category: 'Minuman',
          stock: 50,
        },
        {
          id: '3',
          name: 'Kopi Latte',
          price: 18000,
          category: 'Minuman',
          stock: 50,
        },
        {
          id: '4',
          name: 'Cappuccino',
          price: 18000,
          category: 'Minuman',
          stock: 50,
        },
        {
          id: '5',
          name: 'Teh Hangat',
          price: 8000,
          category: 'Minuman',
          stock: 50,
        },
        {
          id: '6',
          name: 'Brownies',
          price: 15000,
          category: 'Makanan',
          stock: 30,
        },
        {
          id: '7',
          name: 'Croissant',
          price: 20000,
          category: 'Makanan',
          stock: 30,
        },
        {
          id: '8',
          name: 'Donut',
          price: 12000,
          category: 'Makanan',
          stock: 40,
        },
      ],

      // Tambah produk baru
      addProduct: (product: Product) =>
        set((state) => ({
          products: [...state.products, product],
        })),

      // Update produk
      updateProduct: (id: string, updates: Partial<Product>) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),

      // Hapus produk
      deleteProduct: (id: string) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),

      // Cari produk berdasarkan ID
      getProductById: (id: string) => {
        return get().products.find((p) => p.id === id);
      },

      // ==================== SHOPPING CART ====================
      cart: [],

      // Tambah ke keranjang
      addToCart: (product: Product) =>
        set((state) => {
          const existingItem = state.cart.find((item) => item.product.id === product.id);

          if (existingItem) {
            // Jika produk sudah ada di keranjang, tambah quantity
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          } else {
            // Jika produk baru, tambahkan ke keranjang
            return {
              cart: [
                ...state.cart,
                {
                  id: generateId(),
                  product,
                  quantity: 1,
                },
              ],
            };
          }
        }),

      // Hapus dari keranjang
      removeFromCart: (productId: string) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        })),

      // Update quantity item di keranjang
      updateCartItemQuantity: (productId: string, quantity: number) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            )
            .filter((item) => item.quantity > 0),
        })),

      // Kosongkan keranjang
      clearCart: () => set({ cart: [] }),

      // Hitung subtotal (harga tanpa pajak)
      getCartSubtotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      // Hitung pajak
      getCartTax: () => {
        const subtotal = get().getCartSubtotal();
        return calculateTax(subtotal, 10); // Pajak 10%
      },

      // Hitung total (subtotal + pajak)
      getCartTotal: () => {
        const subtotal = get().getCartSubtotal();
        const tax = get().getCartTax();
        return subtotal + tax;
      },

      // ==================== TRANSACTIONS ====================
      transactions: [],

      // Tambah transaksi (untuk history)
      addTransaction: (transaction: Transaction) =>
        set((state) => ({
          transactions: [...state.transactions, transaction],
        })),

      // Ambil history transaksi
      getTransactionHistory: () => {
        return get().transactions;
      },
    }),

    {
      name: 'kasir-store', // Nama storage di localStorage
      // Opsi untuk menyimpan hanya data tertentu
      partialize: (state) => ({
        products: state.products,
        transactions: state.transactions,
        // cart tidak disimpan ke localStorage agar kosong saat refresh
      }),
    }
  )
);
