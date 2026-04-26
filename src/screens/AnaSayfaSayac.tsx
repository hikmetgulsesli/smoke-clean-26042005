// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ana Sayfa (Sayaç)
//
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useMemo } from 'react';

interface AnaSayfaSayacProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export function AnaSayfaSayac({ value, onIncrement, onDecrement, onReset }: AnaSayfaSayacProps) {
  const formatted = useMemo(() => new Intl.NumberFormat('tr-TR').format(value), [value]);

  return (
    <>
      {/*  TopAppBar  */}
      <header className="flex justify-between items-center w-full px-6 py-4 bg-slate-950 dark:bg-[#0b1326] docked full-width top-0 bg-[#131b2e] flat no shadows z-40 fixed">
        <div className="flex-1"></div>
        <h1 className="font-['Inter'] uppercase tracking-widest text-[10px] font-bold text-blue-200 dark:text-[#b4c5ff] text-lg font-black tracking-tighter">SAYAÇ</h1>
        <div className="flex-1 flex justify-end">
          <button
            className="text-blue-200 dark:text-[#b4c5ff] hover:bg-slate-800 dark:hover:bg-[#222a3d] transition-colors scale-95 active:scale-90 transition-transform p-2 rounded-full flex items-center justify-center focus:outline-none"
            aria-label="Ayarlar"
            onClick={() => { window.location.hash = '#settings'; }}
          >
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>settings</span>
          </button>
        </div>
      </header>
      {/*  Main Canvas  */}
      <main className="flex-1 flex items-center justify-center px-4 pt-20 pb-20 relative">
        {/*  Ambient Blur  */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-30">
          <div className="w-96 h-96 bg-primary-container rounded-full blur-[120px]"></div>
        </div>
        {/*  The Instrument (Counter Card)  */}
        <div className="bg-surface-container-high rounded-[2rem] w-full max-w-md aspect-square flex flex-col p-10 relative z-10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] md:flex-row md:aspect-auto md:h-96 md:max-w-3xl overflow-hidden group">
          {/*  Value Display  */}
          <div className="flex-1 flex flex-col justify-center items-start pl-4 md:pl-12">
            <span className="font-label text-[12px] font-semibold text-tertiary tracking-[0.2em] mb-2 uppercase opacity-70">Güncel Değer</span>
            <div
              className="font-display text-[5rem] md:text-[8rem] font-bold leading-none text-on-surface tracking-tighter"
              style={{fontFeatureSettings: "'tnum'"}}
              data-testid="counter-display"
              aria-live="polite"
              aria-atomic="true"
            >
              {formatted}
            </div>
          </div>
          {/*  Controls (Asymmetric)  */}
          <div className="mt-auto md:mt-0 md:w-1/3 flex md:flex-col justify-between md:justify-center items-center md:items-end gap-4 p-4">
            {/*  Increase Action  */}
            <button
              className="flex-1 md:flex-none md:w-full h-24 md:h-32 bg-gradient-to-br from-primary-container to-[#1a4bba] hover:to-[#1e58db] rounded-3xl flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none shadow-[0_8px_16px_rgba(37,99,235,0.2)]"
              onClick={onIncrement}
              aria-label="Artır"
              accessKey="a"
              data-testid="increment-btn"
            >
              <span className="material-symbols-outlined text-on-primary-container text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>add</span>
              <span className="font-label text-[14px] font-semibold text-on-primary-container tracking-wider">Artır</span>
            </button>
            <div className="flex flex-col gap-4 flex-1 md:flex-none md:w-full h-24 md:h-auto justify-between md:justify-end">
              {/*  Decrease Action  */}
              <button
                className="flex-1 md:h-16 bg-secondary-container hover:bg-[#a00110] rounded-2xl flex items-center justify-center gap-3 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none px-4"
                onClick={onDecrement}
                aria-label="Azalt"
                accessKey="z"
                data-testid="decrement-btn"
              >
                <span className="material-symbols-outlined text-on-secondary-container text-xl" style={{fontVariationSettings: "'FILL' 1"}}>remove</span>
                <span className="font-label text-[12px] font-semibold text-on-secondary-container tracking-wider hidden md:block">Azalt</span>
              </button>
              {/*  Reset Action  */}
              <button
                className="flex-1 md:h-16 bg-transparent hover:bg-surface-variant rounded-2xl flex items-center justify-center gap-3 transition-all duration-200 focus:outline-none border border-outline-variant/15 hover:border-transparent px-4 group/reset"
                onClick={onReset}
                aria-label="Sıfırla"
                accessKey="s"
                data-testid="reset-btn"
              >
                <span className="material-symbols-outlined text-tertiary group-hover/reset:text-on-surface transition-colors text-xl" style={{fontVariationSettings: "'FILL' 0"}}>restart_alt</span>
                <span className="font-label text-[12px] font-semibold text-tertiary group-hover/reset:text-on-surface tracking-wider hidden md:block transition-colors">Sıfırla</span>
              </button>
            </div>
          </div>
          {/*  Subtle Overlay Texture  */}
          <div className="absolute inset-0 pointer-events-none rounded-[2rem] border border-outline-variant/10"></div>
        </div>
      </main>
      {/*  BottomNavBar  */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-12 bg-slate-950 dark:bg-[#0b1326] bg-[#131b2e] flat no shadows md:hidden">
        <a className="flex flex-col items-center justify-center text-blue-200 dark:text-[#b4c5ff] border-t-2 border-blue-400 h-full w-24 hover:text-blue-100 transition-colors opacity-80 active:opacity-100 transition-opacity" href="#counter">
          <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 1"}}>timer</span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em] uppercase">SAYAÇ</span>
        </a>
        <a className="flex flex-col items-center justify-center text-slate-600 dark:text-[#5e6e85] h-full w-24 hover:text-blue-100 transition-colors opacity-80 active:opacity-100 transition-opacity" href="#history">
          <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 0"}}>history</span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em] uppercase">GEÇMİŞ</span>
        </a>
      </nav>
    </>
  );
}
