# 🛠️ SETUP AWAL - Instalasi dan Konfigurasi

Panduan lengkap untuk setup awal aplikasi Kasir di sistem Anda.

## Step 1: Install Node.js dan npm

### Linux (Ubuntu/Debian)

**Opsi A: Menggunakan apt (Recommended)**

```bash
# Update package list
sudo apt-get update

# Install Node.js (dengan npm bundled)
sudo apt-get install -y nodejs npm

# Verify installation
node --version
npm --version
```

Jika terminal meminta password, ketik password user Anda.

**Opsi B: Menggunakan NodeSource Repository (Latest Version)**

```bash
# Setup NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# Install Node.js
sudo apt-get install -y nodejs

# Verify
node --version
npm --version
```

**Opsi C: Using nvm (Node Version Manager) - No sudo needed**

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reload shell
source ~/.bashrc

# Install Node.js
nvm install 20
nvm use 20

# Verify
node --version
npm --version
```

---

## Step 2: Install Project Dependencies

Setelah Node.js terinstall:

```bash
# Navigate ke project folder
cd /home/rudi/Destop/kasir

# Install semua dependencies
npm install

# Tunggu sampai selesai (biasanya 2-3 menit)
# Output akan terlihat seperti:
# added XXX packages in Xs
```

---

## Step 3: Jalankan Development Server

```bash
# Mulai dev server
npm run dev

# Output:
#   ▲ Next.js 15.1.0
#   - Local:        http://localhost:3000
#   - Environments: .env.local
#
#  ✓ Ready in 1234ms
```

**Buka browser dan akses: http://localhost:3000**

---

## Step 4: Hentikan Server (saat diperlukan)

Tekan di terminal:
```
Ctrl + C
```

---

## Troubleshooting Setup

### Error: "sudo: no password entry"

Jika diminta password dan tidak bisa input:

**Solusi:** Coba tanpa sudo terlebih dahulu:

```bash
apt-get update
apt-get install -y nodejs npm
```

Jika tidak berhasil, gunakan nvm (tidak perlu sudo).

### Error: "npm: command not found"

```bash
# Pastikan Node.js terinstall
which node
which npm

# Jika tidak ada output, install ulang Node.js
```

### Error: "Permission denied"

Jika ada error permission saat `npm install`:

```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'

# Add ke PATH
export PATH=~/.npm-global/bin:$PATH

# Add ke ~/.bashrc untuk permanent
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Try install again
npm install
```

### Error: "EACCES: permission denied"

```bash
# Option 1: Fix npm permissions globally
sudo npm install -g npm@latest

# Option 2: Use nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
```

---

## Verify Installation

```bash
# Check Node.js version (should be v18+)
node -v

# Check npm version (should be v9+)
npm -v

# Check project structure
ls -la /home/rudi/Destop/kasir

# Should show:
# app/
# components/
# lib/
# public/
# node_modules/ (after npm install)
# package.json
# tsconfig.json
# tailwind.config.ts
# next.config.ts
# README.md
# etc.
```

---

## Next Steps

Setelah setup selesai, baca **QUICKSTART.md** untuk panduan cara menggunakan aplikasi.

---

**Stuck? Check troubleshooting section atau baca README.md untuk bantuan lebih lanjut.**
