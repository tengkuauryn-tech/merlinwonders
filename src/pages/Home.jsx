import { Link } from "react-router-dom";
import background from "../assets/images/hero-bg.png";
import logo from "../assets/images/merlinwonders-logo.png";
import FeaturedCollection from "../components/FeaturedCollection";
import WhyMerlinWonders from "../components/WhyMerlinWonders";
import OurStoryTeaser from "../components/OurStoryTeaser";
import Testimonials from "../components/Testimonials";

function Home() {
  return (
    <main className="relative z-10">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        
        {/* Background Image */}
        <img
          src={background}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />

        {/* Overlay Soft */}
        <div className="absolute inset-0 bg-white/30"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center px-5 sm:px-6 py-20 sm:py-24 md:py-28">
          
          {/* Logo */}
          <img
            src={logo}
            alt="MerlinWonders"
            className="w-36 sm:w-44 md:w-48 mb-4 sm:mb-5"
          />

          <p className="uppercase tracking-[3px] sm:tracking-[5px] text-[#8FAE8B] text-[10px] sm:text-xs md:text-sm font-medium">
            Fairy • Cottagecore • Morikei
          </p>

          <h1 
            className="mt-5 sm:mt-6 text-3xl sm:text-4xl md:text-5xl text-[#5C4A44] leading-tight"
            style={{ fontFamily: "Playfair Display" }}
          >
            Curated Pieces for Dreamy Souls
          </h1>

          <p className="mt-6 sm:mt-8 max-w-2xl text-gray-600 leading-6 sm:leading-8 text-sm sm:text-base md:text-lg px-1">
            Carefully curated fairy, cottagecore, and morikei treasures to
            bring softness, charm, and a little everyday magic to your
            wardrobe.
          </p>

          {/* Button Link to Shop */}
          <Link
            to="/shop"
            className="
              mt-7 sm:mt-8
              px-7 sm:px-8
              py-3 sm:py-3.5
              rounded-full
              bg-[#D88BAA]
              hover:bg-[#C77999]
              text-white
              font-medium
              text-sm sm:text-base
              shadow-md
              hover:shadow-lg
              hover:shadow-[#F3E3E9]
              transform
              hover:-translate-y-0.5
              hover:scale-105
              transition-all
              duration-300
              ease-in-out
              inline-block
            "
          >
            Explore Collection
          </Link>
        </div>

        {/* Bottom Fade Gradient */}
        <div
          className="
            absolute
            bottom-0
            left-0
            w-full
            h-20 sm:h-24
            bg-gradient-to-b
            from-transparent
            to-[#FFFDF9]
            pointer-events-none
          "
        ></div>
      </section>

      {/* FEATURED COLLECTION WITH ID */}
      <section id="featured-collection" className="scroll-mt-10">
        <FeaturedCollection />
      </section>

      {/* OTHER SECTIONS */}
      <WhyMerlinWonders />
      <OurStoryTeaser />
      <Testimonials />
      
    </main>
  );
}

export default Home;