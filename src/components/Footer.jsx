{/* Footer */}
      <footer className="bg-[#5D4037] text-[#FBF9F6] text-xs tracking-wider py-12 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4 opacity-80">
            <p>© {new Date().getFullYear()} The Wellness Center. All Rights Reserved.</p>
            <span className="hidden sm:inline">|</span>
            <Link to="/privacy-policy" className="hover:text-[#FF9800] transition-colors">Privacy Policy</Link>
          </div>
          <p className="italic font-serif text-sm text-[#87CEEB]">"Step Forward and Drink from the Well..."</p>
        </div>
      </footer>