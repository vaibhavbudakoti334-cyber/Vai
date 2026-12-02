import {
  ZEPTO_STORE_URL,
  BLINKIT_STORE_URL,
  ZEPTO_LOGO_URL,
  BLINKIT_LOGO_URL,
} from '../utils/cart';

export function AnnouncementBar() {
  return (
    <div className="bg-[#1C1917] text-[#EDE5D8] text-[11px] tracking-[0.2em] uppercase py-2 px-4 text-center font-medium border-b border-[#2B2623]/20">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <span>Freshly baked daily</span>
        <span className="text-[#A89F91]">·</span>
        <span>Order now on</span>
        <a
          href={ZEPTO_STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center px-2 py-0.5 rounded-md bg-white hover:bg-[#FAF5FF] transition-colors"
          title="Order on Zepto"
        >
          <img
            src={ZEPTO_LOGO_URL}
            alt="Zepto"
            className="h-3.5 w-auto object-contain"
          />
        </a>
        <span className="text-[#A89F91]">&amp;</span>
        <a
          href={BLINKIT_STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center px-2 py-0.5 rounded-md bg-white hover:bg-[#FEFCE8] transition-colors"
          title="Order on Blinkit"
        >
          <img
            src={BLINKIT_LOGO_URL}
            alt="Blinkit"
            className="h-3.5 w-auto object-contain"
          />
        </a>
        <span className="hidden md:inline text-[#A89F91]">· 10-minute doorstep delivery</span>
      </div>
    </div>
  );
}
