'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    q: 'Apakah butuh GPU?',
    a: 'Tidak. Render berat di API/cloud; Mac hanya menjalankan UI + FFmpeg.',
  },
  {
    q: 'Apakah video saya diunggah?',
    a: 'Tidak. Hanya prompt/gambar yang kamu kirim ke provider yang kamu pilih.',
  },
  {
    q: 'Bisa tanpa API key?',
    a: 'Bisa. Mock mode menghasilkan klip uji dengan biaya $0.',
  },
  {
    q: 'Model apa yang didukung?',
    a: 'Mock sekarang; OpenCode/Gemini/Veo/MiniMax menyusul.',
  },
  {
    q: 'Untuk Windows?',
    a: 'Belum. macOS Apple Silicon dulu.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-panel border-b border-border py-16 px-4 sm:px-6">
      <div className="max-w-[820px] mx-auto flex flex-col gap-5">
        <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-text-primary">
          Pertanyaan umum
        </h2>

        <div className="flex flex-col gap-2">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-canvas border border-border rounded-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left text-sm font-semibold text-text-primary hover:bg-panel/60 transition-colors duration-150"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-text-secondary shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-0.5 text-xs text-text-secondary leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
