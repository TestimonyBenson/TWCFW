import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      
      {/* Cinematic Hero Section */}
      <section className="relative flex items-center justify-center py-32 lg:py-56 px-6 overflow-hidden">
        
        {/* Soft-Focus Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1498000455800-4b21c4357757?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}
        />
        
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-[#5D4037]/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FBF9F6]" />

        <div className="max-w-3xl text-center space-y-8 relative z-10 mt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FF9800] font-medium drop-shadow-sm">Welcome to The Well</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl tracking-tight leading-tight text-white drop-shadow-md">
            Step Forward and <br />
            <span className="italic font-normal text-[#87CEEB]">Drink from the Well...</span>
          </h1>
          <p className="text-lg md:text-xl text-[#FBF9F6]/90 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-sm">
            A tranquil sanctuary for spiritual healing, personal renewal, and profound peace.
          </p>
          <div className="pt-8">
            <Link 
              to="/request-consultation" 
              className="bg-[#FF9800] text-white px-8 py-4 text-xs tracking-widest uppercase hover:bg-[#E68A00] shadow-lg transition-all duration-300 inline-block rounded-sm font-medium"
            >
              Request a Private Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* The Vision Section (Remains the same) */}
      <section className="py-24 lg:py-32 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-[#FF9800]">The Sanctuary</h2>
            <p className="font-serif text-3xl sm:text-4xl text-[#5D4037] leading-snug">
              A peaceful place of deep healing.
            </p>
          </div>
          <div className="md:col-span-7 space-y-6 text-[#5D4037]/80 font-light leading-relaxed text-base md:text-lg">
            <p>
              The Wellness Center for Women offers a serene escape from the relentless pressures of everyday life. 
              Through intimate, one-on-one counseling grounded in faith, we provide a safe harbor for you to relax, 
              release your heavy burdens, and step back into alignment.
            </p>
            <blockquote className="border-l-2 border-[#87CEEB] pl-6 my-8 py-2 italic text-[#5D4037] font-serif text-xl">
              Here, women are spiritually empowered by God, guiding them to uncover their true purpose and walk in the certainty that they are deeply loved.
            </blockquote>
            <Link to="/areas-of-healing" className="inline-block border-b border-[#5D4037] pb-1 text-sm uppercase tracking-widest hover:text-[#FF9800] hover:border-[#FF9800] transition-colors mt-4">
              Explore Our Services &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}