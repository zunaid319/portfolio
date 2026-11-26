export function Footer() {
  return (
    <footer className="py-10 border-t border-neutral-800 bg-[#101010] text-neutral-500 text-xs">
      <div className="container px-4 md:px-8 mx-auto max-w-5xl">
        <div className="flex items-center gap-2 mb-6">
          <span className="font-extrabold tracking-tighter text-xl text-[#E50914]">
            ZUNAID
          </span>
          <span className="text-neutral-600">|</span>
          <span className="text-neutral-400">Creator & Developer Portfolio</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8 text-neutral-400">
          <div className="flex flex-col gap-2">
            <a href="#hero" className="hover:underline">Home</a>
            <a href="#projects" className="hover:underline">Selected Works</a>
          </div>
          <div className="flex flex-col gap-2">
            <a href="#skills" className="hover:underline">My Arsenal</a>
            <a href="#journey" className="hover:underline">Episodes & Journey</a>
          </div>
          <div className="flex flex-col gap-2">
            <a href="#testimonials" className="hover:underline">Client Impact</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
          <div className="flex flex-col gap-2">
            <a href="https://www.fiverr.com/zunaidislam" target="_blank" rel="noopener noreferrer" className="hover:underline">Fiverr Profile</a>
            <span className="text-neutral-600">Location: Remote Global</span>
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Zunaid Islam. All rights reserved.</p>
          <p className="text-neutral-600 text-[11px]">
            Designed with Netflix-inspired cinematic storytelling.
          </p>
        </div>
      </div>
    </footer>
  );
}
