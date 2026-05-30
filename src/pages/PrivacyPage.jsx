import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="py-20 lg:py-32 bg-[#FBF9F6] animate-fade-in min-h-[80vh]">
      <div className="max-w-3xl mx-auto px-6 space-y-8 text-[#5D4037]">
        <h1 className="font-serif text-4xl sm:text-5xl border-b border-[#EAE5DF] pb-6">Privacy Policy</h1>
        
        <div className="space-y-6 text-[#5D4037]/80 font-light leading-relaxed text-sm md:text-base">
          <p>Effective Date: {new Date().toLocaleDateString()}</p>
          
          <h2 className="font-serif text-2xl text-[#5D4037] pt-4">1. Information We Collect</h2>
          <p>At The Wellness Center for Women, your privacy and confidentiality are our highest priority. We collect personal information, such as your name, email address, and any deeply personal details you choose to share in your consultation request form, solely for the purpose of communicating with you and orchestrating your care.</p>
          
          <h2 className="font-serif text-2xl text-[#5D4037] pt-4">2. How We Use Your Information</h2>
          <p>Your data is used strictly to respond to your inquiries, schedule one-on-one counseling sessions, and ensure we provide a safe, personalized sanctuary for your healing journey. We do not use your information for external marketing purposes.</p>
          
          <h2 className="font-serif text-2xl text-[#5D4037] pt-4">3. Data Protection and Sharing</h2>
          <p>As a private counseling practice, we hold your information in strict confidence. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties under any circumstances, except where explicitly required by law.</p>
          
          <h2 className="font-serif text-2xl text-[#5D4037] pt-4">4. Contact Us</h2>
          <p>If you have any questions regarding this privacy policy or how your data is handled, please use our secure Private Consultation form to reach out.</p>
        </div>
      </div>
    </div>
  );
}