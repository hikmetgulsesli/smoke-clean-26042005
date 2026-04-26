// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Hata Durumu (Sessiz Fallback)
//
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useEffect, useMemo } from 'react';

interface HataDurumuSessizFallbackProps {
  onIncrement?: () => void;
  onDecrement?: () => void;
  onReset?: () => void;
}

export function HataDurumuSessizFallback({ onIncrement, onDecrement, onReset }: HataDurumuSessizFallbackProps) {
  const formatted = useMemo(() => new Intl.NumberFormat('tr-TR').format(0), []);

  useEffect(() => {
    console.warn('localStorage erişilemez, sessiz fallback modunda çalışılıyor');
  }, []);

  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-error-container/10 to-surface-dim pointer-events-none"></div>
      <main className="relative z-10 flex flex-col items-center justify-center w-full max-w-md px-6 py-12 gap-12">
        <div className="text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-error-container/20 flex items-center justify-center mb-2">
            <span className="material-symbols-outlined text-error text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>cloud_off</span>
          </div>
          <h1 className="text-[28px] font-semibold text-error tracking-tight font-headline">Veri Kaydedilemedi</h1>
          <p className="text-[16px] font-normal text-on-surface-variant font-body leading-relaxed max-w-[300px]">
            Yerel depolama (localStorage) erişilemez durumda, ancak sayaç çalışmaya devam edecek.
          </p>
        </div>
        <div className="bg-surface-container-high w-full rounded-xl p-8 flex flex-col items-center gap-8 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative">
          <div className="absolute -top-3 right-4 bg-error-container text-on-error-container px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center gap-1 shadow-lg">
            <span className="material-symbols-outlined text-[14px]">warning</span> Çevrimdışı Mod
          </div>
          <div
            className="text-[56px] font-bold text-on-surface font-display tracking-tighter leading-none py-4"
            data-testid="counter-display"
            aria-live="polite"
            aria-atomic="true"
          >
            {formatted}
          </div>
          <div className="flex items-center gap-4 w-full justify-center">
            <button
              className="w-16 h-16 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center hover:bg-error-container transition-colors active:scale-95"
              onClick={onDecrement}
              aria-label="Azalt"
              accessKey="z"
              data-testid="decrement-btn"
            >
              <span className="material-symbols-outlined text-2xl font-bold">remove</span>
            </button>
            <button
              className="w-20 h-20 rounded-xl bg-primary-container bg-gradient-to-b from-primary-container to-inverse-primary text-on-primary-container flex items-center justify-center shadow-lg hover:brightness-110 transition-all active:scale-95"
              onClick={onIncrement}
              aria-label="Artır"
              accessKey="a"
              data-testid="increment-btn"
            >
              <span className="material-symbols-outlined text-4xl font-bold">add</span>
            </button>
          </div>
          <button
            className="text-[12px] font-semibold text-tertiary tracking-wider uppercase hover:bg-surface-variant px-4 py-2 rounded-lg transition-colors mt-2"
            onClick={onReset}
            aria-label="Sıfırla"
            accessKey="s"
            data-testid="reset-btn"
          >
            Sıfırla
          </button>
        </div>
      </main>
      <div className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-12 bg-slate-950 dark:bg-[#0b1326]">
        <div className="flex flex-col items-center justify-center text-blue-200 dark:text-[#b4c5ff] border-t-2 border-blue-400 opacity-80 active:opacity-100 transition-opacity w-full h-full">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>timer</span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em] mt-1">SAYAÇ</span>
        </div>
        <div className="flex flex-col items-center justify-center text-slate-600 dark:text-[#5e6e85] hover:text-blue-100 transition-colors w-full h-full">
          <span className="material-symbols-outlined">history</span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em] mt-1">GEÇMİŞ</span>
        </div>
      </div>
    </>
  );
}
