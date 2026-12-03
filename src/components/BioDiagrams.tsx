import React, { useState } from 'react';
import { DiagramId } from '../types/biology';
import { Flame, FlaskConical, Sun, Moon, Snowflake, Sparkles } from 'lucide-react';

interface BioDiagramProps {
  id: DiagramId;
  onJumpToHeredity?: () => void;
}

const SigmoidGrowthDiagram: React.FC = () => {
  const [mode, setMode] = useState<'sigmoid' | 'etiolasi'>('sigmoid');
  const [activePhase, setActivePhase] = useState<number>(1);

  const phases = [
    {
      name: '1. Fase Lag (Lambat)',
      range: 'Hari 0–3',
      desc: 'Sel baru beradaptasi, terjadi imbibisi air, pembelahan sel masih lambat sehingga kurva landai.',
    },
    {
      name: '2. Fase Log / Eksponensial (Cepat)',
      range: 'Hari 3–9',
      desc: 'Pembelahan mitosis dan pemanjangan sel sangat cepat; kurva menanjak paling curam.',
    },
    {
      name: '3. Fase Stasioner (Tetap)',
      range: 'Hari 9–13',
      desc: 'Pertumbuhan melambat hingga mendatar karena tumbuhan mencapai ukuran dewasa/matang.',
    },
    {
      name: '4. Fase Senesens (Penuaan)',
      range: 'Hari 13–16',
      desc: 'Penurunan aktivitas fisiologis, daun menguning/gugur, menuju kematian.',
    },
  ];

  return (
    <div className="specimen-plate p-4 sm:p-5 my-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-line">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
            PLATE 01 · GRAFIK PERTUMBUHAN INTERAKTIF
          </span>
          <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
            {mode === 'sigmoid' ? 'Kurva Sigmoid (Huruf S) & 4 Fasenya' : 'Perbandingan Pertumbuhan Gelap (Etiolasi) vs Terang'}
          </h4>
        </div>
        <div className="inline-flex rounded-chip border border-line bg-surface-subtle p-1">
          <button
            type="button"
            onClick={() => setMode('sigmoid')}
            className={`px-3 py-1.5 text-xs font-medium rounded-chip transition-colors ${
              mode === 'sigmoid'
                ? 'bg-chlorophyll text-chlorophyll-fg'
                : 'text-muted hover:text-ink'
            }`}
          >
            Kurva Sigmoid
          </button>
          <button
            type="button"
            onClick={() => setMode('etiolasi')}
            className={`px-3 py-1.5 text-xs font-medium rounded-chip transition-colors ${
              mode === 'etiolasi'
                ? 'bg-chlorophyll text-chlorophyll-fg'
                : 'text-muted hover:text-ink'
            }`}
          >
            Gelap vs Terang
          </button>
        </div>
      </div>

      {mode === 'sigmoid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 460 240" className="w-full h-auto" role="img" aria-label="Grafik Kurva Sigmoid Pertumbuhan">
              {/* Phase highlight bands */}
              <rect x="52" y="20" width="88" height="175" fill="var(--accent-primary-soft)" opacity={activePhase === 0 ? 0.85 : 0.2} className="cursor-pointer" onClick={() => setActivePhase(0)} />
              <rect x="140" y="20" width="120" height="175" fill="var(--accent-primary-soft)" opacity={activePhase === 1 ? 0.85 : 0.2} className="cursor-pointer" onClick={() => setActivePhase(1)} />
              <rect x="260" y="20" width="100" height="175" fill="var(--accent-amber-soft)" opacity={activePhase === 2 ? 0.85 : 0.2} className="cursor-pointer" onClick={() => setActivePhase(2)} />
              <rect x="360" y="20" width="80" height="175" fill="var(--accent-danger-soft)" opacity={activePhase === 3 ? 0.85 : 0.2} className="cursor-pointer" onClick={() => setActivePhase(3)} />

              {/* Axes */}
              <line x1="52" y1="195" x2="442" y2="195" stroke="var(--fg-muted)" strokeWidth="1.5" />
              <line x1="52" y1="195" x2="52" y2="18" stroke="var(--fg-muted)" strokeWidth="1.5" />

              {/* Vertical dividers */}
              <line x1="140" y1="20" x2="140" y2="195" stroke="var(--border-line)" strokeDasharray="4 4" />
              <line x1="260" y1="20" x2="260" y2="195" stroke="var(--border-line)" strokeDasharray="4 4" />
              <line x1="360" y1="20" x2="360" y2="195" stroke="var(--border-line)" strokeDasharray="4 4" />

              {/* Sigmoid curve path */}
              <path
                d="M 54 190 C 100 189, 128 182, 152 162 C 195 124, 215 62, 265 44 C 300 34, 342 36, 368 42 C 398 48, 420 68, 438 92"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Phase labels */}
              <text x="96" y="36" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--fg-ink)">1. Lag</text>
              <text x="200" y="36" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--fg-ink)">2. Log</text>
              <text x="310" y="36" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--fg-ink)">3. Stasioner</text>
              <text x="400" y="36" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--fg-ink)">4. Senesens</text>

              {/* Axis captions */}
              <text x="247" y="222" textAnchor="middle" fontSize="11" fill="var(--fg-muted)">Waktu (Hari / Minggu)</text>
              <text x="18" y="110" textAnchor="middle" fontSize="11" fill="var(--fg-muted)" transform="rotate(-90 18 110)">Tinggi / Massa Tanaman</text>
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-mono text-muted uppercase">Klik fase untuk melihat detail:</p>
            {phases.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setActivePhase(idx)}
                className={`w-full text-left p-3 rounded-card border transition-colors ${
                  activePhase === idx
                    ? 'border-chlorophyll bg-chlorophyll-soft/60 text-ink'
                    : 'border-line bg-surface hover:bg-surface-subtle text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{p.name}</span>
                  <span className="text-[11px] font-mono text-muted">{p.range}</span>
                </div>
                {activePhase === idx && (
                  <p className="text-xs text-muted mt-1.5 leading-relaxed">{p.desc}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 460 235" className="w-full h-auto" role="img" aria-label="Perbandingan kurva tempat gelap dan tempat terang">
              <line x1="52" y1="195" x2="435" y2="195" stroke="var(--fg-muted)" strokeWidth="1.5" />
              <line x1="52" y1="195" x2="52" y2="20" stroke="var(--fg-muted)" strokeWidth="1.5" />

              {/* Grid horizontal */}
              <line x1="52" y1="140" x2="435" y2="140" stroke="var(--border-line)" strokeDasharray="3 3" />
              <line x1="52" y1="85" x2="435" y2="85" stroke="var(--border-line)" strokeDasharray="3 3" />
              <line x1="52" y1="35" x2="435" y2="35" stroke="var(--border-line)" strokeDasharray="3 3" />

              {/* Dark curve (steeper, higher - Etiolasi) */}
              <path
                d="M 55 190 Q 170 165, 280 90 T 420 32"
                fill="none"
                stroke="var(--accent-amber)"
                strokeWidth="3.5"
                strokeDasharray="7 4"
              />
              {/* Light curve (shorter, healthier) */}
              <path
                d="M 55 190 Q 180 175, 290 142 T 420 112"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="3.5"
              />

              <text x="310" y="45" fontSize="11" fontWeight="700" fill="var(--accent-amber)">Tempat Gelap (Etiolasi)</text>
              <text x="295" y="105" fontSize="11" fontWeight="700" fill="var(--accent-primary)">Tempat Terang (Normal)</text>

              <text x="245" y="220" textAnchor="middle" fontSize="11" fill="var(--fg-muted)">Hari Pengamatan (Hari ke-1 s/d ke-10)</text>
              <text x="18" y="110" textAnchor="middle" fontSize="11" fill="var(--fg-muted)" transform="rotate(-90 18 110)">Tinggi Batang (cm)</text>
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <div className="p-3.5 rounded-card border border-specimen/40 bg-specimen-soft/70">
              <div className="flex items-center gap-2 text-specimen-fg font-semibold text-sm">
                <Moon className="w-4 h-4" /> Tempat Gelap (Kurva Lebih Curam)
              </div>
              <p className="text-xs text-ink/90 mt-1.5 leading-relaxed">
                Auksin tidak terurai cahaya sehingga pemanjangan batang sangat cepat. Namun batang <strong>kurus, lemah, dan daun pucat/kuning</strong> (etiolasi).
              </p>
            </div>
            <div className="p-3.5 rounded-card border border-chlorophyll/40 bg-chlorophyll-soft/60">
              <div className="flex items-center gap-2 text-chlorophyll font-semibold text-sm">
                <Sun className="w-4 h-4" /> Tempat Terang (Kurva Lebih Landai)
              </div>
              <p className="text-xs text-ink/90 mt-1.5 leading-relaxed">
                Cahaya menghambat auksin sehingga batang lebih pendek, tetapi fotosintesis optimal menghasilkan batang <strong>kokoh, tebal, dan daun hijau segar</strong>.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const EnzymeEnergyAndMechanismDiagram: React.FC = () => {
  const [tab, setTab] = useState<'ea' | 'mechanism' | 'inhibitor'>('ea');

  return (
    <div className="specimen-plate p-4 sm:p-5 my-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-line">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
            PLATE 02 · BIOKATALISATOR & MEKANISME ENZIM
          </span>
          <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
            Grafik Energi Aktivasi, Lock &amp; Key vs Induced Fit &amp; Inhibitor
          </h4>
        </div>
        <div className="inline-flex rounded-chip border border-line bg-surface-subtle p-1">
          {[
            { id: 'ea' as const, label: 'Grafik Ea' },
            { id: 'mechanism' as const, label: 'Teori Kerja' },
            { id: 'inhibitor' as const, label: 'Inhibitor' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-chip transition-colors ${
                tab === t.id ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'ea' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 460 235" className="w-full h-auto" role="img" aria-label="Grafik energi aktivasi dengan dan tanpa enzim">
              <line x1="50" y1="200" x2="435" y2="200" stroke="var(--fg-muted)" strokeWidth="1.5" />
              <line x1="50" y1="200" x2="50" y2="18" stroke="var(--fg-muted)" strokeWidth="1.5" />

              {/* Baseline substrate energy */}
              <line x1="50" y1="118" x2="360" y2="118" stroke="var(--border-line)" strokeDasharray="4 4" />

              {/* Without enzyme curve (higher hill) */}
              <path
                d="M 60 118 L 125 118 C 165 118, 185 28, 225 28 C 265 28, 290 170, 340 170 L 420 170"
                fill="none"
                stroke="var(--accent-danger)"
                strokeWidth="3"
                strokeDasharray="6 4"
              />

              {/* With enzyme curve (lower hill) */}
              <path
                d="M 60 118 L 125 118 C 165 118, 185 74, 225 74 C 265 74, 290 170, 340 170 L 420 170"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="3.5"
              />

              {/* Ea Arrows */}
              <line x1="215" y1="118" x2="215" y2="32" stroke="var(--accent-danger)" strokeWidth="1.5" />
              <text x="172" y="42" fontSize="11" fontWeight="700" fill="var(--accent-danger)">Ea Tanpa Enzim</text>

              <line x1="238" y1="118" x2="238" y2="78" stroke="var(--accent-primary)" strokeWidth="2" />
              <text x="255" y="76" fontSize="11" fontWeight="700" fill="var(--accent-primary)">Ea Dengan Enzim (Lebih Rendah)</text>

              <text x="90" y="109" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--fg-ink)">Substrat</text>
              <text x="380" y="161" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--fg-ink)">Produk</text>
              <text x="242" y="222" textAnchor="middle" fontSize="11" fill="var(--fg-muted)">Jalannya Reaksi</text>
              <text x="18" y="110" textAnchor="middle" fontSize="11" fill="var(--fg-muted)" transform="rotate(-90 18 110)">Energi Bebas</text>
            </svg>
          </div>
          <div className="lg:col-span-5 text-sm space-y-2.5 text-ink">
            <p className="font-semibold text-chlorophyll">Cara Membaca Grafik Energi Aktivasi:</p>
            <ul className="space-y-2 text-xs text-muted leading-relaxed list-disc pl-4">
              <li><strong className="text-ink">Kurva Merah Putus-putus:</strong> reaksi tanpa enzim memerlukan energi aktivasi (E<sub>a</sub>) sangat tinggi sehingga lambat.</li>
              <li><strong className="text-ink">Kurva Hijau Solid:</strong> enzim menurunkan bukit E<sub>a</sub> sehingga reaksi berlangsung jauh lebih cepat.</li>
              <li><strong className="text-ink">Perhatikan titik awal &amp; akhir:</strong> tingkat energi substrat dan energi produk <em>tetap sama</em> — enzim tidak mengubah keseimbangan energi!</li>
            </ul>
          </div>
        </div>
      )}

      {tab === 'mechanism' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-card border border-line bg-surface-subtle">
            <div className="text-xs font-mono font-semibold text-chlorophyll mb-2">1. TEORI LOCK AND KEY (GEMBOK &amp; KUNCI)</div>
            <svg viewBox="0 0 300 110" className="w-full h-auto mb-2">
              {/* Rigid Enzyme */}
              <path d="M 20 25 L 90 25 L 90 45 L 115 45 L 115 65 L 90 65 L 90 88 L 20 88 Z" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" strokeWidth="2" />
              <text x="55" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--fg-ink)">Enzim (Kaku)</text>
              {/* Matching Substrate */}
              <path d="M 145 45 L 170 45 L 170 30 L 210 30 L 210 80 L 170 80 L 170 65 L 145 65 Z" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" strokeWidth="2" />
              <text x="186" y="59" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-amber-fg)">Substrat</text>
              <text x="130" y="59" textAnchor="middle" fontSize="14" fill="var(--fg-muted)">→</text>
              <text x="255" y="59" textAnchor="middle" fontSize="10" fill="var(--fg-muted)">Pas Persis</text>
            </svg>
            <p className="text-xs text-muted leading-relaxed">
              Sisi aktif enzim bersifat <strong className="text-ink">kaku</strong> dan sudah memiliki bentuk yang persis komplementer dengan substrat sebelum berikatan (Emil Fischer).
            </p>
          </div>
          <div className="p-4 rounded-card border border-line bg-surface-subtle">
            <div className="text-xs font-mono font-semibold text-cellular mb-2">2. TEORI INDUCED FIT (KECOCOKAN TERINDUKSI)</div>
            <svg viewBox="0 0 300 110" className="w-full h-auto mb-2">
              {/* Flexible Enzyme */}
              <path d="M 20 25 Q 75 20, 92 42 Q 112 56, 92 70 Q 75 92, 20 88 Z" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="2" />
              <text x="55" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--fg-ink)">Fleksibel</text>
              {/* Oval substrate */}
              <ellipse cx="182" cy="56" rx="28" ry="22" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" strokeWidth="2" />
              <text x="182" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-amber-fg)">Substrat</text>
              <text x="128" y="60" textAnchor="middle" fontSize="14" fill="var(--fg-muted)">→</text>
              <text x="256" y="60" textAnchor="middle" fontSize="10" fill="var(--fg-muted)">Menyesuaikan</text>
            </svg>
            <p className="text-xs text-muted leading-relaxed">
              Sisi aktif enzim bersifat <strong className="text-ink">fleksibel</strong> dan mengubah konformasinya memeluk substrat saat terjadi pengikatan (Daniel Koshland).
            </p>
          </div>
        </div>
      )}

      {tab === 'inhibitor' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-card border border-specimen/40 bg-specimen-soft/50">
            <h5 className="text-sm font-semibold text-specimen-fg">Inhibitor Kompetitif</h5>
            <p className="text-xs text-ink/90 mt-1.5 leading-relaxed">
              Strukturnya <strong>mirip substrat</strong> dan berebut menempel langsung di <strong>SISI AKTIF</strong> enzim.
            </p>
            <div className="mt-2.5 text-xs font-mono px-2.5 py-1.5 rounded-chip bg-surface border border-line text-chlorophyll">
              Solusi: BISA diatasi dengan menambah konsentrasi substrat.
            </div>
          </div>
          <div className="p-4 rounded-card border border-crimson/40 bg-crimson-soft/50">
            <h5 className="text-sm font-semibold text-crimson">Inhibitor Non-Kompetitif</h5>
            <p className="text-xs text-ink/90 mt-1.5 leading-relaxed">
              Menempel di <strong>SISI ALOSTERIK</strong> (bukan sisi aktif), lalu merusak bentuk sisi aktif sehingga substrat tidak cocok lagi.
            </p>
            <div className="mt-2.5 text-xs font-mono px-2.5 py-1.5 rounded-chip bg-surface border border-line text-crimson">
              Solusi: TIDAK bisa diatasi meski substrat ditambah banyak.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const KatalaseLabDiagram: React.FC = () => {
  const tubes = [
    {
      id: 'netral',
      label: 'Netral (pH 7, 37°C)',
      bubbles: '+++ Sangat Banyak',
      bubbleCount: 14,
      ember: 'Menyala Terang (+++)',
      emberActive: true,
      status: 'OPTIMUM',
      detail: 'Enzim katalase bekerja maksimal memecah 2 H2O2 menjadi 2 H2O + O2. Oksigen melimpah membuat bara api menyala terang.',
    },
    {
      id: 'asam',
      label: 'Asam (+ HCl)',
      bubbles: '- Tidak Ada',
      bubbleCount: 0,
      ember: 'Mati (-)',
      emberActive: false,
      status: 'DENATURASI',
      detail: 'Suasana terlalu asam merusak muatan & struktur sisi aktif enzim katalase (terdenaturasi).',
    },
    {
      id: 'basa',
      label: 'Basa (+ NaOH)',
      bubbles: '+ Sangat Sedikit',
      bubbleCount: 1,
      ember: 'Mati (-)',
      emberActive: false,
      status: 'DENATURASI',
      detail: 'Suasana basa kuat mendenaturasi apoenzim katalase sehingga hampir tidak ada O2 yang terbentuk.',
    },
    {
      id: 'panas',
      label: 'Dipanaskan (>65°C)',
      bubbles: '- Tidak Ada',
      bubbleCount: 0,
      ember: 'Mati (-)',
      emberActive: false,
      status: 'DENATURASI PERMANEN',
      detail: 'Suhu tinggi memutus ikatan penstabil protein (termolabil) -> enzim rusak permanen dan tidak bisa pulih lagi.',
    },
    {
      id: 'dingin',
      label: 'Es / Dingin (0°C)',
      bubbles: '+ Sedikit / Lambat',
      bubbleCount: 3,
      ember: 'Redup / Mati',
      emberActive: false,
      status: 'INAKTIF SEMENTARA',
      detail: 'Suhu rendah menurunkan energi kinetik sehingga enzim INAKTIF sementara, tetapi TIDAK rusak (akan aktif lagi jika dihangatkan).',
    },
  ];

  const [selected, setSelected] = useState(tubes[0]);

  return (
    <div className="specimen-plate p-4 sm:p-5 my-5">
      <div className="pb-3 mb-4 border-b border-line">
        <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
          PLATE 03 · SIMULASI PERCOBAAN ENZIM KATALASE (EKSTRAK HATI + H₂O₂)
        </span>
        <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
          Pilih Tabung Reaksi untuk Mengamati Gelembung O₂ &amp; Bara Api
        </h4>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4">
        {tubes.map((t) => {
          const isSelected = selected.id === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelected(t)}
              aria-pressed={isSelected}
              className={`p-3 rounded-card border text-left transition-colors flex flex-col items-center gap-2 ${
                isSelected
                  ? 'border-chlorophyll bg-chlorophyll-soft/70 text-ink'
                  : 'border-line bg-surface-subtle hover:bg-surface text-muted'
              }`}
            >
              <div className="relative w-10 h-16 rounded-b-full border-2 border-ink/40 bg-surface overflow-hidden flex items-end justify-center">
                <div className="w-full h-9 bg-crimson/25" />
                {t.bubbleCount > 0 && (
                  <div className="absolute inset-x-1 bottom-2 flex flex-wrap gap-0.5 justify-center">
                    {Array.from({ length: Math.min(t.bubbleCount, 9) }).map((_, idx) => (
                      <span key={idx} className="w-1.5 h-1.5 rounded-full bg-chlorophyll/80" />
                    ))}
                  </div>
                )}
              </div>
              <span className="text-[11px] font-semibold text-center leading-tight text-ink">
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-card border border-line bg-surface-subtle p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        <div>
          <div className="text-[11px] font-mono uppercase text-muted">Status Enzim</div>
          <div className={`text-sm font-bold mt-0.5 ${selected.emberActive ? 'text-chlorophyll' : 'text-crimson'}`}>
            {selected.status}
          </div>
          <div className="text-xs text-muted mt-1 flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5" /> Gelembung O₂: <strong className="text-ink">{selected.bubbles}</strong>
          </div>
          <div className="text-xs text-muted mt-1 flex items-center gap-1.5">
            <Flame className={`w-3.5 h-3.5 ${selected.emberActive ? 'text-specimen' : 'text-muted'}`} /> Bara Api: <strong className="text-ink">{selected.ember}</strong>
          </div>
        </div>
        <div className="sm:col-span-2 text-xs text-ink leading-relaxed border-t sm:border-t-0 sm:border-l border-line pt-3 sm:pt-0 sm:pl-4">
          <div className="font-semibold mb-1">{selected.label}</div>
          <p className="text-muted">{selected.detail}</p>
        </div>
      </div>
    </div>
  );
};

const PhotosynthesisDiagram: React.FC = () => {
  const [treatment, setTreatment] = useState<'sun' | 'nahco3' | 'ice' | 'dark'>('nahco3');

  const treatments = {
    sun: {
      title: 'Cahaya Matahari Langsung (Kontrol Terang)',
      bubbles: '42 gelembung/menit (Banyak)',
      rate: 62,
      note: 'Cahaya memicu fotolisis air di tilakoid -> menghasilkan oksigen (O2) yang naik sebagai gelembung udara di corong kaca.',
    },
    nahco3: {
      title: 'Cahaya Langsung + NaHCO₃ (Sumber CO₂)',
      bubbles: '85 gelembung/menit (Sangat Banyak!)',
      rate: 100,
      note: 'NaHCO3 terurai melepaskan tambahan CO2 terlarut ke dalam air sehingga Siklus Calvin & reaksi terang berputar maksimal!',
    },
    ice: {
      title: 'Cahaya Langsung + Air Es (10°C)',
      bubbles: '8 gelembung/menit (Sedikit)',
      rate: 16,
      note: 'Suhu terlalu dingin memperlambat kerja enzim fotosintesis (Rubisco) sehingga laju fotosintesis turun drastis.',
    },
    dark: {
      title: 'Tempat Gelap (Tanpa Cahaya)',
      bubbles: '0–1 gelembung/menit (Hampir Tidak Ada)',
      rate: 3,
      note: 'Tanpa energi foton cahaya, reaksi terang (fotolisis H2O) berhenti sehingga gas O2 tidak diproduksi.',
    },
  };

  const active = treatments[treatment];

  return (
    <div className="specimen-plate p-4 sm:p-5 my-5 space-y-5">
      <div className="pb-3 border-b border-line">
        <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
          PLATE 04 · ALUR KLOROPLAS &amp; PERCOBAAN INGENHOUSZ
        </span>
        <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
          Keterkaitan Reaksi Terang–Gelap &amp; Simulasi Hydrilla Ingenhousz
        </h4>
      </div>

      {/* Chloroplast flow diagram */}
      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-stretch">
        <div className="md:col-span-5 p-3.5 rounded-card border border-specimen/40 bg-specimen-soft/50">
          <div className="text-[11px] font-mono font-bold text-specimen-fg uppercase">1. REAKSI TERANG · GRANA (TILAKOID)</div>
          <p className="text-xs text-ink mt-1.5">Input: <strong>Cahaya + H₂O</strong> (Fotolisis Air)</p>
          <p className="text-xs text-muted mt-1">Fotofosforilasi Nonsiklik (PS II P680 &amp; PS I P700) + Siklik (PS I P700).</p>
          <div className="mt-2.5 inline-block text-xs font-mono px-2 py-1 rounded-chip bg-surface border border-line text-ink">
            Output: <strong>O₂</strong> (dilepas) + <strong>ATP &amp; NADPH</strong> →
          </div>
        </div>
        <div className="md:col-span-1 flex items-center justify-center font-mono text-xs text-muted">
          ⇄
        </div>
        <div className="md:col-span-5 p-3.5 rounded-card border border-chlorophyll/40 bg-chlorophyll-soft/60">
          <div className="text-[11px] font-mono font-bold text-chlorophyll uppercase">2. REAKSI GELAP (CALVIN) · STROMA</div>
          <p className="text-xs text-ink mt-1.5">Input: <strong>CO₂ + ATP + NADPH</strong></p>
          <p className="text-xs text-muted mt-1">3 Tahap: <strong>Fiksasi</strong> (RuBP+CO₂→PGA) → <strong>Reduksi</strong> (→PGAL) → <strong>Regenerasi</strong> (→RuBP).</p>
          <div className="mt-2.5 inline-block text-xs font-mono px-2 py-1 rounded-chip bg-surface border border-line text-ink">
            Output: <strong>Glukosa (C₆H₁₂O₆)</strong> + ← ADP &amp; NADP⁺
          </div>
        </div>
      </div>

      {/* Ingenhousz simulator */}
      <div className="rounded-card border border-line bg-surface-subtle p-4">
        <div className="text-xs font-mono font-semibold text-ink uppercase mb-2.5">
          Simulasi Percobaan Ingenhousz (Hydrilla verticillata): Pilih Perlakuan
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {[
            { id: 'sun' as const, label: 'Cahaya Langsung', icon: Sun },
            { id: 'nahco3' as const, label: 'Cahaya + NaHCO₃', icon: Sparkles },
            { id: 'ice' as const, label: 'Cahaya + Air Es', icon: Snowflake },
            { id: 'dark' as const, label: 'Tempat Gelap', icon: Moon },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = treatment === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTreatment(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-chip text-xs font-medium border transition-colors ${
                  isActive
                    ? 'bg-chlorophyll text-chlorophyll-fg border-chlorophyll'
                    : 'bg-surface text-ink border-line hover:border-chlorophyll/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="bg-surface rounded-card border border-line p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-sm font-semibold text-ink">{active.title}</span>
            <span className="text-xs font-mono font-bold text-chlorophyll tabular-nums">{active.bubbles}</span>
          </div>
          <div className="w-full h-2.5 bg-surface-subtle rounded-full overflow-hidden mb-2.5">
            <div
              className="h-full bg-chlorophyll transition-all duration-200"
              style={{ width: `${active.rate}%` }}
            />
          </div>
          <p className="text-xs text-muted leading-relaxed">{active.note}</p>
        </div>
      </div>
    </div>
  );
};

const DnaReplicationDiagram: React.FC = () => {
  const [highlight, setHighlight] = useState<'nukleotida' | 'nukleosida' | 'ikatan'>('nukleotida');

  const pairs = [
    { left: 'A', right: 'T', bonds: 2 },
    { left: 'G', right: 'C', bonds: 3 },
    { left: 'C', right: 'G', bonds: 3 },
    { left: 'T', right: 'A', bonds: 2 },
  ];

  return (
    <div className="specimen-plate p-4 sm:p-5 my-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-line">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cellular font-semibold">
            PLATE 05 · ANATOMI MOLEKULER DNA ANTIPARALEL
          </span>
          <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
            Nukleotida vs Nukleosida &amp; Pasangan Basa Chargaff
          </h4>
        </div>
        <div className="inline-flex rounded-chip border border-line bg-surface-subtle p-1">
          {[
            { id: 'nukleotida' as const, label: '1 Nukleotida' },
            { id: 'nukleosida' as const, label: '1 Nukleosida' },
            { id: 'ikatan' as const, label: 'Ikatan Hidrogen' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setHighlight(b.id)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-chip transition-colors ${
                highlight === b.id ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 overflow-x-auto">
          <svg viewBox="0 0 420 205" className="w-full h-auto min-w-[320px]" role="img" aria-label="Struktur DNA antiparalel dan pasangan basa">
            {/* Direction labels */}
            <text x="58" y="18" fontSize="11" fontWeight="700" fill="var(--accent-teal)" fontFamily="JetBrains Mono">5&apos; →</text>
            <text x="58" y="198" fontSize="11" fontWeight="700" fill="var(--accent-teal)" fontFamily="JetBrains Mono">3&apos;</text>
            <text x="342" y="18" fontSize="11" fontWeight="700" fill="var(--accent-amber)" fontFamily="JetBrains Mono">← 3&apos;</text>
            <text x="342" y="198" fontSize="11" fontWeight="700" fill="var(--accent-amber)" fontFamily="JetBrains Mono">5&apos;</text>

            {/* Highlight box for 1 Nucleotide (Fosfat + Gula + Basa) */}
            {highlight === 'nukleotida' && (
              <rect x="26" y="26" width="166" height="38" rx="6" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray="4 2" />
            )}
            {/* Highlight box for 1 Nucleoside (Gula + Basa only, NO Fosfat) */}
            {highlight === 'nukleosida' && (
              <rect x="78" y="26" width="114" height="38" rx="6" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="4 2" />
            )}
            {/* Highlight box for Hydrogen bonds */}
            {highlight === 'ikatan' && (
              <rect x="184" y="26" width="52" height="156" rx="6" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="2" strokeDasharray="4 2" />
            )}

            {pairs.map((p, idx) => {
              const y = 45 + idx * 38;
              return (
                <g key={idx}>
                  {/* Left backbone */}
                  <circle cx="52" cy={y} r="12" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2" />
                  <text x="52" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--fg-ink)">P</text>
                  <line x1="64" y1={y} x2="86" y2={y} stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <rect x="86" y={y - 12} width="32" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2" />
                  <text x="102" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--fg-ink)">D</text>
                  <line x1="118" y1={y} x2="140" y2={y} stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <rect x="140" y={y - 12} width="42" height="24" rx="4" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" strokeWidth="1.5" />
                  <text x="161" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono" fill="var(--fg-ink)">{p.left}</text>

                  {/* Hydrogen bonds */}
                  {p.bonds === 2 ? (
                    <>
                      <line x1="186" y1={y - 3} x2="234" y2={y - 3} stroke="var(--accent-teal)" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="186" y1={y + 3} x2="234" y2={y + 3} stroke="var(--accent-teal)" strokeWidth="2" strokeDasharray="4 3" />
                    </>
                  ) : (
                    <>
                      <line x1="186" y1={y - 5} x2="234" y2={y - 5} stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="186" y1={y} x2="234" y2={y} stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="186" y1={y + 5} x2="234" y2={y + 5} stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="4 3" />
                    </>
                  )}

                  {/* Right backbone */}
                  <rect x="238" y={y - 12} width="42" height="24" rx="4" fill="var(--accent-amber-soft)" stroke="var(--accent-amber)" strokeWidth="1.5" />
                  <text x="259" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono" fill="var(--fg-ink)">{p.right}</text>
                  <line x1="280" y1={y} x2="302" y2={y} stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <rect x="302" y={y - 12} width="32" height="24" rx="4" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2" />
                  <text x="318" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--fg-ink)">D</text>
                  <line x1="334" y1={y} x2="356" y2={y} stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <circle cx="368" cy={y} r="12" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2" />
                  <text x="368" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--fg-ink)">P</text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-2.5 text-xs">
          <div className="p-3.5 rounded-card border border-line bg-surface-subtle">
            <div className="font-mono font-bold text-ink uppercase mb-1">
              {highlight === 'nukleotida' && 'Sorotan: 1 Nukleotida (P + D + Basa)'}
              {highlight === 'nukleosida' && 'Sorotan: 1 Nukleosida (D + Basa, TANPA Fosfat)'}
              {highlight === 'ikatan' && 'Sorotan: Ikatan Hidrogen Antarpasangan Basa'}
            </div>
            <p className="text-muted leading-relaxed">
              {highlight === 'nukleotida' &&
                'Satu monomer nukleotida lengkap terdiri dari 1 Gugus Fosfat (P) + 1 Gula Deoksiribosa (D) + 1 Basa Nitrogen. Pada gambar 4 pasang basa ini terdapat 8 nukleotida.'}
              {highlight === 'nukleosida' &&
                'Jika gugus fosfat (P) dilepas, sisa gabungan Gula Deoksiribosa (D) + Basa Nitrogen saja disebut NUKLEOSIDA.'}
              {highlight === 'ikatan' &&
                'Adenin (A) berpasangan dengan Timin (T) oleh 2 ikatan hidrogen (garis biru). Guanin (G) berpasangan dengan Sitosin (C) oleh 3 ikatan hidrogen (garis amber).'}
            </p>
          </div>
          <div className="text-[11px] font-mono text-muted">
            Legenda: <strong>P</strong> = Fosfat · <strong>D</strong> = Gula Deoksiribosa · <strong>A,G</strong> = Purin · <strong>T,C</strong> = Pirimidin
          </div>
        </div>
      </div>
    </div>
  );
};

const CellDivisionDiagram: React.FC = () => {
  const [view, setView] = useState<'mitosis' | 'gamet'>('mitosis');

  return (
    <div className="specimen-plate p-4 sm:p-5 my-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-line">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
            PLATE 06 · VISUALISASI PMAT &amp; GAMETOGENESIS MANUSIA
          </span>
          <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
            {view === 'mitosis' ? 'Urutan Visual 4 Fase Mitosis (PMAT)' : 'Alur Ploidi Spermatogenesis vs Oogenesis'}
          </h4>
        </div>
        <div className="inline-flex rounded-chip border border-line bg-surface-subtle p-1">
          <button
            type="button"
            onClick={() => setView('mitosis')}
            className={`px-3 py-1.5 text-xs font-medium rounded-chip transition-colors ${
              view === 'mitosis' ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
            }`}
          >
            Fase PMAT
          </button>
          <button
            type="button"
            onClick={() => setView('gamet')}
            className={`px-3 py-1.5 text-xs font-medium rounded-chip transition-colors ${
              view === 'gamet' ? 'bg-chlorophyll text-chlorophyll-fg' : 'text-muted hover:text-ink'
            }`}
          >
            Gametogenesis
          </button>
        </div>
      </div>

      {view === 'mitosis' ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              phase: '1. Profase',
              cue: 'Memadat & Inti Melebur',
              svg: (
                <svg viewBox="0 0 110 90" className="w-full h-24">
                  <circle cx="55" cy="45" r="36" fill="var(--bg-surface)" stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <circle cx="55" cy="45" r="22" fill="none" stroke="var(--accent-amber)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <path d="M44 38 L52 50 M52 38 L44 50" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M58 40 L66 52 M66 40 L58 52" stroke="var(--accent-teal)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              phase: '2. Metafase',
              cue: 'Berjajar di Ekuator',
              svg: (
                <svg viewBox="0 0 110 90" className="w-full h-24">
                  <circle cx="55" cy="45" r="36" fill="var(--bg-surface)" stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <line x1="55" y1="12" x2="55" y2="78" stroke="var(--border-line)" strokeDasharray="3 3" />
                  <line x1="22" y1="45" x2="88" y2="45" stroke="var(--border-line)" strokeWidth="1" />
                  <path d="M51 28 L59 38 M59 28 L51 38" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M51 50 L59 60 M59 50 L51 60" stroke="var(--accent-teal)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              phase: '3. Anafase',
              cue: 'Kromatid Ditarik ke Kutub',
              svg: (
                <svg viewBox="0 0 110 90" className="w-full h-24">
                  <ellipse cx="55" cy="45" rx="42" ry="32" fill="var(--bg-surface)" stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <path d="M35 30 L41 36 L35 42" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M75 30 L69 36 L75 42" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M35 48 L41 54 L35 60" fill="none" stroke="var(--accent-teal)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M75 48 L69 54 L75 60" fill="none" stroke="var(--accent-teal)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              phase: '4. Telofase',
              cue: '2 Inti Baru & Sitokinesis',
              svg: (
                <svg viewBox="0 0 110 90" className="w-full h-24">
                  <circle cx="34" cy="45" r="24" fill="var(--bg-surface)" stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <circle cx="76" cy="45" r="24" fill="var(--bg-surface)" stroke="var(--fg-muted)" strokeWidth="1.5" />
                  <circle cx="34" cy="45" r="11" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" strokeWidth="1.5" />
                  <circle cx="76" cy="45" r="11" fill="var(--accent-primary-soft)" stroke="var(--accent-primary)" strokeWidth="1.5" />
                  <text x="34" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--fg-ink)">2n</text>
                  <text x="76" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--fg-ink)">2n</text>
                </svg>
              ),
            },
          ].map((stage) => (
            <div key={stage.phase} className="p-3 rounded-card border border-line bg-surface-subtle text-center">
              {stage.svg}
              <div className="text-xs font-bold text-ink mt-1">{stage.phase}</div>
              <div className="text-[11px] text-muted">{stage.cue}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-card border border-cellular/40 bg-cellular-soft/40">
            <div className="text-xs font-mono font-bold text-cellular uppercase mb-2">Spermatogenesis (Testis)</div>
            <ol className="space-y-1.5 text-xs text-ink font-mono">
              <li>1. Spermatogonium <strong>(2n)</strong> → <em>mitosis</em></li>
              <li>2. Spermatosit Primer <strong>(2n)</strong> → <em>Meiosis I</em></li>
              <li>3. 2 Spermatosit Sekunder <strong>(n)</strong> → <em>Meiosis II</em></li>
              <li>4. 4 Spermatid <strong>(n)</strong> → <em>diferensiasi</em></li>
              <li className="text-chlorophyll font-bold">✓ Hasil: 4 Spermatozoa Fungsional (n)</li>
            </ol>
          </div>
          <div className="p-4 rounded-card border border-specimen/40 bg-specimen-soft/50">
            <div className="text-xs font-mono font-bold text-specimen-fg uppercase mb-2">Oogenesis (Ovarium)</div>
            <ol className="space-y-1.5 text-xs text-ink font-mono">
              <li>1. Oogonium <strong>(2n)</strong> → <em>mitosis</em></li>
              <li>2. Oosit Primer <strong>(2n)</strong> → <em>Meiosis I</em></li>
              <li>3. 1 Oosit Sekunder <strong>(n)</strong> + 1 Badan Polar I <strong>(n)</strong> → <em>Meiosis II</em></li>
              <li>4. 1 Ootid <strong>(n)</strong> + 3 Badan Polar (degenerasi)</li>
              <li className="text-specimen-fg font-bold">✓ Hasil: 1 Ovum Fungsional (n) + 3 Badan Polar</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};

export const BioDiagram: React.FC<BioDiagramProps> = ({ id, onJumpToHeredity }) => {
  switch (id) {
    case 'sigmoid-growth':
      return <SigmoidGrowthDiagram />;
    case 'enzyme-energy-mechanism':
      return <EnzymeEnergyAndMechanismDiagram />;
    case 'katalase-lab':
      return <KatalaseLabDiagram />;
    case 'photosynthesis-ingenhousz':
      return <PhotosynthesisDiagram />;
    case 'dna-replication':
      return <DnaReplicationDiagram />;
    case 'cell-division':
      return <CellDivisionDiagram />;
    case 'heredity-preview':
      return (
        <div className="specimen-plate p-4 sm:p-5 my-5 bg-chlorophyll-soft/40 border-chlorophyll/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-chlorophyll font-semibold">
              LAB INTERAKTIF HEREDITAS
            </span>
            <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
              Coba Langsung Papan Catur Punnett &amp; 5 Langkah Hitung Hereditas!
            </h4>
            <p className="text-xs text-muted mt-1">
              Masukkan genotip parental monohibrid atau dihibrid + total keturunan (misal 320 tanaman), dan lihat langkah perhitungannya secara otomatis.
            </p>
          </div>
          {onJumpToHeredity && (
            <button
              type="button"
              onClick={onJumpToHeredity}
              className="shrink-0 px-4 py-2.5 rounded-chip bg-chlorophyll text-chlorophyll-fg text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Buka Kalkulator Hereditas →
            </button>
          )}
        </div>
      );
    default:
      return null;
  }
};
