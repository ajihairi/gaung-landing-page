'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Play,
  Pause,
  Send,
  Copy,
  Check,
  KeyRound,
  Sliders,
  Volume2,
  Film,
  FolderOpen,
} from 'lucide-react';
import jakaPortrait from '@/src/assets/images/jaka_portrait_1796192450653.jpg';
import warungKopiSet from '@/src/assets/images/warung_kopi_set_1796192450422.jpg';
import noirRainScene from '@/src/assets/images/noir_rain_scene_1796192450948.jpg';
import jakartaAlley from '@/src/assets/images/jakarta_alley_location_1796192452120.jpg';

export default function ShowcaseScreens() {
  // Screen 01 interactive play state
  const [studioPlaying, setStudioPlaying] = useState(false);

  // Screen 02 Brainstorm chat state
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'user' as const,
      text: 'Buat adegan pembuka noir Jakarta: seorang kurir berteduh di warung kopi saat hujan deras tengah malam.',
    },
    {
      role: 'assistant' as const,
      text: 'Struktur naskah dibuat (3 klip × 8s). Aset diekstrak ke Vault: @Jaka (karakter utama) dan @WarungKopi (set utama).',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Screen 03 Asset Vault filter & copy
  const [vaultFilter, setVaultFilter] = useState<'all' | 'character' | 'location'>('all');
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  // Screen 04 Settings BYOK active provider
  const [activeProvider, setActiveProvider] = useState<string>('Mock');

  // Screen 05 Export state
  const [autoDucking, setAutoDucking] = useState(true);
  const [fps, setFps] = useState<'30 fps' | '60 fps'>('60 fps');
  const [exportProgress, setExportProgress] = useState<number | null>(null);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      {
        role: 'assistant',
        text: 'Scene 02 ditambahkan ke antrean. Referensi @Jaka dan @GangMalam ditautkan otomatis.',
      },
    ]);
    setChatInput('');
  };

  const handleCopyHandle = async (handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
    } catch {
      // Clipboard may be restricted in iframe; still confirm state
    }
    setCopiedHandle(handle);
    setTimeout(() => setCopiedHandle(null), 1600);
  };

  const handleTriggerExport = () => {
    if (exportProgress !== null && exportProgress < 100) return;
    setExportProgress(15);
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev === null) {
          clearInterval(interval);
          return null;
        }
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 25);
      });
    }, 350);
  };

  const vaultAssets = [
    {
      handle: '@Jaka',
      name: 'Jaka Pratama',
      type: 'character' as const,
      meta: 'Karakter · Seed #4419',
      image: jakaPortrait,
      alt: 'Asset @Jaka',
    },
    {
      handle: '@WarungKopi',
      name: 'Warung Kopi Tengah Malam',
      type: 'location' as const,
      meta: 'Lokasi · Tungsten + Hujan',
      image: warungKopiSet,
      alt: 'Asset @WarungKopi',
    },
    {
      handle: '@GangMalam',
      name: 'Gang Kota Tua',
      type: 'location' as const,
      meta: 'Lokasi · Refleksi Neon',
      image: jakartaAlley,
      alt: 'Asset @GangMalam',
    },
  ].filter((item) => vaultFilter === 'all' || item.type === vaultFilter);

  const providers = [
    { name: 'Mock', role: 'LLM + Image + Video', status: 'Aktif ($0)', keyMasked: 'local-mock-engine' },
    { name: 'Google Gemini', role: 'Naskah & Storyboard', status: 'BYOK Lokal', keyMasked: 'AIza••••••••••••••••9xQ' },
    { name: 'Veo', role: 'Video Chained 8s/15s', status: 'BYOK Lokal', keyMasked: 'veo-key-••••••••••••42b' },
    { name: 'MiniMax', role: 'Video & Audio Native', status: 'BYOK Lokal', keyMasked: 'mm-••••••••••••••••71c' },
  ];

  return (
    <section className="bg-panel border-b border-border py-16 px-4 sm:px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] font-medium text-text-secondary uppercase tracking-wider">
            Antarmuka Asli
          </span>
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-tight text-text-primary">
            Lima tampilan utama GAUNG
          </h2>
        </div>

        {/* SCREEN 01 — Studio Workstation */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-center">
          <div className="bg-canvas border border-border rounded-sm overflow-hidden">
            <div className="h-8 bg-panel border-b border-border px-3 flex items-center justify-between">
              <span className="font-mono text-[11px] text-text-secondary">
                Workstation · Noir Jakarta Ep.1
              </span>
              <span className="font-mono text-[11px] text-success tabular-nums">
                1080×1920 · 30fps
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr_160px] min-h-[260px]">
              <div className="bg-panel border-b sm:border-b-0 sm:border-r border-border p-2.5 flex flex-col gap-2">
                <span className="font-mono text-[10px] text-text-muted">VAULT</span>
                <div className="flex items-center gap-2 p-1.5 bg-elevated border border-border rounded-[2px]">
                  <div className="relative w-7 h-7 rounded-[2px] overflow-hidden shrink-0">
                    <Image src={jakaPortrait} alt="@Jaka" fill sizes="28px" referrerPolicy="no-referrer" className="object-cover" />
                  </div>
                  <span className="font-mono text-[11px] text-on-primary-container">@Jaka</span>
                </div>
                <div className="flex items-center gap-2 p-1.5 bg-elevated border border-border rounded-[2px]">
                  <div className="relative w-7 h-7 rounded-[2px] overflow-hidden shrink-0">
                    <Image src={warungKopiSet} alt="@WarungKopi" fill sizes="28px" referrerPolicy="no-referrer" className="object-cover" />
                  </div>
                  <span className="font-mono text-[11px] text-on-primary-container truncate">@WarungKopi</span>
                </div>
              </div>

              <div className="p-3 flex flex-col gap-2.5 justify-between bg-canvas">
                <div className="relative w-full h-44 rounded-[2px] overflow-hidden border border-border bg-panel">
                  <Image
                    src={noirRainScene}
                    alt="GAUNG Studio Workstation live preview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-2.5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStudioPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-2 py-1 bg-canvas/90 border border-border rounded-[2px] font-mono text-[11px] text-text-primary hover:border-focus"
                    >
                      {studioPlaying ? (
                        <Pause className="w-3 h-3 text-primary" aria-hidden="true" />
                      ) : (
                        <Play className="w-3 h-3 text-primary" aria-hidden="true" />
                      )}
                      {studioPlaying ? 'Jeda Preview' : 'Putar Klip #01'}
                    </button>
                    <span className="font-mono text-[11px] text-text-primary tabular-nums">
                      {studioPlaying ? '00:04.12 / 00:08.00' : '00:00.00 / 00:08.00'}
                    </span>
                  </div>
                </div>
                <div className="bg-panel border border-border rounded-[2px] px-2.5 py-1.5 font-mono text-[11px] text-text-secondary truncate">
                  Prompt: <span className="text-on-primary-container">@Jaka</span> di{' '}
                  <span className="text-on-primary-container">@WarungKopi</span> · hujan tengah malam
                </div>
              </div>

              <div className="bg-panel border-t sm:border-t-0 sm:border-l border-border p-2.5 flex flex-col gap-1.5">
                <span className="font-mono text-[10px] text-text-muted">TIMELINE V1/A1</span>
                <div className="p-2 bg-elevated border border-focus rounded-[2px] font-mono text-[11px] text-text-primary">
                  Clip #01 · 8.0s
                </div>
                <div className="p-2 bg-elevated border border-border rounded-[2px] font-mono text-[11px] text-text-secondary">
                  Clip #02 · 8.0s
                </div>
                <div className="mt-auto p-2 bg-canvas border border-border rounded-[2px] font-mono text-[10px] text-success">
                  Audio Ducking: -14dB
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-medium text-text-secondary">
              SCREEN 01
            </span>
            <h3 className="font-display text-xl font-semibold text-text-primary">
              Studio Workstation
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Empat zona, satu proyek. Aset, prompt editor, antrean render berantai, dan timeline V1 + A1 terbuka berdampingan tanpa berpindah jendela.
            </p>
          </div>
        </div>

        {/* SCREEN 02 — Brainstorm Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 items-center">
          <div className="flex flex-col gap-2 order-2 lg:order-1">
            <span className="font-mono text-[11px] font-medium text-text-secondary">
              SCREEN 02
            </span>
            <h3 className="font-display text-xl font-semibold text-text-primary">
              Brainstorm Chat
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Dari ide ke aset lewat satu percakapan. Tulis premis cerita dan biarkan GAUNG memecah adegan sekaligus mengekstrak karakter serta lokasi.
            </p>
          </div>

          <div className="bg-canvas border border-border rounded-sm overflow-hidden order-1 lg:order-2">
            <div className="h-8 bg-panel border-b border-border px-3 flex items-center justify-between">
              <span className="font-mono text-[11px] text-text-secondary">
                Brainstorm · Story to Vault
              </span>
              <span className="font-mono text-[11px] text-text-muted">Mock LLM</span>
            </div>
            <div className="p-3 flex flex-col gap-2.5 min-h-[240px] justify-between">
              <div className="flex flex-col gap-2 max-h-[180px] overflow-y-auto">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-sm border text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-elevated border-border text-text-primary ml-6'
                        : 'bg-panel border-focus/50 text-text-secondary mr-6'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-text-muted block mb-1">
                      {msg.role === 'user' ? 'Sutradara' : 'GAUNG Storyboard'}
                    </span>
                    {msg.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendChat} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  aria-label="Tambah ide adegan di Brainstorm Chat"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tambah adegan baru (mis: Jaka berjalan ke @GangMalam)..."
                  className="flex-1 bg-panel border border-border rounded-sm px-3 py-1.5 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-focus"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-sm text-xs font-semibold hover:opacity-90 shrink-0"
                >
                  <Send className="w-3 h-3" aria-hidden="true" />
                  Kirim
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* SCREEN 03 — Asset Vault */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-center">
          <div className="bg-canvas border border-border rounded-sm overflow-hidden">
            <div className="h-9 bg-panel border-b border-border px-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-text-secondary">
                Asset Vault · Konsistensi @mention
              </span>
              <div className="flex items-center gap-1">
                {(['all', 'character', 'location'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setVaultFilter(tab)}
                    className={`px-2 py-0.5 rounded-[2px] font-mono text-[11px] transition-colors ${
                      vaultFilter === tab
                        ? 'bg-primary text-on-primary font-semibold'
                        : 'bg-elevated text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tab === 'all' ? 'Semua' : tab === 'character' ? 'Karakter' : 'Lokasi'}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {vaultAssets.map((asset) => (
                <div
                  key={asset.handle}
                  className="bg-panel border border-border rounded-sm p-2 flex flex-col gap-2"
                >
                  <div className="relative w-full aspect-[4/3] rounded-[2px] overflow-hidden border border-border bg-elevated">
                    <Image
                      src={asset.image}
                      alt={asset.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-medium text-on-primary-container">
                      {asset.handle}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyHandle(asset.handle)}
                      aria-label={`Salin ${asset.handle}`}
                      className="p-1 rounded-[2px] text-text-secondary hover:text-text-primary hover:bg-elevated"
                    >
                      {copiedHandle === asset.handle ? (
                        <Check className="w-3 h-3 text-success" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                  <span className="text-[11px] text-text-secondary truncate">
                    {asset.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-medium text-text-secondary">
              SCREEN 03
            </span>
            <h3 className="font-display text-xl font-semibold text-text-primary">
              Asset Vault
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Karakter &amp; lokasi dengan @handle dan gambar acuan. Setiap pemanggilan @handle menyisipkan deskripsi visual dan gambar referensi yang konsisten ke generator video.
            </p>
          </div>
        </div>

        {/* SCREEN 04 — Settings (BYOK) */}
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 items-center">
          <div className="flex flex-col gap-2 order-2 lg:order-1">
            <span className="font-mono text-[11px] font-medium text-text-secondary">
              SCREEN 04
            </span>
            <h3 className="font-display text-xl font-semibold text-text-primary">
              Settings (BYOK)
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Kunci dan katalog model, tersimpan lokal. Pilih Mock Mode ($0) atau hubungkan API key milikmu langsung dari disk Mac tanpa server perantara.
            </p>
          </div>

          <div className="bg-canvas border border-border rounded-sm overflow-hidden order-1 lg:order-2">
            <div className="h-8 bg-panel border-b border-border px-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span className="font-mono text-[11px] text-text-secondary">
                  Provider &amp; Katalog Model (Lokal)
                </span>
              </div>
              <span className="font-mono text-[10px] text-text-muted">
                ~/Movies/GaungStudio/config.json
              </span>
            </div>
            <div className="p-3 flex flex-col gap-2">
              {providers.map((p) => {
                const selected = activeProvider === p.name;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setActiveProvider(p.name)}
                    className={`w-full text-left px-3 py-2 rounded-sm border flex items-center justify-between gap-3 transition-colors ${
                      selected
                        ? 'bg-elevated border-focus'
                        : 'bg-panel border-border hover:bg-hover'
                    }`}
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-xs font-medium text-text-primary">
                        {p.name}
                      </span>
                      <span className="text-[11px] text-text-secondary truncate">
                        {p.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline font-mono text-[11px] text-text-muted">
                        {p.keyMasked}
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          selected ? 'text-success' : 'text-text-secondary'
                        }`}
                      >
                        {selected ? 'Dipilih' : p.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* SCREEN 05 — Export & Render */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-center">
          <div className="bg-canvas border border-border rounded-sm overflow-hidden">
            <div className="h-8 bg-panel border-b border-border px-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span className="font-mono text-[11px] text-text-secondary">
                  Export &amp; Audio Mixer · h264_videotoolbox
                </span>
              </div>
              <span className="font-mono text-[11px] text-text-secondary tabular-nums">
                1080×1920 · {fps}
              </span>
            </div>
            <div className="p-3 flex flex-col gap-3">
              {/* 3 Audio Layers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="bg-panel border border-border rounded-sm p-2.5 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-text-primary">A1 · Native</span>
                    <Volume2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] text-text-secondary tabular-nums">
                    0.0 dB · Hujan + Dialog
                  </span>
                </div>
                <div className="bg-panel border border-border rounded-sm p-2.5 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-text-primary">A2 · Voiceover</span>
                    <Volume2 className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] text-text-secondary tabular-nums">
                    -2.0 dB · Narasi Jaka
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setAutoDucking((d) => !d)}
                  className={`text-left bg-panel border rounded-sm p-2.5 flex flex-col gap-1 transition-colors ${
                    autoDucking ? 'border-focus' : 'border-border'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-text-primary">A3 · BGM</span>
                    <span className="font-mono text-[10px] text-success">
                      {autoDucking ? 'Auto-Duck ON' : 'Duck OFF'}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-text-secondary tabular-nums">
                    {autoDucking ? '-14.0 dB saat dialog' : '-6.0 dB konstan'}
                  </span>
                </button>
              </div>

              {/* Export Controls */}
              <div className="bg-panel border border-border rounded-sm p-2.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setFps((f) => (f === '60 fps' ? '30 fps' : '60 fps'))}
                    className="px-2.5 py-1 bg-elevated border border-border rounded-[2px] font-mono text-[11px] text-text-primary hover:bg-hover"
                  >
                    1080×1920 · {fps}
                  </button>
                  <span className="font-mono text-[11px] text-text-secondary inline-flex items-center gap-1">
                    <FolderOpen className="w-3 h-3" aria-hidden="true" />
                    exports/noir_jakarta_9x16.mp4
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleTriggerExport}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-sm font-mono text-[11px] font-semibold hover:opacity-90"
                >
                  <Film className="w-3.5 h-3.5" aria-hidden="true" />
                  {exportProgress === 100
                    ? 'Export Selesai (Ulangi)'
                    : exportProgress !== null
                    ? `Merender ${exportProgress}%`
                    : 'Simulasi Export'}
                </button>
              </div>

              {exportProgress !== null && (
                <div className="w-full h-1.5 bg-panel border border-border rounded-[2px] overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      exportProgress === 100 ? 'bg-success' : 'bg-primary'
                    }`}
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] font-medium text-text-secondary">
              SCREEN 05
            </span>
            <h3 className="font-display text-xl font-semibold text-text-primary">
              Export &amp; Render
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Antrean, trim, BGM, hasil akhir. Gabungkan klip berantai dan 3 lapis audio lalu render langsung dengan akselerasi hardware Apple VideoToolbox.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
