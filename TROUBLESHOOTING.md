# 🔧 TROUBLESHOOTING - Kasir App

Panduan lengkap untuk mengatasi masalah umum saat setup, development, atau deployment.

## ⚡ QUICK FIX

Jika ada masalah, coba ini terlebih dahulu:

```bash
# 1. Clear cache dan node_modules
rm -rf node_modules package-lock.json
npm cache clean --force

# 2. Install ulang
npm install

# 3. Restart dev server
npm run dev
```

Jika masih tidak work, lanjut ke section di bawah.

---

## 🔴 COMMON ISSUES

### 1. "npm: command not found"

**Problem:** Terminal tidak menemukan npm command.

**Solutions:**

**Option A: Install Node.js via apt**
```bash
sudo apt-get update
sudo apt-get install -y nodejs npm
```

**Option B: Install via nvm (no sudo needed)**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 20
node --version
npm --version
```

**Option C: Check if already installed**
```bash
which node
which npm
# If output is empty, Node.js not installed
```

---

### 2. "Cannot find module 'zustand'"

**Problem:** Error saat import Zustand di aplikasi.

**Cause:** Dependencies tidak terinstall lengkap.

**Solution:**
```bash
# Install specific package
npm install zustand

# Or reinstall all
rm -rf node_modules
npm install
```

---

### 3. "Port 3000 already in use"

**Problem:** 
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Cause:** Port 3000 sudah dipakai aplikasi lain.

**Solutions:**

**Option A: Kill process yang pakai port 3000**
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Option B: Gunakan port lain**
```bash
npm run dev -- -p 3001
# Akses di http://localhost:3001
```

---

### 4. "Build failed: TypeScript error"

**Problem:**
```
error TS: Cannot find name 'React'
error TS: Property 'X' does not exist on type 'Y'
```

**Cause:** TypeScript configuration atau import error.

**Solutions:**

```bash
# Check tsconfig.json
cat tsconfig.json

# Rebuild TypeScript
npx tsc --noEmit

# Fix imports
# Pastikan semua imports menggunakan path yang benar
import { useStore } from '@/lib/store';
// ✅ Correct
```

---

### 5. "Tailwind CSS tidak bekerja"

**Problem:** Styling tidak muncul atau tidak lengkap.

**Cause:** Tailwind belum di-compile dengan benar.

**Solutions:**

```bash
# Check tailwind.config.ts
cat tailwind.config.ts

# Rebuild CSS
npm run dev

# Clear Next.js cache
rm -rf .next

# Restart dev server
npm run dev
```

**Verify Tailwind config:**
```ts
// tailwind.config.ts harus ada content path
content: [
  './app/**/*.{js,ts,jsx,tsx,mdx}',
  './components/**/*.{js,ts,jsx,tsx,mdx}',
],
```

---

### 6. "Blank page atau loading forever"

**Problem:** 
- Page kosong saat refresh
- Stuck di loading
- Console error

**Cause:** Component error atau infinite loop.

**Solutions:**

```bash
# 1. Check console errors
# Buka DevTools (F12) → Console tab
# Cari red error messages

# 2. Check browser cache
# Ctrl+Shift+Delete → Clear all
# Then refresh (Ctrl+F5)

# 3. Check if Zustand store working
# Di console: 
// import useStore from '@/lib/store'
// useStore.getState()

# 4. Restart dev server
npm run dev

# 5. Check if JavaScript enabled
# Buka DevTools → Settings → check JavaScript enabled
```

---

### 7. "LocalStorage tidak bekerja"

**Problem:** Data tidak tersimpan atau hilang saat refresh.

**Cause:** LocalStorage disabled atau private mode.

**Solutions:**

```bash
# 1. Check browser mode
# Jika Private/Incognito → LocalStorage tidak persist
# Use normal browsing

# 2. Check console errors
# Buka DevTools → Console
# Error tentang QuotaExceededError

# 3. Clear LocalStorage
# DevTools → Application → Clear Storage

# 4. Check browser settings
# Allow localStorage untuk domain ini
```

---

### 8. "npm install stuck atau timeout"

**Problem:**
```
npm ERR! ERR! errno ETIMEDOUT
npm ERR! network request to https://registry.npmjs.org/ failed
```

**Cause:** Network issue atau npm registry slow.

**Solutions:**

```bash
# 1. Increase timeout
npm install --fetch-timeout=120000

# 2. Use different npm registry
npm config set registry https://registry.npmjs.org/

# 3. Clear npm cache
npm cache clean --force

# 4. Retry
npm install

# 5. Use yarn instead
npm install -g yarn
yarn install
```

---

### 9. "CORS or API errors (saat sudah ada backend)"

**Problem:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Cause:** Backend CORS tidak dikonfigurasi.

**Solutions:**

```bash
# 1. Check backend CORS headers
# Backend harus mengirim:
# Access-Control-Allow-Origin: *

# 2. Configure proxy di next.config.ts
async rewrites() {
  return {
    beforeFiles: [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/api/:path*'
      }
    ]
  }
}

# 3. Use CORS package di backend
```

---

### 10. "Component not rendering or showing"

**Problem:** Component tidak muncul di page.

**Cause:** Component error, hidden by CSS, atau tidak di-import.

**Solutions:**

```tsx
// 1. Check if component is imported
import ComponentName from './path/to/component';

// 2. Check if rendered in JSX
export default function Page() {
  return <ComponentName />; // ✅
  return <div>Content</div>; // ❌ Component not rendered
}

// 3. Check CSS hiding it
// DevTools → Elements → check display: none or visibility: hidden

// 4. Check console for error
// DevTools → Console → look for red errors

// 5. Add console.log to debug
console.log('Component mounted');
```

---

## 🟡 PERFORMANCE ISSUES

### App loading slow

**Solutions:**

```bash
# 1. Analyze bundle size
npm install -g webpack-bundle-analyzer

# 2. Check dev server logs
# Look for warnings

# 3. Clear cache
rm -rf .next node_modules

# 4. Update dependencies
npm update
```

### Memory leak or memory usage high

```bash
# 1. Check for uncleared intervals/timeouts
clearInterval(intervalId);
clearTimeout(timeoutId);

# 2. Remove event listeners
element.removeEventListener('event', handler);

# 3. Unsubscribe from stores
const unsubscribe = store.subscribe(...);
// Later: unsubscribe();
```

---

## 🔴 DEPLOYMENT ISSUES

### Vercel deployment fails

```bash
# 1. Check build log in Vercel dashboard
# Settings → Deployments → View build logs

# 2. Build locally first
npm run build

# 3. Check environment variables
# Vercel dashboard → Settings → Environment Variables

# 4. Redeploy manually
# Vercel dashboard → select deployment → redeploy
```

### Application errors in production

```bash
# 1. Check Vercel function logs
# Vercel dashboard → Function logs

# 2. Add error monitoring
npm install @sentry/nextjs

# 3. Check local build
npm run build
npm start
# Test locally before deploying
```

---

## 🧪 TESTING & VERIFICATION

### Verify Installation

```bash
# 1. Check Node.js
node --version  # Should be v18+
npm --version   # Should be v9+

# 2. Check project structure
ls -la /path/to/kasir
# Should show: app/, lib/, components/, package.json, etc.

# 3. Check dependencies
npm list
# Should show: next, react, zustand, etc.

# 4. Check if app starts
npm run dev
# Should show: ✓ Ready in XXms
# Access http://localhost:3000
```

### Verify Features

```bash
# 1. Dashboard loads
# ✅ Should see product grid

# 2. Click product
# ✅ Should add to cart
# ✅ Cart counter should increase

# 3. Open cart
# ✅ Should see item in cart
# ✅ Can adjust quantity

# 4. Pembayaran
# ✅ Can input amount
# ✅ Kembalian auto-calculated

# 5. Struk
# ✅ Receipt modal shows
# ✅ Can print

# 6. Manajemen Produk
# ✅ Can add new product
# ✅ Can edit existing
# ✅ Can delete
```

---

## 📞 WHERE TO GET HELP

### 1. Check Documentation
- README.md - Complete guide
- QUICKSTART.md - Quick 5-min start
- SETUP.md - Installation steps
- ARCHITECTURE.md - How app works
- This file - Troubleshooting

### 2. Check Console Errors
```
DevTools (F12) → Console tab
Look for:
- Red error messages
- Stack traces
- Warning messages
```

### 3. Check Logs
```bash
# Check npm logs
npm install --loglevel verbose

# Check build logs
npm run build -- --debug
```

### 4. Online Resources
- Google the error message
- Stack Overflow
- GitHub Issues
- Next.js Discord
- React Documentation

---

## 🎯 DEBUGGING TIPS

### Add Debug Logs
```tsx
// In component
console.log('Component mounted', props);

// In store actions
addToCart: (product) => {
  console.log('Adding to cart:', product);
  set(state => ({
    cart: [...state.cart, product]
  }));
}
```

### Use DevTools
```
DevTools Shortcuts:
- F12: Open DevTools
- Ctrl+Shift+I: Open DevTools (Alt method)
- Elements tab: Check HTML & CSS
- Console tab: Check JavaScript errors
- Network tab: Check API calls
- Application tab: Check LocalStorage
- Sources tab: Debug JavaScript
```

### Add Temporary Fixes
```tsx
// Temporary workaround
try {
  // Code that might fail
} catch (error) {
  console.error('Error:', error);
  // Handle gracefully
  alert('Something went wrong. Please try again.');
}
```

---

## ✅ CHECKLIST SEBELUM DEPLOY

- [ ] `npm install` complete without errors
- [ ] `npm run dev` works (page loads at localhost:3000)
- [ ] All features tested (add product, checkout, print receipt)
- [ ] No console errors (F12 → Console)
- [ ] Responsive design checked (mobile, tablet, desktop)
- [ ] `npm run build` completes successfully
- [ ] `npm start` works after build
- [ ] Environment variables set (.env.local exists)
- [ ] Git repository initialized (git init)
- [ ] Code committed (git add . && git commit)
- [ ] Ready to push to Vercel

---

## 📝 COMMON SOLUTIONS QUICK REFERENCE

| Problem | Quick Fix |
|---------|-----------|
| npm not found | Install Node.js from nodejs.org |
| Module not found | `npm install [module-name]` |
| Port in use | `npm run dev -- -p 3001` |
| TypeScript error | `npm run dev` to rebuild |
| No styling | `rm .next && npm run dev` |
| Blank page | Clear cache (Ctrl+Shift+Delete) + F5 |
| Build fails | `npm run build --debug` |
| Deploy fails | Check Vercel logs |

---

**Still stuck? Read the relevant documentation file or try the quick fix at the top! 🚀**
