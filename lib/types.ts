// Tipe data untuk Produk
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
  stock?: number;
}

// Tipe data untuk Item di Keranjang
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

// Tipe data untuk Transaksi
export interface Transaction {
  id: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentAmount: number;
  change: number;
  timestamp: Date;
  paymentMethod: 'cash' | 'card' | 'digital';
}

// Tipe data untuk State Store
export interface StoreState {
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductById: (id: string) => Product | undefined;

  // Shopping Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartItemQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartSubtotal: () => number;
  getCartTax: () => number;

  // Transactions
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  getTransactionHistory: () => Transaction[];
}
