'use client';
import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { LandingNav } from '../components/landing/LandingNav';
import { LandingHero } from '../components/landing/LandingHero';
import { LandingFeatures } from '../components/landing/LandingFeatures';
import { LandingFooter } from '../components/landing/LandingFooter';

export default function Home() {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!loading && isAuthenticated) {
      router.push('/Dashboard');
    }
  }, [isAuthenticated, loading, router]);

  if (loading || !mounted) return null;
  if (isAuthenticated) return null;

  return (
    <main className="relative min-h-screen bg-surface">
      <LandingNav />
      <LandingHero />
      <LandingFeatures />
      <LandingFooter />
    </main>
  );
}
