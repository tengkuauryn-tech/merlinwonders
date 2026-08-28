import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products";
import { getWishlist, toggleWishlist } from "../utils/wishlist";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => item.id === parseInt(id) || item.id === id
  );

  const productImages =
    product?.images && product.images.length > 0
      ? product.images
      : [product?.image];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  // SETIAP MASUK HALAMAN DETAIL: scroll ke paling atas
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setCurrentIndex(0);
  }, [id]);

  useEffect(() => {
    if (product) {
      const list = getWishlist();
      setIsFavorite(list.includes(product.id));
    }
  }, [product]);

  const handleFavoriteClick = () => {
    if (!product) return;

    const updatedList = toggleWishlist(product.id);
    setIsFavorite(updatedList.includes(product.id));
  };

  // Back biasa tanpa auto-scroll
  const handleBackToShop = () => {
    navigate(-1);
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();

    setCurrentIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();

    setCurrentIndex((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2
          className="text-2xl font-medium text-[#5C4A44]"
          style={{ fontFamily: "Playfair Display" }}
        >
          Product Not Found
        </h2>

        <p className="text-[#7A6A65] text-sm mt-2 mb-6">
          The item you are looking for doesn't exist or has been adopted.
        </p>

        <button
          onClick={handleBackToShop}
          className="px-6 py-2.5 rounded-full bg-[#D88BAA] text-white text-xs font-medium hover:bg-[#C77999] transition-all cursor-pointer"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF9] min-h-screen pt-3 pb-8">
      <div className="max-w-5xl mx-auto px-4 md:px-6 w-full">

        {/* Card Utama */}
        <div
          style={{
            boxShadow:
              "0 15px 35px -5px rgba(216, 139, 170, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          }}
          className="relative bg-white p-6 md:p-10 rounded-3xl border border-[#F3E3E9]"
        >

          {/* Tombol Back */}
          <button
            onClick={handleBackToShop}
            title="Back to Collection"
            className="absolute top-5 left-5 md:top-6 md:left-6 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#F3E3E9] text-[#5C4A44] hover:bg-[#F3E3E9] hover:text-[#D88BAA] transition-all shadow-sm cursor-pointer"
          >
            <i className="bi bi-arrow-left text-lg"></i>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start pt-8">

            {/* Gallery Kiri */}
            <div className="flex flex-col gap-4">
              <div
                onClick={() => setIsZoomOpen(true)}
                className="relative flex items-center justify-center bg-[#FFFDF9] p-4 md:p-6 rounded-2xl border border-[#F3E3E9]/60 cursor-zoom-in group"
              >
                <span className="absolute top-4 left-4 z-10 bg-[#DDEAD8] text-[#60755C] text-xs font-medium px-3 py-1 rounded-full shadow-sm">
                  {product.badge || "Only One"}
                </span>

                <span className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm text-[#5C4A44] p-2 rounded-full text-xs shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <i className="bi bi-arrows-angle-expand"></i>
                </span>

                <img
                  src={productImages[currentIndex]}
                  alt={`${product.name} view ${currentIndex + 1}`}
                  className="w-full h-72 md:h-96 object-contain transition-all duration-300"
                />

                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={handlePrev}
                      title="Previous Image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#5C4A44] border border-[#F3E3E9] flex items-center justify-center shadow-md transition-all duration-200 cursor-pointer z-10"
                    >
                      <i className="bi bi-chevron-left text-sm"></i>
                    </button>

                    <button
                      onClick={handleNext}
                      title="Next Image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#5C4A44] border border-[#F3E3E9] flex items-center justify-center shadow-md transition-all duration-200 cursor-pointer z-10"
                    >
                      <i className="bi bi-chevron-right text-sm"></i>
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 justify-center md:justify-start overflow-x-auto p-1">
                {productImages.map((imgUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-16 h-16 aspect-square rounded-xl border bg-white p-1.5 overflow-hidden transition-all duration-200 cursor-pointer flex-shrink-0 flex items-center justify-center ${
                      currentIndex === index
                        ? "border-[#D88BAA] ring-2 ring-[#D88BAA]/30 scale-105"
                        : "border-[#F3E3E9] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Info Kanan */}
            <div className="flex flex-col text-left">
              <span className="text-xs uppercase tracking-widest text-[#B97891] font-semibold">
                Curated Treasure
              </span>

              <h1
                className="text-2xl md:text-3xl font-medium text-[#5C4A44] mt-1 mb-2"
                style={{ fontFamily: "Playfair Display" }}
              >
                {product.name}
              </h1>

              <p className="text-2xl font-semibold text-[#D88BAA] mb-6">
                {product.price}
              </p>

              <hr className="border-[#F3E3E9] mb-6" />

              <div className="bg-[#FFFDF9] p-4 rounded-2xl border border-[#F3E3E9] space-y-2.5 text-xs text-[#7A6A65] mb-6">
                <div className="flex items-center gap-2">
                  <strong className="text-[#5C4A44] w-20">
                    Brand:
                  </strong>
                  <span>{product.brand || "-"}</span>
                </div>

                <div className="flex items-center gap-2">
                  <strong className="text-[#5C4A44] w-20">
                    LD (Bust):
                  </strong>
                  <span>{product.ld}</span>
                </div>

                <div className="flex items-center gap-2">
                  <strong className="text-[#5C4A44] w-20">
                    PJ (Length):
                  </strong>
                  <span>{product.pj}</span>
                </div>
              </div>

              {/* Shopee Button */}
              <div className="flex items-center gap-3">
                <a
                  href={product.shopeeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center py-3.5 px-6 rounded-full bg-[#D88BAA] hover:bg-[#C77999] text-white text-xs md:text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <i className="bi bi-bag-fill"></i>
                  Adopt via Shopee
                </a>

                <button
                  onClick={handleFavoriteClick}
                  title="Add to Favorites"
                  className={`w-12 h-12 rounded-full border flex items-center justify-center text-lg transition-all duration-300 cursor-pointer ${
                    isFavorite
                      ? "bg-[#F3E3E9] border-[#D88BAA] text-[#D88BAA]"
                      : "bg-white border-[#F3E3E9] text-[#7A6A65] hover:border-[#D88BAA] hover:text-[#D88BAA]"
                  }`}
                >
                  <i
                    className={`bi ${
                      isFavorite
                        ? "bi-heart-fill"
                        : "bi-heart"
                    }`}
                  ></i>
                </button>
              </div>

              <p className="mt-4 text-[11px] text-[#7A6A65] bg-[#FFFDF9] p-3 rounded-xl border border-[#F3E3E9] leading-relaxed">
                {product.note}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Zoom */}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-6 right-6 text-white text-3xl hover:text-[#D88BAA] transition-colors cursor-pointer z-50"
          >
            <i className="bi bi-x-lg"></i>
          </button>

          {productImages.length > 1 && (
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center text-2xl transition-all cursor-pointer z-50"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          )}

          <div
            className="relative max-w-4xl w-full max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={productImages[currentIndex]}
              alt={product.name}
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />
          </div>

          {productImages.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center text-2xl transition-all cursor-pointer z-50"
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
        </div>
      )}
    </div>
  );
}