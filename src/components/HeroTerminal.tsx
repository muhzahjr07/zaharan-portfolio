import React, { useState } from 'react';
import { PROFILE } from '../data/profile';

type TabKey = 'overview' | 'enterprise' | 'systems' | 'pipelines';

const TABS: { key: TabKey; label: string; cmd: string }[] = [
  { key: 'overview', label: 'profile', cmd: 'cat profile.yml' },
  { key: 'enterprise', label: 'enterprise', cmd: 'ls ./production' },
  { key: 'systems', label: 'systems', cmd: 'ls ./native-ops' },
  { key: 'pipelines', label: 'pipelines', cmd: 'ls ./automation' },
];

export const HeroTerminal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const currentTab = TABS.find((t) => t.key === activeTab)!;

  return (
    <div className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#0D1424]/90 backdrop-blur-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/50 overflow-hidden">
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200/80 dark:border-slate-800/90 bg-slate-50/90 dark:bg-slate-900/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-3 h-3 rounded-full bg-rose-400/90 shrink-0" />
          <span className="w-3 h-3 rounded-full bg-amber-400/90 shrink-0" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/90 shrink-0" />
          <span className="ml-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
            {PROFILE.handle}@colombo ~ % {currentTab.cmd}
          </span>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          ONLINE
        </span>
      </div>

      {/* Interactive selector bar */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-200/70 dark:border-slate-800/70 bg-slate-50/50 dark:bg-slate-900/40 overflow-x-auto">
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                isActive
                  ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Terminal body */}
      <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[230px] flex flex-col justify-between">
        {activeTab === 'overview' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <span className="text-sky-600 dark:text-sky-400 font-semibold">systems</span>
              <span className="text-slate-700 dark:text-slate-200">Rust · Python · Win/Linux NetOps</span>
            </div>
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">mobile</span>
              <span className="text-slate-700 dark:text-slate-200">Kotlin · Jetpack Compose · Flutter</span>
            </div>
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">web</span>
              <span className="text-slate-700 dark:text-slate-200">TypeScript · React · PHP 8 · .NET</span>
            </div>
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <span className="text-amber-600 dark:text-amber-400 font-semibold">pipelines</span>
              <span className="text-slate-700 dark:text-slate-200">Sentinel-2 · OOXML · FFmpeg · Figma</span>
            </div>
            <div className="grid grid-cols-[92px_1fr] gap-2">
              <span className="text-slate-500 dark:text-slate-400 font-semibold">base</span>
              <span className="text-slate-600 dark:text-slate-300">Colombo, Sri Lanka (UTC+5:30)</span>
            </div>
          </div>
        )}

        {activeTab === 'enterprise' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-emerald-500 mr-2">●</span>spillburg-portal.onrender.com</span>
              <span className="text-[11px] text-slate-400">PWA · SQLite</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-emerald-500 mr-2">●</span>slfbc-portal.onrender.com</span>
              <span className="text-[11px] text-slate-400">PHP 8 MVC</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-emerald-500 mr-2">●</span>spillburg-logistics1.onrender.com</span>
              <span className="text-[11px] text-slate-400">RFQ · PDO</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-sky-500 mr-2">●</span>sslanka (Smart Solutions)</span>
              <span className="text-[11px] text-slate-400">TS · Gemini</span>
            </div>
          </div>
        )}

        {activeTab === 'systems' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-sky-500 mr-2">▸</span>RiskGuard (adultcontrol)</span>
              <span className="text-[11px] text-slate-400">Rust · Flutter</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-sky-500 mr-2">▸</span>NetworkOverlap HUD</span>
              <span className="text-[11px] text-slate-400">Python · PySide6</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-sky-500 mr-2">▸</span>Calling Bell</span>
              <span className="text-[11px] text-slate-400">Kotlin · UDP/FCM</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-sky-500 mr-2">▸</span>Volume Buttons Mapper</span>
              <span className="text-[11px] text-slate-400">Kotlin · A11y</span>
            </div>
          </div>
        )}

        {activeTab === 'pipelines' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-amber-500 mr-2">◆</span>Sentinel-2 Mineral Toolkit</span>
              <span className="text-[11px] text-slate-400">Copernicus</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-amber-500 mr-2">◆</span>Corporate Indemnity Engine</span>
              <span className="text-[11px] text-slate-400">Direct-OOXML</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-amber-500 mr-2">◆</span>Digitized Civic OCR Audit</span>
              <span className="text-[11px] text-slate-400">Bilingual BI</span>
            </div>
            <div className="flex items-center justify-between text-slate-700 dark:text-slate-200">
              <span><span className="text-amber-500 mr-2">◆</span>Kinetic Typography Engine</span>
              <span className="text-[11px] text-slate-400">Pillow · FFmpeg</span>
            </div>
          </div>
        )}

        <div className="pt-4 mt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center text-xs text-slate-500 dark:text-slate-400">
          <span>$ shipping reliable systems</span>
          <span className="ml-1.5 inline-block w-2 h-4 rounded-[2px] bg-sky-500 dark:bg-sky-400 animate-cursor" />
        </div>
      </div>
    </div>
  );
};
