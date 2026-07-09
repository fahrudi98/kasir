# ⚡ QUICK START - Kasir App

Panduan cepat untuk menjalankan aplikasi dalam 5 menit!

## 1️⃣ Instalasi (2 menit)

### Prerequisite Check
```bash
# Pastikan Node.js terinstall
node --version  # Harus v18+
npm --version   # Harus v9+
```

Jika belum install:
- Download dari [nodejs.org](https://nodejs.org)
- Install versi LTS (Long Term Support)

### Install Dependencies
```bash
cd /path/to/kasir
npm install
```

⏳ Tunggu sampai selesai (biasanya 2-3 menit)

---

## 2️⃣ Jalankan Development Server (1 menit)

```bash
npm run dev
```

Output:
```
  ▲ Next.js 15.1.0
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Ready in 1234ms
```

---

## 3️⃣ Buka di Browser

Klik atau copy link: **http://localhost:3000**

Aplikasi siap digunakan! 🎉

---

## 4️⃣ Test Features

✅ Dashboard
- Klik produk untuk tambah ke keranjang

✅ Keranjang
- Lihat item yang ditambahkan
- Ubah quantity dengan +/- buttons

✅ Pembayaran
- Klik tombol BAYAR (warna hijau)
- Input nominal uang
- Lihat kembalian otomatis

✅ Struk
- Klik CETAK untuk print dialog

✅ Manajemen Produk
- Buka menu Produk (top navigation)
- Tambah/Edit/Hapus produk

---

## 5️⃣ Build untuk Production

```bash
npm run build    # Build aplikasi
npm start        # Jalankan production build
```

---

## 🐛 Common Issues & Solutions

### Issue: "npm: command not found"
**Solution:** Install Node.js dari [nodejs.org](https://nodejs.org)

### Issue: Port 3000 sudah digunakan
**Solution:** 
```bash
npm run dev -- -p 3001
# Akses di http://localhost:3001
```

### Issue: Module not found
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Blank page atau error
**Solution:**
```bash
# Clear browser cache
Ctrl+Shift+Delete (Chrome/Firefox)
# atau
Cmd+Shift+Delete (Mac)

# Refresh page
Ctrl+F5 (Force refresh)
```

---

## 📦 What's Included?

✅ Modern UI dengan Tailwind CSS
✅ State management dengan Zustand
✅ TypeScript untuk type safety
✅ Responsive design (mobile, tablet, desktop)
✅ Data persistence dengan LocalStorage
✅ 8 produk default untuk testing

---

## 📝 Sample Data

Produk default yang sudah ada:

| Nama | Harga | Kategori |
|------|-------|----------|
| Kopi Espresso | Rp 15.000 | Minuman |
| Kopi Americano | Rp 12.000 | Minuman |
| Kopi Latte | Rp 18.000 | Minuman |
| Cappuccino | Rp 18.000 | Minuman |
| Teh Hangat | Rp 8.000 | Minuman |
| Brownies | Rp 15.000 | Makanan |
| Croissant | Rp 20.000 | Makanan |
| Donut | Rp 12.000 | Makanan |

---

## 🚀 Next Steps

1. **Customize** - Edit warna, nama, produk di `tailwind.config.ts` dan `lib/store.ts`
2. **Add Features** - Tambah fitur baru di components
3. **Deploy** - Upload ke Vercel (lihat DEPLOYMENT.md)
4. **Database** - Integrate dengan Firebase/Supabase (lihat README.md)

---

## 📚 Helpful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

---

## 🎯 Key Files to Modify

| File | Purpose |
|------|---------|
| `lib/store.ts` | Add/remove/modify produk |
| `tailwind.config.ts` | Ubah warna tema |
| `app/globals.css` | Ubah styling global |
| `components/Header.tsx` | Ubah navigation |

---

**Happy Coding! 🚀**

Pertanyaan? Baca README.md untuk dokumentasi lengkap.
