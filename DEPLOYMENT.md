# 🚀 DEPLOYMENT GUIDE - Kasir App

Panduan lengkap untuk deploy aplikasi Kasir ke berbagai platform.

## Quick Deploy

### Deploy ke Vercel (Fastest)

```bash
npm i -g vercel
vercel
```

Aplikasi siap live dalam 1-2 menit!

---

## Detailed Deployment Methods

### 1. Vercel (Recommended)

**Pros:**
- Free tier generous
- Automatic CI/CD
- Serverless functions
- Custom domain support
- Environment variables management

**Steps:**

```bash
# Option A: Via GitHub
1. Push code ke GitHub
2. Import project di vercel.com
3. Click deploy

# Option B: Via CLI
npm i -g vercel
vercel login
vercel
```

**Environment Variables:**
Add di Vercel dashboard jika diperlukan:
```
NEXT_PUBLIC_API_URL=https://kasir-xxx.vercel.app
```

---

### 2. Netlify

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=.next
```

---

### 3. Railway

1. Connect GitHub repo
2. Auto-deploy on push
3. Free tier available

---

### 4. DigitalOcean App Platform

1. Connect GitHub
2. Choose Node.js template
3. Set build command: `npm run build`
4. Set start command: `npm start`

---

### 5. Docker + Any Host

**Build Docker image:**
```bash
docker build -t kasir-app .
docker run -p 3000:3000 kasir-app
```

**Deploy to:**
- AWS ECS
- Google Cloud Run
- Azure Container Instances
- DigitalOcean Container Registry

---

### 6. Traditional VPS (Linux)

```bash
# SSH into VPS
ssh user@your-vps-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone & setup
git clone <your-repo>
cd kasir
npm install
npm run build

# Use PM2 for process management
npm i -g pm2
pm2 start "npm start" --name "kasir"
pm2 save
pm2 startup

# Setup Nginx as reverse proxy
sudo apt install nginx
# Configure nginx to forward to localhost:3000
```

**Nginx config** (`/etc/nginx/sites-available/default`):
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable HTTPS with Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Production Checklist

- [ ] Environment variables configured
- [ ] Build test: `npm run build`
- [ ] Start test: `npm start`
- [ ] HTTPS/SSL enabled
- [ ] Database backup strategy (if added)
- [ ] Monitoring setup
- [ ] Error tracking (Sentry, etc.)
- [ ] Performance monitoring
- [ ] Automated backups
- [ ] Disaster recovery plan

---

## Performance Optimization

### 1. Enable Image Optimization

```tsx
// In components
import Image from 'next/image';

<Image
  src="/product.jpg"
  alt="Product"
  width={300}
  height={300}
  priority
/>
```

### 2. Code Splitting

Next.js does this automatically, but optimize with:

```tsx
import dynamic from 'next/dynamic';

const PaymentModal = dynamic(
  () => import('./PaymentModal'),
  { loading: () => <p>Loading...</p> }
);
```

### 3. Add Security Headers

In `next.config.ts`:
```ts
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
      ],
    },
  ];
}
```

---

## Monitoring & Analytics

### 1. Vercel Analytics (Built-in)

Automatically enabled on Vercel

### 2. Google Analytics

```bash
npm install @react-ga/react-ga
```

### 3. Sentry (Error Tracking)

```bash
npm install @sentry/nextjs
```

---

## Database Migration (Future)

When ready to move from LocalStorage to real database:

### Option A: Firebase

```bash
npm install firebase
```

### Option B: Supabase (PostgreSQL)

```bash
npm install @supabase/supabase-js
```

### Option C: MongoDB

```bash
npm install mongoose
```

---

## Cost Estimation

| Platform | Tier | Monthly Cost |
|----------|------|--------------|
| Vercel | Free | $0 |
| Vercel | Pro | $20+ |
| Railway | Free | $0 |
| DigitalOcean | App Platform | $12+ |
| DigitalOcean | VPS | $5+ |

---

## Rollback Procedure

### Vercel
- Click deployment in dashboard
- Select previous deployment
- Click "Redeploy"

### Git
```bash
git revert <commit-hash>
git push
```

---

## Support

For deployment issues:
1. Check platform's documentation
2. Review application logs
3. Check environment variables
4. Verify Node.js version compatibility
5. Clear build cache and retry

---

Last Updated: 2024
