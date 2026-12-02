'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Play, Check } from 'lucide-react';
import Navbar from './Navbar';
import HeroStudioMockup from './HeroStudioMockup';
import ShowcaseScreens from './ShowcaseScreens';
import ModelStrip from './ModelStrip';
import FaqAccordion from './FaqAccordion';
import EarlyAccessModal from './EarlyAccessModal';

const MACOS_DMG_URL =
  'https://ddpfkfwtwnldpodskvzl.supabase.co/storage/v1/object/public/releases/GAUNG_0.2.0_aarch64.dmg';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Tulis & bentuk aset',
    description:
      'Chat cerita, ekstrak karakter dan lokasi jadi aset bervisual konsisten.',
  },
  {
    num: '02',
    title: 'Sambungkan dengan @mention',
    description:
      'Tulis @Jaka di @WarungKopi; GAUNG mengganti handle jadi prompt detail + gambar acuan.',
  },
  {
    num: '03',
    title: 'Render berantai',
    description:
      'Antrean klip 8/15 detik; last frame klip pertama jadi frame awal klip berikutnya.',
  },
  {
    num: '04',
    title: 'Rakit & export',
    description:
      'Trim, BGM dengan ducking, export 1080×1920 lewat VideoToolbox.',
  },
];

const CORE_FEATURES = [
  {
    title: 'Local-first',
    description: 'project.json, aset, klip, dan export tinggal di ~/Movies/GaungStudio/.',
  },
  {
    title: 'BYOK multi-model',
    description: 'LLM, image, dan video bisa ditukar per tugas; katalog model bisa diedit.',
  },
  {
    title: 'Konsisten lewat @mention',
    description: 'Handle jadi prompt + referensi gambar, bukan tempel manual.',
  },
  {
    title: 'Klip berantai',
    description: 'Kontinuitas visual dari last_frame.png, bukan tebak-tebakan.',
  },
  {
    title: 'Antrean transparan',
    description:
      'Status per klip: queued, rendering, extracting frame, mixing, done/failed.',
  },
  {
    title: 'Audio 3 lapis',
    description: 'Audio native klip, voiceover, dan BGM dengan auto-ducking.',
  },
  {
    title: 'Export hardware',
    description: 'H.264 VideoToolbox, 1080×1920 30/60 fps, siap unggah.',
  },
  {
    title: 'Mock mode $0',
    description: 'Seluruh alur bisa diuji tanpa satu pun kredit API.',
  },
];

const SEPARATE_TABS = [
  { tool: 'Chat', file: 'Tab 01 · Naskah.txt' },
  { tool: 'Image', file: 'Tab 02 · Download/img.png' },
  { tool: 'Video', file: 'Tab 03 · Upload ulang frame' },
  { tool: 'Voice', file: 'Tab 04 · Audio terpisah' },
  { tool: 'Editor', file: 'Tab 05 · Rakit manual' },
];

export default function GaungLandingClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'early-access' | 'whatsapp'>('early-access');

  const openModal = (tab: 'early-access' | 'whatsapp' = 'early-access') => {
    setModalTab(tab);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-canvas text-text-primary flex flex-col">
      {/* 1. TOP NAV (Fixed 64px) */}
      <Navbar onOpenModal={openModal} />

      <main className="flex-1">
        {/* 2. HERO (Two columns, 1440 wide, faint 1px grid) */}
        <section id="top" className="studio-grid-bg border-b border-border py-12 sm:py-16 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 xl:grid-cols-[480px_1fr] gap-8 xl:gap-10 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-4"
            >
              <span className="font-mono text-[11px] font-medium text-text-secondary">
                v0.1 · macOS · local-first
              </span>

              <h1 className="font-display text-[36px] sm:text-[42px] leading-[1.1] font-bold tracking-tight text-text-primary text-balance">
                Dari ide ke film, dalam satu jendela.
              </h1>

              <p className="text-[15px] text-text-secondary leading-relaxed max-w-prose">
                GAUNG menyatukan naskah, aset karakter, render video AI, dan timeline di Mac kamu. Mulai dari mock mode gratis — tanpa biaya API.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={MACOS_DMG_URL}
                  download="GAUNG_0.2.0_aarch64.dmg"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary border border-primary rounded-sm text-xs font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Unduh untuk macOS</span>
                </a>

                <a
                  href="#alur"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-elevated border border-border rounded-sm text-xs font-medium text-text-primary hover:bg-hover transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Play className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>Lihat alur 2 menit</span>
                </a>
              </div>

              <span className="font-mono text-[11px] text-text-secondary pt-1">
                Apple Silicon · FFmpeg hardware · proyek tetap di disk
              </span>
            </motion.div>

            {/* Right Column: Interactive 4-Zone App Window */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <HeroStudioMockup />
            </motion.div>
          </div>
        </section>

        {/* 3. TRUST STRIP */}
        <section className="bg-panel border-b border-border px-4 sm:px-6 py-3.5">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-text-secondary">
            <span>Proyek &amp; media di disk lokal</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>BYOK — bawa kunci sendiri</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Export h264_videotoolbox</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Mock mode $0</span>
          </div>
        </section>

        {/* 4. PROBLEM SECTION — "Lima tab, satu cerita" */}
        <section className="bg-canvas border-b border-border py-16 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-[11px] font-medium text-text-secondary uppercase tracking-wider">
                Masalah
              </span>
              <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-text-primary">
                Lima tab, satu cerita
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed">
                Riset, aset, render, dan rakit biasanya tersebar di lima tool. GAUNG menyatukannya tanpa memindahkan file secara manual.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Left: Sekarang (5 separate windows) */}
              <div className="bg-panel border border-border rounded-sm p-5 flex flex-col gap-4">
                <span className="font-mono text-[11px] font-medium text-text-secondary uppercase">
                  sekarang
                </span>
                <div className="flex flex-col gap-2.5">
                  {SEPARATE_TABS.map((row) => (
                    <div key={row.tool} className="flex items-center gap-3">
                      <span className="w-20 sm:w-24 px-2.5 py-1.5 bg-elevated border border-border rounded-[2px] font-mono text-[11px] text-text-primary text-center shrink-0">
                        {row.tool}
                      </span>
                      <div className="flex-1 h-0 border-t border-border" />
                      <span className="px-2.5 py-1.5 bg-canvas border border-border rounded-[2px] font-mono text-[11px] text-text-secondary truncate">
                        {row.file}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Dengan GAUNG (1 unified window) */}
              <div className="bg-panel border border-focus rounded-sm p-5 flex flex-col gap-4">
                <span className="font-mono text-[11px] font-medium text-on-primary-container bg-primary-container border border-primary px-2 py-0.5 rounded-[2px] self-start">
                  dengan GAUNG
                </span>
                <div className="flex-1 bg-canvas border border-border rounded-sm p-4 flex flex-col justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="bg-elevated border border-border rounded-[2px] p-3 flex flex-col gap-1">
                      <span className="font-mono text-[11px] font-medium text-text-primary">
                        Chat + Vault
                      </span>
                      <span className="text-[11px] text-text-secondary">
                        @Jaka · @WarungKopi
                      </span>
                    </div>
                    <div className="bg-elevated border border-focus rounded-[2px] p-3 flex flex-col gap-1">
                      <span className="font-mono text-[11px] font-medium text-text-primary">
                        Composer
                      </span>
                      <span className="text-[11px] text-text-secondary">
                        Prompt + Native Audio
                      </span>
                    </div>
                    <div className="bg-elevated border border-border rounded-[2px] p-3 flex flex-col gap-1">
                      <span className="font-mono text-[11px] font-medium text-text-primary">
                        Render Queue
                      </span>
                      <span className="text-[11px] text-success">
                        Chained 8s/15s
                      </span>
                    </div>
                  </div>
                  <div className="bg-panel border border-border rounded-[2px] p-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-text-primary">
                      Timeline V1 + A1 BGM Ducking
                    </span>
                    <span className="font-mono text-[11px] text-success">
                      h264_videotoolbox
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. HOW IT WORKS (4 steps horizontal, numbered mono 01–04) */}
        <section id="alur" className="bg-panel border-b border-border py-16 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-medium text-text-secondary uppercase tracking-wider">
                Alur Kerja
              </span>
              <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-text-primary">
                Empat langkah dari naskah ke export
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WORKFLOW_STEPS.map((step) => (
                <article
                  key={step.num}
                  className="bg-canvas border border-border rounded-sm p-4 flex flex-col gap-2.5"
                >
                  <span className="font-mono text-[11px] font-medium text-on-primary-container bg-primary-container border border-primary px-1.5 py-0.5 rounded-[2px] self-start tabular-nums">
                    {step.num}
                  </span>
                  <h3 className="font-display text-sm font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FEATURE GRID (8 cards, 4x2) */}
        <section id="fitur" className="bg-canvas border-b border-border py-16 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] font-medium text-text-secondary uppercase tracking-wider">
                Kemampuan Inti
              </span>
              <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-text-primary">
                Dibangun untuk produksi harian
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CORE_FEATURES.map((feat) => (
                <article
                  key={feat.title}
                  className="bg-panel border border-border rounded-sm p-4 flex flex-col gap-1.5"
                >
                  <h3 className="font-display text-sm font-semibold text-text-primary">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {feat.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SCREEN SHOWCASE (Alternating rows, interactive workstation views) */}
        <ShowcaseScreens />

        {/* 8. MODEL STRIP */}
        <ModelStrip />

        {/* 9. PRIVACY SECTION */}
        <section id="privasi" className="bg-panel border-b border-border py-16 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] font-medium text-text-secondary uppercase tracking-wider">
                Privasi &amp; Kepemilikan
              </span>
              <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-text-primary text-balance">
                Kunci API dan proyekmu tidak kami simpan.
              </h2>
              <p className="text-sm text-text-secondary max-w-prose leading-relaxed">
                GAUNG tidak punya server. Semua file ada di Mac kamu; kunci provider disimpan lokal dan hanya dikirim ke endpoint yang kamu pilih.
              </p>
            </div>

            <div className="bg-canvas border border-border rounded-sm p-5 font-mono text-[13px] text-text-primary overflow-x-auto">
              <pre className="whitespace-pre leading-relaxed">{`~/Movies/GaungStudio/{project}/
├── project.json
├── assets/
│   ├── jaka_portrait.jpg
│   └── warung_kopi_set.jpg
├── clips/
│   ├── clip_01.mp4
│   └── last_frame.png
└── exports/
    └── noir_jakarta_9x16.mp4`}</pre>
            </div>
          </div>
        </section>

        {/* 10. STATUS / EARLY ACCESS BAND */}
        <section id="akses-awal" className="bg-canvas border-b border-border py-12 px-4 sm:px-6">
          <div className="max-w-[1440px] mx-auto bg-panel border border-border rounded-sm p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <span className="font-mono text-xs font-medium text-text-primary">
                v0.1 · Slice 1 selesai
              </span>
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-text-secondary">
                <span className="inline-flex items-center gap-1.5 text-success">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> mock pipeline
                </span>
                <span className="inline-flex items-center gap-1.5 text-success">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> chained clips
                </span>
                <span className="inline-flex items-center gap-1.5 text-success">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" /> timeline + export
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openModal('early-access')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary border border-primary rounded-sm text-xs font-semibold hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0"
            >
              Minta Akses Awal
            </button>
          </div>
        </section>

        {/* 11. FAQ (Accordion, 5 items) */}
        <FaqAccordion />
      </main>

      {/* 12. FOOTER CTA */}
      <footer className="bg-canvas py-14 px-4 sm:px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-10">
          <div className="pb-8 border-b border-border flex flex-wrap items-center justify-between gap-6">
            <h2 className="font-display text-[32px] sm:text-[40px] leading-[1.1] font-bold tracking-tight text-text-primary">
              Mulai dari satu ide.
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={MACOS_DMG_URL}
                download="GAUNG_0.2.0_aarch64.dmg"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary border border-primary rounded-sm text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Unduh untuk macOS</span>
              </a>
              <button
                type="button"
                onClick={() => openModal('whatsapp')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-elevated border border-border rounded-sm text-xs font-medium text-text-primary hover:bg-hover transition-colors whitespace-nowrap shrink-0"
              >
                Gabung WhatsApp
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="flex flex-col gap-1.5 col-span-2 sm:col-span-1">
              <span className="font-display text-sm font-bold tracking-wider text-text-primary">
                GAUNG
              </span>
              <span className="font-mono text-[11px] text-text-secondary">
                Local-first AI video workstation
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-wider">
                Produk
              </span>
              <a href="#fitur" className="text-text-secondary hover:text-text-primary transition-colors">
                Fitur
              </a>
              <a href="#alur" className="text-text-secondary hover:text-text-primary transition-colors">
                Alur
              </a>
              <a href="#model" className="text-text-secondary hover:text-text-primary transition-colors">
                Model
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-wider">
                Pengembang
              </span>
              <a href="#privasi" className="text-text-secondary hover:text-text-primary transition-colors">
                Arsitektur Lokal
              </a>
              <a href="#akses-awal" className="text-text-secondary hover:text-text-primary transition-colors">
                Akses Awal v0.1
              </a>
              <a href="#faq" className="text-text-secondary hover:text-text-primary transition-colors">
                FAQ Teknis
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold text-text-primary uppercase tracking-wider">
                Legal
              </span>
              <a href="#privasi" className="text-text-secondary hover:text-text-primary transition-colors">
                Ketentuan
              </a>
              <a href="#privasi" className="text-text-secondary hover:text-text-primary transition-colors">
                Kebijakan Lokal
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11px] text-text-secondary">
              Local-first macOS studio · label AI wajib saat posting
            </span>
            <span className="font-mono text-[11px] text-text-secondary">
              © 2026 GAUNG Studio
            </span>
          </div>
        </div>
      </footer>

      <EarlyAccessModal
        isOpen={modalOpen}
        activeTab={modalTab}
        onTabChange={setModalTab}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
