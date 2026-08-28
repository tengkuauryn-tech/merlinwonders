export default function OurStory() {
  return (
    <main className="min-h-screen bg-[#FFFDF9] py-12 sm:py-16 md:py-24 px-5 sm:px-6 flex items-center justify-center">
      <div className="max-w-2xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#8FAE8B] font-semibold">
            About MerlinWonders
          </span>

          <h1
            className="text-2xl sm:text-3xl md:text-5xl font-medium text-[#5C4A44] mt-3 mb-4 leading-tight"
            style={{ fontFamily: "Playfair Display" }}
          >
            The Story Behind MerlinWonders
          </h1>

          <div className="w-10 sm:w-12 h-[1.5px] bg-[#D88BAA] mx-auto rounded-full"></div>
        </div>

        {/* Narrative Flow */}
        <article className="space-y-5 sm:space-y-6 text-[#6B5B55] text-sm sm:text-base md:text-lg leading-relaxed font-normal">
          
          <p className="first-letter:text-3xl sm:first-letter:text-4xl first-letter:font-serif first-letter:text-[#D88BAA] first-letter:float-left first-letter:mr-2 first-letter:leading-none">
            MerlinWonders began with a simple thought: <strong className="font-semibold text-[#5C4A44]">finding clothes that feel special and affordable shouldn’t be so difficult.</strong>
          </p>

          <p>
            We wanted to make it easier to find pieces that feel a little different without having to spend too much. That simple idea became the starting point for MerlinWonders.
          </p>

          <p>
            Founded by <strong className="font-semibold text-[#5C4A44]">Tengku Auryn Febrina</strong> in June 2025, MerlinWonders started as a small online thrift shop with one simple goal: to find and share pieces that are both fun to wear and easy to afford.
          </p>

          <p>
            Every item is personally selected with attention to its style, character, and overall feel. We don’t simply look for as many pieces as possible. We look for the ones that stand out, feel special, and are worth bringing home.
          </p>

          {/* Statement Highlight Box */}
          <div className="my-8 sm:my-10 py-5 sm:py-6 px-4 sm:px-8 border-y border-[#F3E3E9] text-center bg-[#FFFDF9]">
            <p 
              className="text-lg sm:text-xl md:text-2xl text-[#D88BAA] font-medium leading-snug"
              style={{ fontFamily: "Playfair Display" }}
            >
              "Every piece stays under Rp50,000. No exceptions."
            </p>
          </div>

          <p>
            What started as a small thrift shop has also grown into a personal creative project, bringing together fashion curation, styling, photography, branding, and digital design. It’s something we continue to build and shape along the way, one piece at a time.
          </p>

          <p>
            MerlinWonders is still growing, but the idea behind it has stayed the same: <strong className="font-semibold text-[#5C4A44]">finding something you love shouldn’t have to cost a lot.</strong>
          </p>

          <div className="pt-6 sm:pt-8 text-center">
            <p className="text-[#D88BAA] font-medium text-base sm:text-lg">
              Thank you for wandering into MerlinWonders. ♡
            </p>
          </div>

        </article>

      </div>
    </main>
  );
}