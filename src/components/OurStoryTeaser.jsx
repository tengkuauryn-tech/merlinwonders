import { Link } from "react-router-dom";
import collectionImg from "../assets/images/collection.jpeg";

export default function OurStoryTeaser() {
  return (
    <section className="bg-[#FFFDF9] py-12 md:py-24 border-t border-[#F3E3E9]/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          
          {/* Frame Foto */}
          <div className="w-full md:w-[45%] flex justify-center">
            <div className="relative w-60 h-80 sm:w-72 sm:h-88 md:w-80 md:h-96 rounded-3xl bg-white p-2.5 sm:p-3 shadow-lg border border-[#F3E3E9] transform -rotate-2 hover:rotate-0 transition-transform duration-300">
              
              <span className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 text-[8px] sm:text-[10px] text-[#B97891] font-semibold tracking-widest uppercase bg-white/90 backdrop-blur-sm px-2.5 sm:px-3 py-1 rounded-full border border-[#F3E3E9] shadow-sm">
                Strictly Under 50K ♡
              </span>

              <div className="w-full h-full rounded-2xl overflow-hidden bg-[#F3E3E9]/30 relative">
                <img
                  src={collectionImg}
                  alt="MerlinWonders Collection"
                  className="w-full h-full object-cover brightness-105 contrast-95 saturate-90 transition-all duration-300 hover:scale-105"
                />

                <div className="absolute inset-0 bg-[#F3E3E9]/10 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Konten Teks */}
          <div className="w-full md:w-[55%] text-center md:text-left">
            
            <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#B97891] font-semibold">
              Our Philosophy
            </span>

            <h2 
              className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#5C4A44] mt-2 mb-4 leading-snug" 
              style={{ fontFamily: "Playfair Display" }}
            >
              The Idea Behind MerlinWonders
            </h2>

            <div className="space-y-3.5 sm:space-y-4 text-[#7A6A65] text-xs sm:text-sm md:text-base leading-relaxed">
              <p>
                MerlinWonders began with a simple thought: finding clothes that feel special and affordable shouldn’t be so difficult.
              </p>

              <p className="italic font-medium text-[#5C4A44]">
                We wanted to make it easier to find pieces that feel a little different without spending too much.
              </p>

              <p>
                We carefully handpick pieces with unique details and distinct style, while keeping every single item strictly <strong>under Rp50,000</strong>.
              </p>
            </div>

            <div className="mt-7 sm:mt-8">
              <Link
                to="/our-story"
                className="inline-block px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#D88BAA] hover:bg-[#C77999] text-white font-medium text-[10px] sm:text-xs tracking-wider uppercase shadow-sm hover:shadow-md hover:shadow-[#F3E3E9] transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
              >
                Read Our Full Story 
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}