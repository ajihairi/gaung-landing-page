'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

interface ProviderInfo {
  id: string;
  name: string;
  status: 'aktif' | 'menyusul';
  detail: string;
}

const PROVIDERS: ProviderInfo[] = [
  {
    id: 'mock',
    name: 'Mock (aktif)',
    status: 'aktif',
    detail: 'Berjalan penuh di Slice 1 — generate aset, antrean klip berantai, dan export FFmpeg dengan biaya $0.',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    status: 'menyusul',
    detail: 'Adapter LLM lokal/BYOK untuk penulisan naskah dan pemecahan prompt adegan.',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    status: 'menyusul',
    detail: 'Pembuatan storyboard multimodal, konsistensi deskripsi @mention, dan generasi gambar acuan.',
  },
  {
    id: 'veo',
    name: 'Veo',
    status: 'menyusul',
    detail: 'Render klip video 8 detik dengan dukungan referensi frame awal & audio native.',
  },
  {
    id: 'minimax',
    name: 'MiniMax',
    status: 'menyusul',
    detail: 'Generasi klip berantai dan sinkronisasi dialog untuk adegan naratif.',
  },
  {
    id: 'grok',
    name: 'Grok Imagine Video',
    status: 'menyusul',
    detail: 'Alternatif engine video melalui katalog model yang dapat diedit di Settings (BYOK).',
  },
];

export default function ModelStrip() {
  const [selectedId, setSelectedId] = useState<string>('mock');
  const active = PROVIDERS.find((p) => p.id === selectedId) ?? PROVIDERS[0];

  return (
    <section id="model" className="bg-canvas border-b border-border py-14 px-4 sm:px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-4 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {PROVIDERS.map((provider) => {
            const isSelected = provider.id === selectedId;
            return (
              <button
                key={provider.id}
                type="button"
                onClick={() => setSelectedId(provider.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm font-mono text-[11px] border transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  provider.status === 'aktif'
                    ? isSelected
                      ? 'bg-panel border-success text-text-primary'
                      : 'bg-panel border-success/40 text-text-primary hover:border-success'
                    : isSelected
                    ? 'bg-panel border-focus text-text-primary'
                    : 'bg-panel border-border text-text-secondary hover:text-text-primary hover:border-text-muted'
                }`}
              >
                {provider.status === 'aktif' && (
                  <Check className="w-3 h-3 text-success shrink-0" aria-hidden="true" />
                )}
                {provider.name}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-text-secondary max-w-xl leading-relaxed">
          {active.detail}
        </p>
      </div>
    </section>
  );
}
