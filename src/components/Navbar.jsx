import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingBag, FaBars, FaTimes } from "react-icons/fa";
import { getWishlist } from "../utils/wishlist";

function Navbar() {
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dropdownBagRef = useRef(null);

  const updateCount = () => {
    const list = getWishlist();
    setWishlistCount(list ? list.length : 0);
  };

  useEffect(() => {
    updateCount();
    window.addEventListener("wishlistUpdated", updateCount);

    return () => {
      window.removeEventListener("wishlistUpdated", updateCount);
    };
  }, []);

  // Close dropdown bag saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownBagRef.current && !dropdownBagRef.current.contains(event.target)) {
        setIsBagOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF9]/90 backdrop-blur-md border-b border-[#F3E6EB] w-full overflow-x-clip">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-18 px-4 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl sm:text-3xl font-bold text-[#D88BAA] hover:text-[#C77999] transition-all duration-300 truncate"
          style={{ fontFamily: "Cormorant Garamond" }}
        >
          MerlinWonders
        </Link>

        {/* Nav Links Desktop */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-[15px] font-medium text-[#5C5C5C]">
          <Link to="/" className="hover:text-[#8FAE8B] transition duration-300">Home</Link>
          <Link to="/shop" className="hover:text-[#8FAE8B] transition duration-300">Collection</Link>
          <Link to="/our-story" className="hover:text-[#8FAE8B] transition duration-300">Our Story</Link>
        </nav>

        {/* Icons & Mobile Toggle */}
        <div className="flex items-center gap-4 sm:gap-6 text-lg sm:text-xl text-[#5C5C5C]">

          {/* Wishlist */}
          <Link to="/wishlist" className="relative hover:text-[#D88BAA] transition duration-300" title="Wishlist">
            <FaHeart />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2.5 bg-[#D88BAA] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Bag Dropdown */}
          <div className="relative" ref={dropdownBagRef}>
            <button
              onClick={() => setIsBagOpen(!isBagOpen)}
              className="hover:text-[#D88BAA] transition duration-300 cursor-pointer flex items-center"
              title="Marketplaces"
            >
              <FaShoppingBag />
            </button>

            {isBagOpen && (
              <div className="absolute right-0 mt-3 w-44 sm:w-48 bg-white border border-[#F3E6EB] rounded-2xl shadow-lg py-2 z-50 text-sm">
                <div className="px-4 py-1.5 text-[11px] font-semibold text-[#8FAE8B] uppercase tracking-wider">
                  Adopt via
                </div>
                <a
                  href="https://shopee.co.id/merlinwonders"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsBagOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-[#5C5C5C] hover:bg-[#FFFDF9] hover:text-[#EE4D2D] transition-colors font-medium"
                >
                  <span className="w-2 h-2 rounded-full bg-[#EE4D2D]"></span>
                  Shopee
                </a>
                <a
                  href="https://id.carousell.com/merlinwonders"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsBagOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-[#5C5C5C] hover:bg-[#FFFDF9] hover:text-[#D71921] transition-colors font-medium"
                >
                  <span className="w-2 h-2 rounded-full bg-[#D71921]"></span>
                  Carousell
                </a>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-xl text-[#5C5C5C] focus:outline-none ml-1"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Navigation Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#FFFDF9] border-b border-[#F3E6EB] px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#5C5C5C]">
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#D88BAA] py-1 transition-colors"
          >
            Home
          </Link>
          <Link
            to="/shop"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#D88BAA] py-1 transition-colors"
          >
            Collection
          </Link>
          <Link
            to="/our-story"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[#D88BAA] py-1 transition-colors"
          >
            Our Story
          </Link>
        </div>
      )}
    </header>
  );
}

export default Navbar;