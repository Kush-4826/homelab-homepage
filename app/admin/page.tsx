'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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

export default function AdminPage() {
  const router = useRouter();
  const [config, setConfig] = useState<Config | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ name: '', url: '', icon: '' });

  useEffect(() => {
    const token = sessionStorage.getItem('admin_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }
    fetchConfig();
  }, [router]);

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

  async function saveConfig(updatedConfig: Config) {
    setSaving(true);
    try {
      const token = sessionStorage.getItem('admin_token');
      const response = await fetch('/api/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updatedConfig),
      });

      if (response.ok) {
        setConfig(updatedConfig);
        alert('Configuration saved successfully!');
      } else {
        alert('Failed to save configuration');
      }
    } catch (error) {
      console.error('Failed to save:', error);
      alert('Error saving configuration');
    } finally {
      setSaving(false);
    }
  }

  function handleAddLink() {
    if (!config) return;
    const newLink: LinkItem = {
      id: Date.now().toString(),
      name: 'New Service',
      url: 'https://example.com',
      icon: '🔗',
    };
    setConfig({ ...config, links: [...config.links, newLink] });
  }

  function handleDeleteLink(id: string) {
    if (!config) return;
    if (confirm('Delete this service?')) {
      setConfig({
        ...config,
        links: config.links.filter((link) => link.id !== id),
      });
    }
  }

  function handleStartEdit(link: LinkItem) {
    setEditingId(link.id);
    setEditForm({ name: link.name, url: link.url, icon: link.icon });
  }

  function handleSaveEdit() {
    if (!config || !editingId) return;
    const updatedLinks = config.links.map((link) =>
      link.id === editingId
        ? { ...link, ...editForm }
        : link
    );
    setConfig({ ...config, links: updatedLinks });
    setEditingId(null);
  }

  function handleMoveUp(index: number) {
    if (index === 0 || !config) return;
    const newLinks = [...config.links];
    [newLinks[index - 1], newLinks[index]] = [newLinks[index], newLinks[index - 1]];
    setConfig({ ...config, links: newLinks });
  }

  function handleMoveDown(index: number) {
    if (index === config!.links.length - 1 || !config) return;
    const newLinks = [...config.links];
    [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
    setConfig({ ...config, links: newLinks });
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
      <main className="min-h-screen bg-background p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Error</h1>
          <p className="text-lg mb-8">Failed to load configuration</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-8 md:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 border-b-4 border-foreground pb-8 flex items-center justify-between">
          <div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-2">
              Admin Panel
            </h1>
            <p className="text-lg font-bold opacity-70">Manage your homelab services</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                sessionStorage.removeItem('admin_token');
                router.push('/');
              }}
              className="px-6 py-3 bg-card text-foreground border-2 border-foreground font-bold hover:bg-secondary transition-all active:scale-95"
            >
              Logout
            </button>
            <Link
              href="/"
              className="px-6 py-3 bg-primary text-primary-foreground border-2 border-primary font-bold hover:bg-secondary hover:border-secondary transition-all active:scale-95"
            >
              Home
            </Link>
          </div>
        </div>

        {/* Title Editor */}
        <div className="mb-8 p-6 border-4 border-foreground bg-card">
          <label className="block text-sm font-bold mb-3">Site Title</label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => setConfig({ ...config, title: e.target.value })}
            className="w-full px-4 py-3 border-2 border-foreground bg-background text-foreground font-bold mb-4"
          />
        </div>

        {/* Links List */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Services</h2>
            <button
              onClick={handleAddLink}
              className="px-6 py-3 bg-primary text-primary-foreground border-2 border-primary font-bold hover:bg-secondary hover:border-secondary transition-all active:scale-95"
            >
              Add Service
            </button>
          </div>

          <div className="space-y-4">
            {config.links.map((link, index) => (
              <div
                key={link.id}
                className="p-6 border-4 border-foreground bg-card"
              >
                {editingId === link.id ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-bold mb-2">
                          Icon
                        </label>
                        <input
                          type="text"
                          value={editForm.icon}
                          onChange={(e) =>
                            setEditForm({ ...editForm, icon: e.target.value })
                          }
                          className="w-full px-4 py-3 border-2 border-foreground bg-background text-foreground text-2xl text-center font-bold"
                          maxLength={2}
                        />
                      </div>
                      <div className="md:col-span-1">
                        <label className="block text-sm font-bold mb-2">
                          Name
                        </label>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, name: e.target.value })
                          }
                          className="w-full px-4 py-3 border-2 border-foreground bg-background text-foreground font-bold"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-bold mb-2">
                          URL
                        </label>
                        <input
                          type="text"
                          value={editForm.url}
                          onChange={(e) =>
                            setEditForm({ ...editForm, url: e.target.value })
                          }
                          className="w-full px-4 py-3 border-2 border-foreground bg-background text-foreground font-bold font-mono text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleSaveEdit}
                        className="px-4 py-2 bg-primary text-primary-foreground border-2 border-primary font-bold hover:bg-secondary hover:border-secondary transition-all"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-4 py-2 bg-card text-foreground border-2 border-foreground font-bold hover:bg-secondary transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{link.icon}</div>
                      <div>
                        <h3 className="text-lg font-bold">{link.name}</h3>
                        <p className="text-sm font-mono opacity-70 break-all">
                          {link.url}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        className="px-3 py-2 bg-card border-2 border-foreground font-bold hover:bg-secondary transition-all disabled:opacity-50"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => handleMoveDown(index)}
                        disabled={index === config.links.length - 1}
                        className="px-3 py-2 bg-card border-2 border-foreground font-bold hover:bg-secondary transition-all disabled:opacity-50"
                      >
                        ↓
                      </button>
                      <button
                        onClick={() => handleStartEdit(link)}
                        className="px-3 py-2 bg-primary text-primary-foreground border-2 border-primary font-bold hover:bg-secondary hover:border-secondary transition-all"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteLink(link.id)}
                        className="px-3 py-2 bg-destructive text-destructive-foreground border-2 border-destructive font-bold hover:opacity-80 transition-all"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-4">
          <button
            onClick={() => saveConfig(config)}
            disabled={saving}
            className="px-8 py-4 bg-primary text-primary-foreground border-4 border-primary font-bold text-lg hover:bg-secondary hover:border-secondary transition-all active:scale-95 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-4 bg-card text-foreground border-4 border-foreground font-bold text-lg hover:bg-secondary transition-all active:scale-95"
          >
            Discard Changes
          </button>
        </div>
      </div>
    </main>
  );
}
