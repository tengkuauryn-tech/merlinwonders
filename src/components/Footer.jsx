import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 md:mt-24 bg-[#FAF6F0] text-[#5C4A44] pt-12 md:pt-16 pb-8 md:pb-10 border-t border-[#F3E3E9]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8">
        
        {/* Col 1: Brand Info */}
        <div className="md:col-span-4 space-y-3 md:space-y-4">
          <h3 
            className="text-xl md:text-2xl font-medium text-[#5C4A44] tracking-tight"
            style={{ fontFamily: "Playfair Display" }}
          >
            MerlinWonders ✿
          </h3>

          <p className="text-xs sm:text-sm text-[#7A6A65] leading-relaxed max-w-xs">
            Handpicked fairy, cottagecore & morikei treasures crafted for romantic souls. Always soft, unique, and budget-friendly.
          </p>

          <div>
            <span className="inline-block text-[10px] sm:text-[11px] font-semibold text-[#B97891] bg-white/80 px-3 py-1 rounded-full border border-[#F3E3E9] shadow-sm">
              Strictly Under Rp50.000 ♡
            </span>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="md:col-span-2">
          <h4 className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B97891] font-semibold mb-3 md:mb-4">
            Navigation
          </h4>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#7A6A65]">
            <li>
              <Link to="/" className="hover:text-[#D88BAA] transition-colors duration-200">
                Home
              </Link>
            </li>

            <li>
              <Link to="/shop" className="hover:text-[#D88BAA] transition-colors duration-200">
                Shop
              </Link>
            </li>

            <li>
              <Link to="/our-story" className="hover:text-[#D88BAA] transition-colors duration-200">
                Our Story
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Shopping Info */}
        <div className="md:col-span-3">
          <h4 className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B97891] font-semibold mb-3 md:mb-4">
            Shopping Info
          </h4>

          <ul className="space-y-2.5 text-xs sm:text-sm text-[#7A6A65]">
            <li className="flex items-center gap-2">
              <i className="bi bi-heart text-[#B97891] text-xs"></i>
              <span>One-of-a-Kind Pieces</span>
            </li>

            <li className="flex items-center gap-2">
              <i className="bi bi-bag-check text-[#B97891] text-xs"></i>
              <span>Checkout via Shopee Only</span>
            </li>

            <li className="flex items-center gap-2">
              <i className="bi bi-credit-card text-[#B97891] text-xs"></i>
              <span>ShopeePay, SeaBank, DANA & GoPay</span>
            </li>

            <li className="flex items-center gap-2">
              <i className="bi bi-box-seam text-[#B97891] text-xs"></i>
              <span>Installment options available</span>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter & Socials */}
        <div className="md:col-span-3 space-y-3 md:space-y-4">
          <h4 className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B97891] font-semibold">
            Stay Updated
          </h4>

          <p className="text-[11px] sm:text-xs text-[#7A6A65] leading-relaxed">
            Get notified on our latest drops & exclusive promos.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex gap-2"
          >
            <input 
              type="email" 
              placeholder="Your email address..." 
              className="w-full min-w-0 text-[11px] sm:text-xs px-3 sm:px-3.5 py-2.5 rounded-full bg-white border border-[#F3E3E9] focus:outline-none focus:border-[#D88BAA] text-[#5C4A44] placeholder-[#A89892]"
            />

            <button 
              type="submit" 
              className="px-3 sm:px-4 py-2.5 bg-[#D88BAA] hover:bg-[#C77999] text-white text-[11px] sm:text-xs font-medium rounded-full shadow-sm transition-all duration-300 flex-shrink-0"
            >
              Join
            </button>
          </form>

          <div className="pt-1 md:pt-2">
            <p className="text-[10px] sm:text-xs uppercase tracking-wider text-[#B97891] font-semibold mb-2">
              Official Channels
            </p>

            <div className="flex items-center gap-2.5">
              
              {/* Instagram */}
              <a 
                href="https://instagram.com/merlin.wonders" 
                target="_blank" 
                rel="noreferrer" 
                title="Instagram: @merlin.wonders"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#F3E3E9] flex items-center justify-center text-[#B97891] hover:bg-[#D88BAA] hover:text-white hover:border-[#D88BAA] transition-all duration-300 shadow-sm"
              >
                <i className="bi bi-instagram text-xs sm:text-sm"></i>
              </a>

              {/* Carousell */}
              <a 
                href="https://id.carousell.com/u/merlinwonders/" 
                target="_blank" 
                rel="noreferrer" 
                title="Carousell: merlinwonders"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#F3E3E9] flex items-center justify-center text-[#B97891] hover:bg-[#D88BAA] hover:text-white hover:border-[#D88BAA] transition-all duration-300 shadow-sm"
              >
                <i className="bi bi-shop text-xs sm:text-sm"></i>
              </a>

              {/* Shopee */}
              <a 
                href="https://shopee.co.id/merlinwonders" 
                target="_blank" 
                rel="noreferrer" 
                title="Shopee: merlinwonders"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#F3E3E9] flex items-center justify-center text-[#B97891] hover:bg-[#D88BAA] hover:text-white hover:border-[#D88BAA] transition-all duration-300 shadow-sm"
              >
                <i className="bi bi-bag-heart text-xs sm:text-sm"></i>
              </a>

            </div>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 mt-10 md:mt-14 pt-5 md:pt-6 border-t border-[#F3E3E9] text-center text-[10px] sm:text-xs text-[#9E8B85]">
        <p>© 2026 MerlinWonders. All rights reserved. Built with love</p>
      </div>
    </footer>
  );
}