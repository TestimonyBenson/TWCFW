import React from 'react';

export default function ServicesPage() {
  const services = [
    { title: 'Navigating Depression', desc: 'Finding light, hope, and renewed strength in the darkest spaces. We walk alongside you to gently lift the heavy veil.' },
    { title: 'Healing from Grief', desc: 'Honoring your loss deeply while gently stepping back into peace. A safe space to process complex emotions at your own pace.' },
    { title: 'Overcoming Anxiety', desc: 'Calming the restless mind and centering your spirit in truth. Learn spiritual and practical tools to regain control.' },
    { title: 'Divorce Recovery', desc: 'Rebuilding your foundation with grace, dignity, and purpose. Rediscover your identity and strength in a new season.' },
    { title: 'Stress Relief', desc: 'Reclaiming your inner calm and releasing the heavy pressures of life. Dedicated time to breathe, decompress, and reset.' }
  ];

  return (
    <div className="py-20 lg:py-32 bg-[#FBF9F6] animate-fade-in min-h-[80vh]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <h1 className="text-xs uppercase tracking-[0.2em] text-[#FF9800]">Areas of Healing</h1>
          <p className="font-serif text-4xl sm:text-5xl text-[#5D4037]">
            Restorative Paths Offered at The Well
          </p>
          <div className="w-16 h-[1px] bg-[#87CEEB] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white border border-[#EAE5DF] p-10 space-y-5 shadow-sm hover:shadow-md hover:border-[#87CEEB]/50 transition-all duration-300 rounded-sm group"
            >
              <div className="w-10 h-10 rounded-full bg-[#87CEEB]/10 text-[#87CEEB] flex items-center justify-center text-sm font-serif italic group-hover:bg-[#FF9800] group-hover:text-white transition-colors duration-300">
                0{index + 1}
              </div>
              <h3 className="font-serif text-2xl text-[#5D4037] tracking-wide">{service.title}</h3>
              <p className="text-[#5D4037]/70 font-light text-base leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}