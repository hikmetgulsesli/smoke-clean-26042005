// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Başlangıç Durumu (Boş)
//
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

interface BaslangicDurumuBosProps {
  onIncrement?: () => void;
  onDecrement?: () => void;
  onReset?: () => void;
}

export function BaslangicDurumuBos({ onIncrement, onDecrement, onReset }: BaslangicDurumuBosProps) {
  return (
    <>
      {/*  TopAppBar  */}
      <header className="bg-slate-950 dark:bg-[#0b1326] docked full-width top-0 z-40 relative">
        {/*  Separation Logic via background tonal shift  */}
        <div className="bg-[#131b2e] absolute bottom-0 left-0 w-full h-[1px] opacity-0"></div>
        <div className="flex justify-between items-center w-full px-6 py-4 flat no shadows">
          <div className="text-lg font-black tracking-tighter text-blue-200 dark:text-[#b4c5ff]">SAYAÇ</div>
          <div className="flex gap-4">
            <button
              className="text-blue-200 dark:text-[#b4c5ff] hover:bg-slate-800 dark:hover:bg-[#222a3d] transition-colors scale-95 active:scale-90 transition-transform p-2 rounded-lg"
              aria-label="Ayarlar"
              onClick={() => { window.location.hash = '#settings'; }}
            >
              <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>settings</span>
            </button>
          </div>
        </div>
      </header>
      {/*  Main Content Canvas  */}
      <main className="flex-grow flex flex-col md:flex-row items-center justify-center p-6 md:p-12 pb-24 md:pb-12 gap-12 relative overflow-hidden">
        {/*  Ambient background glows for 'Instrument' aesthetic  */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>
        {/*  The Counter Card (Instrument Console)  */}
        <div className="w-full max-w-2xl bg-surface-container-high rounded-[2rem] p-8 md:p-16 flex flex-col md:flex-row items-center md:items-start justify-between relative z-10 before:absolute before:inset-0 before:rounded-[2rem] before:ring-1 before:ring-outline-variant/15">
          {/*  Value Area (Left Asymmetric)  */}
          <div className="flex flex-col items-center md:items-start mb-12 md:mb-0 relative">
            <span className="text-tertiary font-label text-[12px] font-semibold tracking-[0.2em] uppercase mb-4 opacity-70">Mevcut Değer</span>
            <div className="relative">
              {/*  The Hero Value  */}
              <div
                className="font-display text-[5rem] md:text-[8rem] font-bold leading-none tracking-tighter text-on-surface"
                data-testid="counter-display"
                aria-live="polite"
                aria-atomic="true"
              >
                0
              </div>
            </div>
            {/*  Empty State Message  */}
            <div className="mt-8 flex items-center gap-2 text-tertiary-container">
              <span className="material-symbols-outlined text-[16px]">info</span>
              <p className="font-body text-[14px]">Başlamak için butonları kullanın</p>
            </div>
          </div>
          {/*  Controls Area (Right Stacked)  */}
          <div className="flex flex-row md:flex-col gap-4 md:gap-6 w-full md:w-auto mt-auto">
            {/*  Artır (Primary)  */}
            <button
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-b from-primary-container to-[#1d4ed8] text-on-primary-container rounded-xl px-8 py-5 md:py-6 shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:brightness-110 active:scale-95 transition-all group"
              onClick={onIncrement}
              aria-label="Artır"
              accessKey="a"
              data-testid="increment-btn"
            >
              <span className="material-symbols-outlined text-[24px] font-light group-hover:-translate-y-1 transition-transform">add</span>
              <span className="font-title text-[18px] font-medium tracking-wide">Artır</span>
            </button>
            {/*  Azalt (Secondary)  */}
            <button
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-secondary-container text-on-secondary-container rounded-xl px-8 py-5 md:py-6 hover:brightness-110 active:scale-95 transition-all group relative overflow-hidden before:absolute before:inset-0 before:ring-1 before:ring-outline-variant/15 before:rounded-xl"
              onClick={onDecrement}
              aria-label="Azalt"
              accessKey="z"
              data-testid="decrement-btn"
            >
              <span className="material-symbols-outlined text-[24px] font-light group-hover:translate-y-1 transition-transform">remove</span>
              <span className="font-title text-[18px] font-medium tracking-wide">Azalt</span>
            </button>
            {/*  Sıfırla (Tertiary Ghost)  */}
            <button
              className="hidden md:flex items-center justify-center gap-2 text-tertiary hover:bg-surface-variant hover:text-on-surface rounded-xl px-8 py-4 mt-4 transition-colors active:scale-95"
              onClick={onReset}
              aria-label="Sıfırla"
              accessKey="s"
              data-testid="reset-btn"
            >
              <span className="material-symbols-outlined text-[20px]">refresh</span>
              <span className="font-label text-[14px] font-semibold tracking-wider uppercase">Sıfırla</span>
            </button>
          </div>
          {/*  Mobile Sıfırla (Absolute positioning for mobile layout)  */}
          <button
            className="md:hidden absolute top-8 right-8 text-tertiary hover:bg-surface-variant p-3 rounded-xl transition-colors"
            onClick={onReset}
            aria-label="Sıfırla"
            data-testid="reset-btn-mobile"
          >
            <span className="material-symbols-outlined">refresh</span>
          </button>
        </div>
      </main>
      {/*  BottomNavBar (Mobile Only)  */}
      <nav className="md:hidden bg-slate-950 dark:bg-[#0b1326] docked full-width bottom-0 z-50 fixed bottom-0 left-0 w-full flex justify-around items-center h-16 px-12">
        {/*  Tonal Separation  */}
        <div className="bg-[#131b2e] absolute top-0 left-0 w-full h-[1px] opacity-0"></div>
        {/*  SAYAÇ (Active)  */}
        <a className="flex flex-col items-center justify-center text-blue-200 dark:text-[#b4c5ff] border-t-2 border-blue-400 opacity-80 active:opacity-100 transition-opacity w-20 h-full pt-1" href="#counter">
          <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 1"}}>timer</span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em]">SAYAÇ</span>
        </a>
        {/*  GEÇMİŞ (Inactive)  */}
        <a className="flex flex-col items-center justify-center text-slate-600 dark:text-[#5e6e85] hover:text-blue-100 transition-colors opacity-80 active:opacity-100 transition-opacity w-20 h-full" href="#history">
          <span className="material-symbols-outlined mb-1" style={{fontVariationSettings: "'FILL' 0"}}>history</span>
          <span className="font-['Inter'] text-[10px] font-bold tracking-[0.2em]">GEÇMİŞ</span>
        </a>
      </nav>
    </>
  );
}
