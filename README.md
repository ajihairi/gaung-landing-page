# GAUNG — Dari ide ke film, dalam satu jendela

Web application and interactive product showcase for **GAUNG**, a local-first AI video workstation built for macOS (Apple Silicon). It unifies story brainstorming, `@mention` character/location asset management, chained video rendering, 3-layer audio mixing, and VideoToolbox export into a single dark-studio interface.

---

## Key Features

- **Interactive 4-Zone Studio Workstation (`HeroStudioMockup`)**:
  - **Asset Vault**: Clickable `@Jaka` and `@WarungKopi` reference cards with scene frame previews (`last_frame.png`).
  - **Prompt & Native Audio Composer**: Live `@mention` token highlighting, aspect/duration presets (`9:16 · 8s · 2x` / `16:9 · 15s · 1x`), editable native dialogue toggle, and mock clip queuing.
  - **Render Queue**: Real-time mock progress simulation (`Done`, `Rendering`, `Empty`).
  - **Mini Timeline (`V1 + A1`)**: Selectable clip blocks with tabular-nums timecode readout.
- **Problem Comparison & Workflow**:
  - Side-by-side comparison of fragmented 5-tab workflows vs. GAUNG's unified single-window workstation.
  - 4-step editorial workflow (`01`–`04`) and 8-card core capabilities grid (`Local-first`, `BYOK multi-model`, `@mention` consistency, chained clips, transparent queue, 3-layer audio, hardware export, `$0` Mock mode).
- **5 Interactive Workstation Screens (`ShowcaseScreens`)**:
  - **Screen 01 — Studio Workstation**: Interactive scene playback monitor and V1/A1 timeline preview.
  - **Screen 02 — Brainstorm Chat**: Interactive story-to-asset prompt composer.
  - **Screen 03 — Asset Vault**: Filterable character & location library (`Semua`, `Karakter`, `Lokasi`) with one-click `@handle` copy.
  - **Screen 04 — Settings (BYOK)**: Local provider & model catalog selector (`Mock`, `Google Gemini`, `Veo`, `MiniMax`).
  - **Screen 05 — Export & Render**: 3-layer audio mixer (`Native`, `Voiceover`, `BGM` with Auto-Ducking toggle), `30/60 fps` toggle, and simulated `h264_videotoolbox` export progress.
- **Provider Strip, Local Privacy & Early Access**:
  - Interactive provider capability strip (`Mock`, `OpenCode`, `Google Gemini`, `Veo`, `MiniMax`, `Grok Imagine Video`).
  - Local disk project tree visualization (`~/Movies/GaungStudio/{project}/`).
  - Validated Early Access & WhatsApp community modal (`EarlyAccessModal`) and accessible FAQ accordion (`FaqAccordion`).

---

## Tech Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`, `tw-animate-css`)
- **Typography**: `Plus Jakarta Sans`, `DM Sans`, and `JetBrains Mono` via `next/font/google`
- **Icons & Motion**: `lucide-react` and `motion/react`

---

## Project Structure

```text
.
├── app/
│   ├── globals.css              # Tailwind v4 theme tokens & studio grid background
│   ├── layout.tsx               # Root layout, Google Fonts, and OpenGraph metadata
│   └── page.tsx                 # Server entry page rendering GaungLandingClient
├── components/
│   ├── EarlyAccessModal.tsx     # Validated macOS build request & WhatsApp modal
│   ├── FaqAccordion.tsx         # Accessible 5-item FAQ accordion
│   ├── GaungLandingClient.tsx   # Main landing page layout assembling all sections
│   ├── HeroStudioMockup.tsx     # Interactive 4-zone studio workstation mockup
│   ├── ModelStrip.tsx           # Interactive AI provider capability strip
│   ├── Navbar.tsx               # Sticky 3-zone top navigation bar + mobile drawer
│   └── ShowcaseScreens.tsx      # 5 interactive GAUNG workstation screen demos
├── design/
│   ├── GAUNG___Landing_Page__Desktop_.html
│   └── prompt.txt
├── hooks/
│   └── use-mobile.ts            # Responsive breakpoint hook
├── lib/
│   └── utils.ts                 # Class name utility helpers
├── src/assets/images/           # Generated cinematic film stills & asset portraits
├── metadata.json                # Applet metadata
├── next.config.ts               # Next.js configuration
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (or Bun)
- npm / bun

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` if configuring runtime variables:

```bash
cp .env.example .env.local
```

Variables in `.env.example`:

- `GEMINI_API_KEY` — Server-side API key for Gemini calls (never exposed to the client).
- `APP_URL` — Public application URL.

### Development Server

Run the local development server on port `3000`:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Lint

```bash
# Run ESLint across the project
npm run lint

# Create an optimized production build
npm run build

# Start the production server
npm run start
```

---

## Design Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `canvas` | `#0D0E11` | Primary studio background |
| `panel` | `#14161B` | Top bar, cards, alternating bands |
| `elevated` | `#1C1F26` | Interactive inputs & active tiles |
| `border` | `#262A34` | Hairline structural dividers |
| `primary` / `focus` | `#7C66DC` | Primary CTAs & active focus states |
| `success` | `#2EB67D` | Completed renders & Mock ($0) status |
| `warning` | `#E5A93B` | Active rendering progress |
| `text-primary` | `#F3F4F6` | Headings & primary copy |
| `text-secondary` | `#9CA3AF` | Descriptions & metadata |
