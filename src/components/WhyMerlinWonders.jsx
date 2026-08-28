function WhyMerlinWonders() {
  return (
    <section className="bg-[#FFFDF9] py-16 md:py-32 border-t border-[#F3E3E9]/40 flex items-center justify-center min-h-[60vh]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 w-full">
        
        {/* Header Title */}
        <div className="text-center mb-10 md:mb-16">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#5C4A44]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Why MerlinWonders?
          </h2>

          <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm md:text-base px-2">
            Little things that make every piece feel a little more magical.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-12">
          
          {/* Carefully Curated */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F3E3E9] flex items-center justify-center shadow-sm">
              <i className="bi bi-flower1 text-xl sm:text-2xl text-[#B97891]"></i>
            </div>

            <h3
              className="mt-4 sm:mt-5 text-base sm:text-lg font-medium text-[#5C4A44]"
              style={{ fontFamily: "Playfair Display" }}
            >
              Carefully Curated
            </h3>

            <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm leading-relaxed max-w-xs">
              Thoughtfully picked <br /> to make your day extra special.
            </p>
          </div>

          {/* Little & Limited */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F3E3E9] flex items-center justify-center shadow-sm">
              <i className="bi bi-stars text-xl sm:text-2xl text-[#B97891]"></i>
            </div>

            <h3
              className="mt-4 sm:mt-5 text-base sm:text-lg font-medium text-[#5C4A44]"
              style={{ fontFamily: "Playfair Display" }}
            >
              Little & Limited
            </h3>

            <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm leading-relaxed max-w-xs">
              Rare and limited treasures <br /> you won't find anywhere else.
            </p>
          </div>

          {/* Affordable */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F3E3E9] flex items-center justify-center shadow-sm">
              <i className="bi bi-heart text-xl sm:text-2xl text-[#B97891]"></i>
            </div>

            <h3
              className="mt-4 sm:mt-5 text-base sm:text-lg font-medium text-[#5C4A44]"
              style={{ fontFamily: "Playfair Display" }}
            >
              Affordable
            </h3>

            <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm leading-relaxed max-w-xs">
              Lovely finds, <br /> all under Rp50,000.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyMerlinWonders;