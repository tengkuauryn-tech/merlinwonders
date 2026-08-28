import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import { getWishlist, toggleWishlist } from "../utils/wishlist";

export default function Wishlist() {
  const [favoriteProducts, setFavoriteProducts] = useState([]);

  const loadWishlist = () => {
    const favoriteIds = getWishlist();
    const filtered = products.filter((item) => favoriteIds.includes(item.id));
    setFavoriteProducts(filtered);
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleRemove = (productId) => {
    toggleWishlist(productId);
    loadWishlist();
  };

  return (
    <div className="bg-[#FFFDF9] min-h-screen py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title Section */}
        <div className="text-center mb-8 md:mb-10">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#5C4A44]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Your Wishlist
          </h1>

          <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm">
            Saved treasures waiting for their new home.
          </p>
        </div>

        {/* Empty State */}
        {favoriteProducts.length === 0 ? (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#F3E3E9] p-8 sm:p-12 text-center max-w-md mx-auto shadow-sm">
            <i className="bi bi-heart text-3xl sm:text-4xl text-[#D88BAA] block mb-3 opacity-60"></i>

            <h3 className="text-base sm:text-lg font-medium text-[#5C4A44]">
              Your wishlist is empty
            </h3>

            <p className="text-[11px] sm:text-xs text-[#7A6A65] mt-1 mb-5 sm:mb-6">
              You haven't saved any treasures to your wishlist yet.
            </p>

            <Link
              to="/shop"
              className="px-5 sm:px-6 py-2.5 rounded-full bg-[#D88BAA] hover:bg-[#C77999] text-white text-[11px] sm:text-xs font-medium transition-all inline-block"
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          /* Wishlist Grid */
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6">
            {favoriteProducts.map((product) => (
              <div
                key={product.id}
                className="relative bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-[#F3E3E9] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(product.id)}
                  title="Remove from Wishlist"
                  className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-[#F3E3E9] text-[#7A6A65] hover:text-[#D88BAA] flex items-center justify-center text-xs sm:text-sm transition-all border border-[#F3E3E9] cursor-pointer"
                >
                  <i className="bi bi-trash"></i>
                </button>

                {/* Product Image */}
                <Link
                  to={`/product/${product.id}`}
                  className="block overflow-hidden rounded-lg sm:rounded-xl bg-white p-1.5 sm:p-2 mb-2 sm:mb-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 sm:h-48 md:h-56 object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                {/* Info & Action */}
                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[8px] sm:text-[10px] uppercase tracking-wider text-[#B97891] font-semibold">
                      {product.brand || "Curated Piece"}
                    </span>

                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-xs sm:text-sm font-medium text-[#5C4A44] line-clamp-1 hover:text-[#D88BAA] transition-colors mt-0.5">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-xs sm:text-sm font-semibold text-[#D88BAA] mt-1 mb-3 sm:mb-4">
                      {product.price}
                    </p>
                  </div>

                  <a
                    href={product.shopeeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-center py-2 sm:py-2.5 px-2 sm:px-4 rounded-full bg-[#EE4D2D] hover:bg-[#E03D1D] text-white text-[9px] sm:text-xs font-medium transition-all flex items-center justify-center gap-1.5"
                  >
                    <i className="bi bi-bag-check-fill"></i>
                    Adopt via Shopee
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}