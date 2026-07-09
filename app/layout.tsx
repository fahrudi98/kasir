import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kasir - Point of Sale App',
  description: 'Aplikasi Kasir Modern dengan Next.js dan Tailwind CSS',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
