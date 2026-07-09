'use client';

import Header from '@/components/Header';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import { Product } from '@/lib/types';
import { formatPrice, generateId, isValidPrice } from '@/lib/utils';
import { Trash2, Edit2, Plus, X } from 'lucide-react';

/**
 * Manajemen Produk - Halaman untuk CRUD produk
 * Tambah, edit, hapus, dan kelola stok produk
 */
export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Minuman',
    stock: '10',
  });

  // Filter produk berdasarkan pencarian
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Reset form
  const resetForm = () => {
    setFormData({ name: '', price: '', category: 'Minuman', stock: '10' });
    setEditingId(null);
    setShowForm(false);
  };

  // Edit produk
  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      stock: (product.stock || 10).toString(),
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  // Submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi
    if (!formData.name.trim()) {
      alert('Nama produk tidak boleh kosong');
      return;
    }

    const price = parseFloat(formData.price);
    if (!isValidPrice(price)) {
      alert('Harga harus lebih besar dari 0');
      return;
    }

    const stock = parseInt(formData.stock);
    if (stock < 0) {
      alert('Stok tidak boleh negatif');
      return;
    }

    // Jika edit
    if (editingId) {
      updateProduct(editingId, {
        name: formData.name.trim(),
        price,
        category: formData.category,
        stock,
      });
      alert('Produk berhasil diperbarui');
    } else {
      // Jika tambah baru
      const newProduct: Product = {
        id: generateId(),
        name: formData.name.trim(),
        price,
        category: formData.category,
        stock,
      };
      addProduct(newProduct);
      alert('Produk berhasil ditambahkan');
    }

    resetForm();
  };

  // Delete produk
  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      deleteProduct(id);
    }
  };

  // Get kategori unik
  const categories = Array.from(
    new Set(products.map((p) => p.category))
  );

  return (
    <>
      <Header />

      <main className="container-main py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Manajemen Produk</h1>
            <p className="text-gray-600 mt-2">
              Total: {products.length} produk
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            Tambah Produk
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field"
          />
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
              {/* Header */}
              <div className="flex justify-between items-center bg-blue-600 text-white p-6 rounded-t-lg">
                <h2 className="text-xl font-bold">
                  {editingId ? 'Edit Produk' : 'Tambah Produk Baru'}
                </h2>
                <button
                  onClick={resetForm}
                  className="hover:bg-blue-700 p-1 rounded transition"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Nama Produk */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nama Produk:
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Masukkan nama produk"
                    className="input-field"
                    required
                  />
                </div>

                {/* Harga */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Harga (Rp):
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    placeholder="Masukkan harga"
                    className="input-field"
                    min="0"
                    required
                  />
                </div>

                {/* Kategori */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Kategori:
                  </label>
                  <div className="flex gap-2 mb-2">
                    {['Minuman', 'Makanan', 'Lainnya'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, category: cat })
                        }
                        className={`px-3 py-2 rounded-lg font-medium transition ${
                          formData.category === cat
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="input-field"
                  >
                    {categories.length > 0 && (
                      <>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </>
                    )}
                  </select>
                </div>

                {/* Stok */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Stok:
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({ ...formData, stock: e.target.value })
                    }
                    placeholder="Masukkan stok"
                    className="input-field"
                    min="0"
                    required
                  />
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 btn-secondary"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    {editingId ? 'Perbarui' : 'Tambah'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="card overflow-x-auto">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                {products.length === 0
                  ? 'Belum ada produk. Silakan tambahkan produk terlebih dahulu.'
                  : 'Produk tidak ditemukan.'}
              </p>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Nama Produk
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">
                    Kategori
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">
                    Harga
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">
                    Stok
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="py-3 px-4 text-gray-800 font-medium">
                      {product.name}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-gray-800 font-semibold">
                      {formatPrice(product.price)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={`font-semibold ${
                          product.stock && product.stock > 0
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {product.stock || 0}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-2 hover:bg-blue-100 text-blue-600 rounded transition"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 hover:bg-red-100 text-red-600 rounded transition"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </>
  );
}
