'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Play, Plus, Volume2, VolumeX, Check, Film } from 'lucide-react';
import jakaPortrait from '@/src/assets/images/jaka_portrait_1796192450653.jpg';
import warungKopiSet from '@/src/assets/images/warung_kopi_set_1796192450422.jpg';
import noirRainScene from '@/src/assets/images/noir_rain_scene_1796192450948.jpg';

type ClipStatus = 'Done' | 'Rendering' | 'Empty';

interface QueueClip {
  id: string;
  label: string;
  range: string;
  status: ClipStatus;
  progress: number;
  prompt: string;
}

const INITIAL_CLIPS: QueueClip[] = [
  {
    id: 'clip-1',
    label: 'Clip #01',
    range: '0–8s',
    status: 'Done',
    progress: 100,
    prompt: '@Jaka sits inside @WarungKopi at midnight, rain tapping on the tin roof.',
  },
  {
    id: 'clip-2',
    label: 'Clip #02',
    range: '8–16s',
    status: 'Rendering',
    progress: 64,
    prompt: 'Close-up steam rising from black coffee as @Jaka checks his watch.',
  },
  {
    id: 'clip-3',
    label: 'Clip #03',
    range: '16–24s',
    status: 'Empty',
    progress: 0,
    prompt: 'Menunggu antrean...',
  },
];

export default function HeroStudioMockup() {
  const [clips, setClips] = useState<QueueClip[]>(INITIAL_CLIPS);
  const [selectedClipId, setSelectedClipId] = useState<string>('clip-1');
  const [activeAsset, setActiveAsset] = useState<'@Jaka' | '@WarungKopi'>('@Jaka');
  const [nativeAudio, setNativeAudio] = useState<boolean>(true);
  const [dialogue, setDialogue] = useState<string>('Hujan lagi malam ini.');
  const [formatPreset, setFormatPreset] = useState<'9:16 · 8s · 2x' | '16:9 · 15s · 1x'>(
    '9:16 · 8s · 2x'
  );
  const [promptDraft, setPromptDraft] = useState<string>(
    'sits inside @WarungKopi at midnight, rain tapping on the tin roof, steam rising from black coffee.'
  );

  // Subtle mock queue progress progression when any clip is Rendering
  useEffect(() => {
    const hasRendering = clips.some((c) => c.status === 'Rendering');
    if (!hasRendering) return;

    const timer = setInterval(() => {
      setClips((prev) =>
        prev.map((clip) => {
          if (clip.status !== 'Rendering') return clip;
          const nextProgress = clip.progress + 12;
          if (nextProgress >= 100) {
            return { ...clip, status: 'Done', progress: 100 };
          }
          return { ...clip, progress: nextProgress };
        })
      );
    }, 900);

    return () => clearInterval(timer);
  }, [clips]);

  const handleQueueClip = () => {
    const emptyIdx = clips.findIndex((c) => c.status === 'Empty');
    if (emptyIdx !== -1) {
      setClips((prev) =>
        prev.map((clip, i) =>
          i === emptyIdx
            ? {
                ...clip,
                status: 'Rendering',
                progress: 18,
                prompt: `${activeAsset} ${promptDraft}`,
              }
            : clip
        )
      );
      setSelectedClipId(clips[emptyIdx].id);
    } else {
      // Reset Clip #02 & #03 to demonstrate fresh chained render loop
      setClips([
        INITIAL_CLIPS[0],
        { ...INITIAL_CLIPS[1], status: 'Rendering', progress: 22 },
        INITIAL_CLIPS[2],
      ]);
      setSelectedClipId('clip-2');
    }
  };

  const handleSelectAsset = (handle: '@Jaka' | '@WarungKopi') => {
    setActiveAsset(handle);
  };

  const doneCount = clips.filter((c) => c.status === 'Done').length;
  const totalSeconds = doneCount * 8 + (clips.some((c) => c.status === 'Rendering') ? 8 : 0);
  const formattedTimecode = `00:${String(Math.max(16, totalSeconds)).padStart(2, '0')}.00`;

  return (
    <div className="bg-panel border border-border rounded-md overflow-hidden w-full">
      {/* Minimal Window Chrome */}
      <div className="h-9 bg-canvas border-b border-border px-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-elevated border border-border" />
          <span className="w-2.5 h-2.5 rounded-full bg-elevated border border-border" />
          <span className="w-2.5 h-2.5 rounded-full bg-elevated border border-border" />
        </div>
        <span className="font-mono text-[11px] font-medium text-text-secondary truncate">
          GAUNG — Noir Jakarta Ep.1
        </span>
        <span className="font-mono text-[11px] font-medium text-success whitespace-nowrap shrink-0">
          Mock ($0)
        </span>
      </div>

      {/* 4-Zone Studio Interior */}
      <div className="grid grid-cols-1 lg:grid-cols-[190px_1fr_200px] min-h-[348px]">
        {/* Zone 1: Left Asset Vault */}
        <div className="bg-panel border-b lg:border-b-0 lg:border-r border-border p-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-text-secondary tracking-wide">
              ASSET VAULT
            </span>
            <span className="font-mono text-[10px] text-text-muted">2 aset</span>
          </div>

          <button
            type="button"
            onClick={() => handleSelectAsset('@Jaka')}
            className={`w-full text-left bg-elevated border rounded-sm p-1.5 flex items-center gap-2 transition-colors duration-150 ${
              activeAsset === '@Jaka'
                ? 'border-focus bg-hover'
                : 'border-border hover:bg-hover'
            }`}
          >
            <div className="relative w-9 h-9 rounded-[2px] overflow-hidden border border-border shrink-0 bg-canvas">
              <Image
                src={jakaPortrait}
                alt="@Jaka — Jaka Pratama portrait"
                fill
                sizes="36px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex flex-col">
              <span className="font-mono text-[11px] font-medium text-on-primary-container truncate">
                @Jaka
              </span>
              <span className="text-[11px] text-text-secondary truncate">
                Jaka Pratama
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleSelectAsset('@WarungKopi')}
            className={`w-full text-left bg-elevated border rounded-sm p-1.5 flex flex-col gap-1.5 transition-colors duration-150 ${
              activeAsset === '@WarungKopi'
                ? 'border-focus bg-hover'
                : 'border-border hover:bg-hover'
            }`}
          >
            <div className="relative w-full h-16 rounded-[2px] overflow-hidden border border-border bg-canvas">
              <Image
                src={warungKopiSet}
                alt="@WarungKopi midnight location set"
                fill
                sizes="170px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[11px] font-medium text-on-primary-container truncate">
                @WarungKopi
              </span>
              <span className="font-mono text-[10px] text-text-muted">set</span>
            </div>
          </button>

          {/* Compact Scene Preview Frame */}
          <div className="mt-auto pt-1 border-t border-border/70 flex flex-col gap-1">
            <span className="font-mono text-[10px] text-text-muted">
              last_frame.png
            </span>
            <div className="relative w-full h-16 rounded-[2px] overflow-hidden border border-border bg-canvas">
              <Image
                src={noirRainScene}
                alt="Preview frame Scene 01 Noir Jakarta"
                fill
                sizes="170px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Zone 2: Center Prompt Editor */}
        <div className="bg-canvas p-3 flex flex-col gap-2.5 justify-between">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-mono text-[11px] font-medium text-text-secondary">
                Scene 01 — Midnight Stall
              </span>
              <button
                type="button"
                onClick={() =>
                  setFormatPreset((prev) =>
                    prev === '9:16 · 8s · 2x' ? '16:9 · 15s · 1x' : '9:16 · 8s · 2x'
                  )
                }
                title="Klik untuk ganti rasio & durasi klip"
                className="font-mono text-[11px] font-medium text-on-primary-container bg-primary-container border border-primary px-1.5 py-0.5 rounded-[2px] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                {formatPreset}
              </button>
            </div>

            <div className="bg-elevated border border-focus rounded-sm p-2.5 font-mono text-[12px] text-text-primary leading-relaxed flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-1 leading-relaxed">
                <span className="px-1 py-0.5 bg-primary-container border border-primary rounded-[2px] text-on-primary-container text-[11px]">
                  {activeAsset}
                </span>
                <span className="text-text-primary">
                  {activeAsset === '@Jaka' ? 'sits inside ' : 'framed wide in rain, '}
                </span>
                <span className="px-1 py-0.5 bg-primary-container border border-primary rounded-[2px] text-on-primary-container text-[11px]">
                  {activeAsset === '@Jaka' ? '@WarungKopi' : '@Jaka'}
                </span>
                <span className="text-text-secondary">
                  at midnight, rain tapping on the tin roof, steam rising from black coffee.
                </span>
              </div>

              <label className="sr-only" htmlFor="hero-prompt-note">
                Catatan arah kamera
              </label>
              <input
                id="hero-prompt-note"
                type="text"
                value={promptDraft}
                onChange={(e) => setPromptDraft(e.target.value)}
                className="w-full bg-canvas/80 border border-border rounded-[2px] px-2 py-1 text-[11px] text-text-secondary focus:outline-none focus:border-focus"
              />
            </div>

            {/* Native Audio Strip */}
            <div className="bg-panel border border-border rounded-sm p-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                {nativeAudio ? (
                  <Volume2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
                )}
                <input
                  type="text"
                  aria-label="Dialog Native Audio"
                  value={dialogue}
                  onChange={(e) => setDialogue(e.target.value)}
                  className="bg-transparent font-mono text-[11px] text-text-secondary focus:text-text-primary focus:outline-none w-full min-w-0"
                />
              </div>
              <button
                type="button"
                onClick={() => setNativeAudio((prev) => !prev)}
                className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded-[2px] border shrink-0 transition-colors duration-150 ${
                  nativeAudio
                    ? 'text-success border-success/40 bg-success/10'
                    : 'text-text-muted border-border bg-elevated'
                }`}
              >
                {nativeAudio ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <span className="font-mono text-[10px] text-text-muted">
              Chain: last_frame.png → next clip
            </span>
            <button
              type="button"
              onClick={handleQueueClip}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-primary text-on-primary border border-primary rounded-sm font-mono text-[11px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Plus className="w-3 h-3" aria-hidden="true" />
              Render Clip (Mock)
            </button>
          </div>
        </div>

        {/* Zone 3: Right Render Queue */}
        <div className="bg-panel border-t lg:border-t-0 lg:border-l border-border p-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium text-text-secondary tracking-wide">
              RENDER QUEUE
            </span>
            <Film className="w-3.5 h-3.5 text-text-muted" aria-hidden="true" />
          </div>

          {clips.map((clip) => {
            const isSelected = clip.id === selectedClipId;
            if (clip.status === 'Empty') {
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={handleQueueClip}
                  className="w-full text-left bg-canvas border border-border rounded-sm p-2 flex flex-col gap-1 hover:border-focus transition-colors duration-150"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium text-text-secondary">
                      {clip.label}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted">
                      Empty
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-text-muted">
                    Menunggu antrean...
                  </span>
                </button>
              );
            }

            return (
              <button
                key={clip.id}
                type="button"
                onClick={() => setSelectedClipId(clip.id)}
                className={`w-full text-left bg-elevated border rounded-sm p-2 flex flex-col gap-1.5 transition-colors duration-150 ${
                  isSelected ? 'border-focus' : 'border-border hover:bg-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-text-primary">
                    {clip.label}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-medium inline-flex items-center gap-1 ${
                      clip.status === 'Done' ? 'text-success' : 'text-warning'
                    }`}
                  >
                    {clip.status === 'Done' && (
                      <Check className="w-3 h-3" aria-hidden="true" />
                    )}
                    {clip.status}
                  </span>
                </div>

                {clip.status === 'Rendering' && (
                  <div className="w-full h-1 bg-canvas rounded-[2px] overflow-hidden">
                    <div
                      className="h-full bg-warning transition-all duration-300"
                      style={{ width: `${clip.progress}%` }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zone 4: Bottom Mini Timeline */}
      <div className="h-16 bg-panel border-t border-border px-3 py-1.5 flex items-center gap-3">
        <span className="font-mono text-[11px] font-medium text-text-secondary w-14 shrink-0">
          V1 + A1
        </span>
        <div className="flex-1 h-9 bg-canvas border border-border rounded-[2px] p-1 flex items-center gap-1.5 overflow-x-auto">
          {clips
            .filter((c) => c.status !== 'Empty')
            .map((clip) => {
              const active = clip.id === selectedClipId;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => setSelectedClipId(clip.id)}
                  className={`h-full min-w-[128px] px-2 rounded-[2px] bg-elevated border flex items-center justify-between gap-2 transition-colors duration-150 shrink-0 ${
                    active ? 'border-focus' : 'border-border hover:bg-hover'
                  }`}
                >
                  <span className="font-mono text-[11px] text-text-primary whitespace-nowrap">
                    {clip.label} [{clip.range}]
                  </span>
                  <span
                    className={`font-mono text-[10px] ${
                      clip.status === 'Done' ? 'text-success' : 'text-warning'
                    }`}
                  >
                    {clip.status === 'Done' ? '●' : `${clip.progress}%`}
                  </span>
                </button>
              );
            })}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Play className="w-3.5 h-3.5 text-primary hidden sm:block" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium text-text-secondary tabular-nums">
            {formattedTimecode}
          </span>
        </div>
      </div>
    </div>
  );
}
