'use client';

import { useState, useEffect } from 'react';
import { X, Check, Copy, Download, MessageSquare } from 'lucide-react';

const MACOS_DMG_URL =
  'https://ddpfkfwtwnldpodskvzl.supabase.co/storage/v1/object/public/releases/GAUNG_0.2.0_aarch64.dmg';

interface EarlyAccessModalProps {
  isOpen: boolean;
  activeTab: 'early-access' | 'whatsapp';
  onTabChange: (tab: 'early-access' | 'whatsapp') => void;
  onClose: () => void;
}

export default function EarlyAccessModal({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
}: EarlyAccessModalProps) {
  const [email, setEmail] = useState('');
  const [chip, setChip] = useState('Apple M3 / M3 Pro');
  const [workflow, setWorkflow] = useState('Film pendek / naratif vertikal');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard.writeText('GAUNG-EARLY-01');
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gaung-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-panel border border-border rounded-md overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-canvas border-b border-border flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-primary rounded-[2px] inline-block" aria-hidden="true" />
            <h2
              id="gaung-modal-title"
              className="font-display text-sm font-bold text-text-primary tracking-wide"
            >
              GAUNG v0.1 — Akses Awal macOS
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-8 h-8 inline-flex items-center justify-center rounded-sm text-text-secondary hover:text-text-primary hover:bg-elevated transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Tab Switcher */}
        <div className="px-5 pt-4 flex items-center gap-1 border-b border-border bg-panel">
          <button
            type="button"
            onClick={() => onTabChange('early-access')}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'early-access'
                ? 'border-primary text-text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Unduh &amp; Akses Awal
          </button>
          <button
            type="button"
            onClick={() => onTabChange('whatsapp')}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'whatsapp'
                ? 'border-primary text-text-primary'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            Komunitas WhatsApp
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-5">
          {activeTab === 'early-access' ? (
            submitted ? (
              <div className="bg-canvas border border-success/40 rounded-sm p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-success">
                  <Check className="w-4 h-4 shrink-0" />
                  <span className="font-display text-sm font-semibold text-text-primary">
                    Permintaan akses awal tercatat
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Tautan unduhan <span className="font-mono text-text-primary">GAUNG_0.2.0_aarch64.dmg</span> untuk{' '}
                  <span className="text-text-primary">{chip}</span> siap diunduh untuk{' '}
                  <span className="font-mono text-text-primary">{email}</span>.
                </p>
                <div className="bg-elevated border border-border rounded-xs p-2.5 font-mono text-[11px] text-text-secondary flex items-center justify-between gap-2">
                  <span>macOS Apple Silicon (aarch64)</span>
                  <span className="text-success">v0.2.0 Ready</span>
                </div>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <a
                    href={MACOS_DMG_URL}
                    download="GAUNG_0.2.0_aarch64.dmg"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-primary text-on-primary rounded-sm hover:opacity-90"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Unduh .dmg
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="px-4 py-2 text-xs font-medium bg-elevated border border-border text-text-primary rounded-sm hover:bg-hover"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <p className="text-xs text-text-secondary leading-relaxed">
                  Dapatkan build native macOS Apple Silicon (Slice 1) lengkap dengan Mock Mode $0 dan dukungan BYOK lokal.
                </p>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="early-access-email" className="text-xs font-medium text-text-primary">
                    Email
                  </label>
                  <input
                    id="early-access-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="nama@studio.id"
                    className="w-full px-3 py-2 text-sm bg-canvas border border-border rounded-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-focus"
                  />
                  {error && (
                    <span className="text-xs text-error" role="alert">
                      {error}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="mac-chip" className="text-xs font-medium text-text-primary">
                      Perangkat Mac
                    </label>
                    <select
                      id="mac-chip"
                      value={chip}
                      onChange={(e) => setChip(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-canvas border border-border rounded-sm text-text-primary focus:outline-none focus:border-focus"
                    >
                      <option value="Apple M1 / M1 Pro">Apple M1 / M1 Pro</option>
                      <option value="Apple M2 / M2 Max">Apple M2 / M2 Max</option>
                      <option value="Apple M3 / M3 Pro">Apple M3 / M3 Pro</option>
                      <option value="Apple M4 / M4 Max">Apple M4 / M4 Max</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="workflow-type" className="text-xs font-medium text-text-primary">
                      Fokus Produksi
                    </label>
                    <select
                      id="workflow-type"
                      value={workflow}
                      onChange={(e) => setWorkflow(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-canvas border border-border rounded-sm text-text-primary focus:outline-none focus:border-focus"
                    >
                      <option value="Film pendek / naratif vertikal">Film pendek / 9:16</option>
                      <option value="Iklan produk & brand">Iklan produk &amp; brand</option>
                      <option value="Eksperimen R&D / storyboard">R&amp;D / storyboard</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                  <a
                    href={MACOS_DMG_URL}
                    download="GAUNG_0.2.0_aarch64.dmg"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary hover:underline"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    Unduh langsung v0.2.0 (ARM64)
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-primary text-on-primary border border-primary rounded-sm hover:opacity-90 transition-opacity"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Kirim Permintaan Build
                  </button>
                </div>
              </form>
            )
          ) : (
            <div className="flex flex-col gap-4">
              <div className="bg-canvas border border-border rounded-sm p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-text-primary">
                  <MessageSquare className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span className="font-display text-sm font-semibold">
                    Grup Rilis &amp; Umpan Balik Kreator
                  </span>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Diskusikan alur @mention, uji build mingguan Apple Silicon, dan bagikan proyek film pendek dari Mock Mode langsung dengan tim GAUNG.
                </p>
              </div>

              <div className="bg-elevated border border-border rounded-sm p-3 flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="font-mono text-[11px] text-text-secondary">
                    Kode Akses Batch 01
                  </span>
                  <span className="font-mono text-sm font-semibold text-text-primary">
                    GAUNG-EARLY-01
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyInvite}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-canvas border border-border rounded-sm text-text-primary hover:bg-hover transition-colors"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Salin Kode
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
