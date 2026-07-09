# 💳 KASIR - Aplikasi Point of Sale Modern

Aplikasi Kasir (POS) modern yang dibangun dengan **Next.js**, **TypeScript**, dan **Tailwind CSS**. Aplikasi ini siap pakai tanpa memerlukan setup backend atau database yang rumit - semua data disimpan di **LocalStorage**.

## ✨ Fitur Utama

- ✅ **Dashboard Kasir** - Tampilan grid produk yang responsif
- ✅ **Keranjang Belanja** - Tambah/kurang item, kalkulasi harga otomatis
- ✅ **Sistem Pembayaran** - Input nominal, perhitungan kembalian real-time
- ✅ **Manajemen Produk** - CRUD lengkap (Tambah, Edit, Hapus)
- ✅ **Cetak Struk** - Struk digital dengan opsi print via browser
- ✅ **Riwayat Transaksi** - Semua transaksi tersimpan otomatis
- ✅ **Responsive Design** - Optimal untuk desktop, tablet, dan mobile
- ✅ **Dark Mode Ready** - UI modern dengan Tailwind CSS

## 🚀 Teknologi yang Digunakan

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand + LocalStorage
- **Icons**: Lucide React

## 📋 Prasyarat

- Node.js 18+ (download dari [nodejs.org](https://nodejs.org))
- npm atau yarn

## 💾 Instalasi Lokal

### 1. Clone atau Download Project

```bash
# Clone dari git (jika menggunakan git)
git clone <repository-url>
cd kasir

# Atau gunakan folder yang sudah ada
cd /path/to/kasir
```

### 2. Install Dependencies

```bash
npm install
# atau menggunakan yarn
yarn install
```

Perintah ini akan menginstall semua dependencies yang diperlukan:
- next
- react
- zustand
- tailwindcss
- dan lainnya

### 3. Jalankan Development Server

```bash
npm run dev
# atau
yarn dev
```

Server akan berjalan di: **http://localhost:3000**

Buka browser dan akses aplikasi. Aplikasi akan otomatis reload jika ada perubahan kode.

## 📱 Cara Menggunakan Aplikasi

### 1. Dashboard Kasir

Halaman utama untuk melakukan transaksi:

1. **Pilih Produk** - Klik produk dari grid untuk menambahkan ke keranjang
2. **Atur Quantity** - Gunakan tombol +/- di keranjang untuk mengatur jumlah
3. **Lihat Perhitungan** - Subtotal, pajak, dan total otomatis terhitung
4. **Lakukan Pembayaran** - Klik tombol "BAYAR" untuk membuka modal pembayaran

### 2. Modal Pembayaran

1. **Pilih Metode Pembayaran** - Tunai, Kartu, atau Digital
2. **Masukkan Jumlah** - Ketik nominal uang yang diberikan
3. **Lihat Kembalian** - Kembalian otomatis terhitung
4. **Konfirmasi Pembayaran** - Klik "BAYAR" untuk menyelesaikan transaksi

### 3. Cetak Struk

Setelah pembayaran berhasil:

1. Modal struk akan terbuka otomatis
2. Klik tombol **"CETAK"** untuk membuka print dialog
3. Pilih printer atau "Simpan sebagai PDF"
4. Struk akan diformat dengan rapi untuk dicetak

### 4. Manajemen Produk

Halaman untuk mengelola daftar produk:

1. **Tambah Produk** - Klik tombol "Tambah Produk"
2. **Isi Form** - Nama, harga, kategori, stok
3. **Edit Produk** - Klik ikon pensil di tabel
4. **Hapus Produk** - Klik ikon trash untuk menghapus
5. **Cari Produk** - Gunakan search bar untuk mencari

## 📁 Struktur Folder

```
kasir/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page (redirect ke dashboard)
│   ├── globals.css              # Global styles
│   ├── dashboard/
│   │   ├── page.tsx             # Dashboard Kasir
│   │   └── components/
│   │       ├── ProductGrid.tsx  # Grid produk
│   │       ├── ShoppingCart.tsx # Keranjang belanja
│   │       ├── PaymentModal.tsx # Modal pembayaran
│   │       └── ReceiptModal.tsx # Modal struk
│   └── products/
│       └── page.tsx             # Manajemen produk
├── lib/
│   ├── store.ts                 # Zustand store
│   ├── types.ts                 # TypeScript types
│   └── utils.ts                 # Helper functions
├── components/
│   └── Header.tsx               # Navigation header
├── public/                      # Static assets
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.ts          # Tailwind config
├── next.config.ts              # Next.js config
├── postcss.config.js           # PostCSS config
└── README.md                   # Documentation
```

## 🔧 Build dan Deploy

### Build untuk Production

```bash
npm run build
npm run start
```

### Deploy ke Vercel (Recommended)

Vercel adalah platform hosting terbaik untuk Next.js apps. Deploy sangat mudah:

#### Cara 1: Deploy via GitHub (Recommended)

1. **Push code ke GitHub**

```bash
git init
git add .
git commit -m "Initial commit - Kasir App"
git remote add origin https://github.com/yourusername/kasir.git
git push -u origin main
```

2. **Buka [vercel.com](https://vercel.com)**
   - Sign in dengan GitHub account
   - Klik "New Project"
   - Pilih repository "kasir"
   - Klik "Import"

3. **Konfigurasi Environment Variables** (jika diperlukan)
   - Biasanya tidak ada yang perlu dikonfigurasi
   - Klik "Deploy"

4. **Selesai!** 🎉
   - Aplikasi akan live di: `https://kasir-xxxxx.vercel.app`

#### Cara 2: Deploy via Vercel CLI

1. **Install Vercel CLI**

```bash
npm i -g vercel
```

2. **Login ke Vercel**

```bash
vercel login
```

3. **Deploy**

```bash
vercel
```

Ikuti instruksi yang muncul di terminal.

#### Cara 3: Deploy via Docker (Advanced)

1. **Buat Dockerfile**

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. **Build Docker image**

```bash
docker build -t kasir-app .
```

3. **Run container**

```bash
docker run -p 3000:3000 kasir-app
```

## 📊 Kalkulasi Pajak dan Harga

- **Pajak Default**: 10% dari subtotal
- **Subtotal**: Jumlah semua item (harga × qty)
- **Total**: Subtotal + Pajak
- **Kembalian**: Uang diterima - Total

Contoh:
```
2x Kopi Espresso (15.000) = 30.000
1x Croissant (20.000)      = 20.000
─────────────────────────
Subtotal                    = 50.000
Pajak (10%)                 = 5.000
─────────────────────────
Total                       = 55.000

Uang diterima              = 60.000
Kembalian                  = 5.000
```

## 💾 Penyimpanan Data

Semua data disimpan di **LocalStorage** browser:

```
- Produk: Tersimpan dan persisten
- Transaksi: Tersimpan dan persisten
- Keranjang: Kosong saat refresh (sengaja)
```

Jika ingin pindah ke database sungguhan (Firebase, Supabase, PostgreSQL), Anda bisa menambahkan API routes di folder `app/api/`.

## 🔐 Security Notes

- Aplikasi ini adalah demo/prototype
- Untuk production, tambahkan:
  - Authentication (NextAuth.js)
  - Server-side validation
  - Database backend
  - HTTPS/SSL
  - Rate limiting
  - Input sanitization

## 📝 Customization

### Mengubah Warna Tema

Edit file `tailwind.config.ts`:

```ts
colors: {
  primary: '#2563eb',      // Warna biru primary
  secondary: '#64748b',    // Warna abu-abu secondary
  success: '#10b981',      // Warna hijau untuk sukses
  danger: '#ef4444',       // Warna merah untuk error
}
```

### Menambah Kategori Produk Baru

Edit di `lib/store.ts` dalam initial products atau gunakan form di halaman produk.

### Mengubah Persentase Pajak

Edit file `lib/utils.ts`, fungsi `calculateTax()`:

```ts
export const calculateTax = (amount: number, taxRate: number = 10): number => {
  // Ubah 10 ke persentase yang diinginkan
  return Math.round((amount * 10) / 100);
};
```

## 🐛 Troubleshooting

### Port 3000 sudah digunakan

```bash
npm run dev -- -p 3001
```

### Error: "Cannot find module 'zustand'"

```bash
npm install zustand
```

### LocalStorage tidak bekerja

- Pastikan browser memungkinkan LocalStorage
- Coba mode Incognito/Private browse
- Bersihkan browser cache

### Build error saat deploy

```bash
npm cache clean --force
npm install
npm run build
```

## 📞 Support & Kontribusi

Jika ada pertanyaan atau issue:

1. Check dokumentasi di folder `docs/`
2. Lihat contoh di `examples/`
3. Buat issue di GitHub
4. Kontribusi dengan pull request

## 📄 License

Aplikasi ini bebas digunakan untuk keperluan komersial maupun pribadi.

## 🎓 Belajar Lebih Lanjut

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)

---

**Dibuat dengan ❤️ untuk developer Indonesia**

Versi: 1.0.0
Last Updated: 2024
