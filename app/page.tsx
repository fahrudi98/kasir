'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Root Page - Redirect ke Dashboard
 */
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.push('/dashboard');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-blue-700">
      <div className="text-center text-white">
        <div className="text-6xl mb-4">💳</div>
        <h1 className="text-4xl font-bold mb-2">KASIR APP</h1>
        <p className="text-xl opacity-90">Point of Sale Modern</p>
        <p className="text-sm mt-8 opacity-75">Memuat...</p>
      </div>
    </div>
  );
}
