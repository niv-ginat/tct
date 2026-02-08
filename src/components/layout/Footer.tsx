export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-2xl font-bold text-white">TCT</span>
            <p className="text-sm text-slate-400">
              Serving Africa and the World
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#partners" className="hover:text-white transition-colors">
              Partners
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#technology" className="hover:text-white transition-colors">
              Technology
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} TCT. All rights reserved.
          </p>
        </div>
      </div>

      {/* Bottom Ethiopian stripe */}
      <div className="eth-stripe h-[3px]" />
    </footer>
  );
}
