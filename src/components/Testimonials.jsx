import { useState } from "react";
import testi1 from "../assets/images/testi/testi1.jpg";
import testi2 from "../assets/images/testi/testi2.jpg";
import testi3 from "../assets/images/testi/testi3.jpg";
import testi4 from "../assets/images/testi/testi4.jpg";
import testi5 from "../assets/images/testi/testi5.jpg";
import testi6 from "../assets/images/testi/testi6.jpg";
import testi7 from "../assets/images/testi/testi7.jpg";

const testimonials = [
  { id: 1, image: testi1 },
  { id: 2, image: testi2 },
  { id: 3, image: testi3 },
  { id: 4, image: testi4 },
  { id: 5, image: testi5 },
  { id: 6, image: testi6 },
  { id: 7, image: testi7 },
];

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="bg-[#FFFDF9] py-12 md:py-20 border-t border-[#F3E3E9]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center mb-8 md:mb-12">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-medium text-[#5C4A44]"
            style={{ fontFamily: "Playfair Display" }}
          >
            Love Notes
          </h2>

          <p className="mt-2 text-[#7A6A65] text-xs sm:text-sm md:text-base px-2">
            Real reviews & sweet words from our magical community.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6 items-stretch">
          {testimonials.map((item, index) => {
            const isHidden = !showAll && index >= 4;

            return (
              <div
                key={item.id}
                className={`
                  bg-white p-2 sm:p-3.5 rounded-xl sm:rounded-2xl border border-[#F3E3E9] shadow-sm
                  hover:shadow-md hover:-translate-y-1 transition-all duration-300
                  flex items-center justify-center overflow-hidden
                  ${isHidden ? "hidden" : "block"}
                `}
              >
                <img
                  src={item.image}
                  alt={`Testimonial ${item.id}`}
                  className="w-full h-auto max-h-40 sm:max-h-52 object-contain rounded-lg sm:rounded-xl"
                />
              </div>
            );
          })}

          {showAll && (
            <div className="bg-[#FFFDF9] p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-[#F3E3E9] shadow-sm flex flex-col items-center justify-center text-center min-h-[140px] sm:min-h-[160px] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#F3E3E9] flex items-center justify-center text-[#D88BAA] mb-2 sm:mb-3 shadow-sm">
                <i className="bi bi-heart-fill text-[10px] sm:text-xs"></i>
              </div>

              <h3 
                className="text-sm sm:text-base font-normal text-[#5C4A44] leading-snug tracking-wide" 
                style={{ fontFamily: "Playfair Display", fontStyle: "italic" }}
              >
                Thank You <br /> for Loving Our Pieces
              </h3>

              <p className="text-[9px] sm:text-[11px] text-[#8C7A75] mt-2 leading-relaxed italic max-w-[180px] sm:max-w-[200px]">
                Every adopted item carries <br /> a sweet new story.
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 sm:mt-10 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-full border border-[#D88BAA] text-[#B97891] font-medium text-[10px] sm:text-xs hover:bg-[#D88BAA] hover:text-white transition-all duration-300 shadow-sm hover:shadow cursor-pointer"
          >
            {showAll ? "Show Less" : "Show More Love Notes"}
          </button>
        </div>

      </div>
    </section>
  );
}