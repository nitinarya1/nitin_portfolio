export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0a0a0f] py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <span className="font-serif text-2xl font-bold gradient-text tracking-tight">NA.</span>
            <p className="text-gray-500 text-sm mt-2 max-w-sm">
              Designing and building digital experiences that scale.
            </p>
          </div>
          
          <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
            <a href="https://github.com/nitinarya1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <a href="https://linkedin.com/in/nitinarya" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="mailto:aryanitinarya07@gmail.com" className="hover:text-white transition-colors">Email</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Nitin Arya. All rights reserved.</p>
          <p>Built with Next.js, Tailwind & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
