'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LinkCard } from '@/components/link-card';

interface LinkItem {
  id: string;
  name: string;
  url: string;
  icon: string;
}

interface Config {
  title: string;
  links: LinkItem[];
}

export default function HomePage() {
  const [config, setConfig] = useState<Config | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAdminHint, setShowAdminHint] = useState(false);

  useEffect(() => {
    fetchConfig();
    
    // Listen for Ctrl+Shift+A (or Cmd+Shift+A on Mac)
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        setShowAdminHint(true);
        // Auto-hide after 10 seconds
        setTimeout(() => setShowAdminHint(false), 10000);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  async function fetchConfig() {
    try {
      const response = await fetch('/api/config');
      if (response.ok) {
        const data = await response.json();
        setConfig(data);
      }
    } catch (error) {
      console.error('Failed to fetch config:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-2xl font-bold">Loading...</div>
      </main>
    );
  }

  if (!config) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Error</h1>
          <p className="text-lg mb-8">Failed to load configuration</p>
          <p className="text-sm opacity-50">Press Ctrl+Shift+A to access admin</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Hidden Admin Button */}
        {showAdminHint && (
          <div className="fixed top-4 right-4 z-50 animate-in fade-in duration-300">
            <Link
              href="/admin"
              className="px-4 py-2 bg-primary text-primary-foreground border-2 border-primary font-bold hover:bg-secondary hover:border-secondary transition-all text-sm"
            >
              Admin Panel
            </Link>
          </div>
        )}

        {/* Header */}
        <div className="mb-12 border-b-4 border-foreground pb-8">
          <div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">
              {config.title}
            </h1>
            <p className="text-lg font-bold opacity-70">Homelab Services</p>
          </div>
        </div>

        {/* Links Grid */}
        {config.links.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.links.map((link) => (
              <LinkCard
                key={link.id}
                name={link.name}
                url={link.url}
                icon={link.icon}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-4 border-foreground bg-card">
            <h2 className="text-2xl font-bold mb-4">No services configured</h2>
            <p className="text-lg opacity-70">
              Press Ctrl+Shift+A to access the admin panel
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
