import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-20 lg:py-32 bg-[#F5F1EB] min-h-[80vh] flex items-center animate-fade-in">
      <div className="max-w-4xl mx-auto px-6 w-full">
        <div className="bg-white border border-[#EAE5DF] shadow-lg p-8 md:p-16 space-y-10 rounded-sm">
          <div className="text-center space-y-4">
            <h1 className="text-xs uppercase tracking-[0.2em] text-[#FF9800]">Intimate & Private</h1>
            <p className="font-serif text-4xl text-[#5D4037]">Begin Your Journey</p>
            <p className="text-base text-[#5D4037]/70 font-light max-w-lg mx-auto">
              Come, relax, and be released from the pressures of life. Fill out the private request below, and we will gracefully reach out to orchestrate your first session.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-16 space-y-6 bg-[#FBF9F6] border border-[#87CEEB]/30 rounded-sm">
              <div className="text-[#FF9800] text-5xl">✓</div>
              <p className="font-serif text-2xl text-[#5D4037]">Your request has been quietly received.</p>
              <p className="text-base text-[#5D4037]/70 font-light">We will connect with you privately very soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-wider text-[#5D4037]/70">Your Name</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="w-full bg-[#FBF9F6] border border-[#EAE5DF] px-4 py-3 text-base focus:outline-none focus:border-[#87CEEB] focus:ring-1 focus:ring-[#87CEEB] transition-all rounded-sm text-[#5D4037]" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-wider text-[#5D4037]/70">Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full bg-[#FBF9F6] border border-[#EAE5DF] px-4 py-3 text-base focus:outline-none focus:border-[#87CEEB] focus:ring-1 focus:ring-[#87CEEB] transition-all rounded-sm text-[#5D4037]" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-wider text-[#5D4037]/70">How can we best care for you?</label>
                <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleInputChange} required placeholder="Feel free to share as much or as little as you like..." className="w-full bg-[#FBF9F6] border border-[#EAE5DF] px-4 py-3 text-base focus:outline-none focus:border-[#87CEEB] focus:ring-1 focus:ring-[#87CEEB] transition-all resize-none placeholder:opacity-40 rounded-sm text-[#5D4037]" />
              </div>
              <div className="pt-6">
                <button type="submit" className="w-full bg-[#FF9800] text-white py-4 text-sm tracking-widest uppercase hover:bg-[#E68A00] transition-all duration-300 rounded-sm shadow-md font-medium">
                  Submit Private Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}