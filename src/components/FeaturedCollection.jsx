import { Link } from "react-router-dom";
import products from "../data/products";

function FeaturedCollection() {
  return (
    <section className="bg-[#FFFDF9] py-12 md:py-20 border-t border-[#F3E3E9]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header Title */}
        <div className="text-center mb-8 md:mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#5C4A44]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Featured Collection
          </h2>

          <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm md:text-base px-2">
            Carefully handpicked fairy, cottagecore & morikei treasures.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">
          {products.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="
                group bg-white border border-[#F2E3E8] rounded-xl sm:rounded-2xl overflow-hidden
                hover:-translate-y-1 hover:shadow-lg hover:shadow-[#F3E3E9]/60
                transition-all duration-300 flex flex-col justify-between
              "
            >
              <div className="relative p-2.5 sm:p-4">
                <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 bg-[#DDEAD8] text-[#60755C] text-[8px] sm:text-[10px] font-medium px-2 sm:px-2.5 py-0.5 rounded-full">
                  Only One ✿
                </span>

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-36 sm:h-44 md:h-52 object-contain group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="px-2.5 sm:px-5 pb-3 sm:pb-5 text-center">
                <h3
                  className="text-xs sm:text-sm md:text-base leading-snug text-[#5C4A44] font-medium min-h-[36px] sm:min-h-[44px] flex items-center justify-center"
                  style={{ fontFamily: "Playfair Display" }}
                >
                  {product.name}
                </h3>

                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm md:text-base font-semibold text-[#D88BAA]">
                  {product.price}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="mt-3 sm:mt-4 block w-full text-center py-2 sm:py-2.5 rounded-full border border-[#D88BAA] text-[#D88BAA] text-[10px] sm:text-xs font-medium hover:bg-[#D88BAA] hover:text-white transition-all duration-300 cursor-pointer"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedCollection;