import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import products from "../data/products";
import { getWishlist, toggleWishlist } from "../utils/wishlist";

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [wishlistIds, setWishlistIds] = useState(() => getWishlist());

  const location = useLocation();

  // Restore posisi scroll setelah kembali dari Product Detail
  useEffect(() => {
    if (location.state?.restoreScroll !== undefined) {
      const scrollPosition = location.state.restoreScroll;

      requestAnimationFrame(() => {
        window.scrollTo({
          top: scrollPosition,
          left: 0,
          behavior: "instant",
        });
      });

      // Bersihkan state supaya refresh tidak mengulang restore
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleFavoriteClick = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    const updated = toggleWishlist(productId);
    setWishlistIds([...updated]);
  };

  // Simpan posisi scroll sebelum pindah ke halaman detail
  const handleProductClick = () => {
    sessionStorage.setItem(
      "shop_scroll_pos",
      window.scrollY.toString()
    );
  };

  const filteredProducts = products.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.brand &&
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="bg-[#FFFDF9] min-h-screen py-6 sm:py-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header Shop */}
        <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B97891] font-semibold">
            All Treasures
          </span>

          <h1
            className="text-2xl sm:text-4xl font-medium text-[#5C4A44] mt-1"
            style={{ fontFamily: "Playfair Display" }}
          >
            Shop Our Collection
          </h1>

          <p className="mt-1 sm:mt-2 text-[#7A6A65] text-xs sm:text-sm">
            Find your next favorite fairy, cottagecore, or morikei vintage piece.
          </p>

          <div className="mt-4 sm:mt-6 relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Search by dress, brand, or style..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2.5 sm:py-3 pl-10 sm:pl-11 pr-4 bg-white rounded-full border border-[#F3E3E9] text-xs sm:text-sm text-[#5C4A44] placeholder-[#7A6A65]/60 focus:outline-none focus:border-[#D88BAA] shadow-sm transition-all"
            />

            <i className="bi bi-search absolute left-3.5 sm:left-4 top-1/2 -translate-y-1/2 text-[#7A6A65] text-xs sm:text-base"></i>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-[#7A6A65] text-sm">
              No magic treasures found matching "{searchTerm}"
            </p>
          </div>
        ) : (
          /* Grid: 2 Kolom di HP, 3 Kolom di Tablet, 4 Kolom di Desktop */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.map((product) => {
              const isFav = wishlistIds.includes(product.id);

              return (
                <div
                  key={product.id}
                  style={{
                    boxShadow:
                      "0 10px 25px -5px rgba(216, 139, 170, 0.22), 0 8px 10px -6px rgba(0, 0, 0, 0.04)",
                  }}
                  className="bg-white p-2.5 sm:p-4 rounded-2xl sm:rounded-3xl border border-[#F3E3E9] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group relative"
                >
                  <div className="absolute top-3 left-3 right-3 sm:top-6 sm:left-6 sm:right-6 z-10 flex justify-between items-center pointer-events-none">
                    <span className="bg-[#DDEAD8] text-[#60755C] text-[8px] sm:text-[10px] font-medium px-2 py-0.5 sm:py-1 rounded-full shadow-sm pointer-events-auto">
                      {product.badge || "Only One"}
                    </span>

                    <button
                      onClick={(e) =>
                        handleFavoriteClick(e, product.id)
                      }
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center text-xs sm:text-sm transition-all shadow-sm cursor-pointer pointer-events-auto ${
                        isFav
                          ? "bg-[#F3E3E9] border-[#D88BAA] text-[#D88BAA]"
                          : "bg-white/90 border-[#F3E3E9] text-[#7A6A65] hover:text-[#D88BAA]"
                      }`}
                    >
                      <i
                        className={`bi ${
                          isFav
                            ? "bi-heart-fill"
                            : "bi-heart"
                        }`}
                      ></i>
                    </button>
                  </div>

                  {/* Pembungkus Gambar dengan Scale Fix */}
                  <Link
                    to={`/product/${product.id}`}
                    onClick={handleProductClick}
                    className="block overflow-hidden rounded-xl sm:rounded-2xl bg-white mb-2 sm:mb-3 relative w-full h-44 sm:h-64 flex items-center justify-center p-2"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain scale-[1.03] group-hover:scale-108 transition-transform duration-300 transform-gpu"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    />
                  </Link>

                  <div className="flex flex-col flex-1 justify-between">
                    <div>
                      <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-[#B97891] font-semibold">
                        {product.brand || "Curated Piece"}
                      </span>

                      <Link
                        to={`/product/${product.id}`}
                        onClick={handleProductClick}
                      >
                        <h3 className="text-xs sm:text-sm font-medium text-[#5C4A44] line-clamp-1 hover:text-[#D88BAA] transition-colors mt-0.5">
                          {product.name}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-sm font-semibold text-[#D88BAA] mt-0.5 sm:mt-1 mb-2 sm:mb-4">
                        {product.price}
                      </p>
                    </div>

                    <a
                      href={product.shopeeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full text-center py-2 sm:py-2.5 px-2 sm:px-4 rounded-full bg-[#D88BAA] hover:bg-[#C77999] text-white text-[10px] sm:text-xs font-medium transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md"
                    >
                      <i className="bi bi-bag-fill text-[10px] sm:text-xs"></i>
                      Adopt via Shopee
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}