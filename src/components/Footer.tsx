export default function Footer() {
  return (
    <footer className="w-full border-t border-brand-clay/20 pt-16 pb-8 bg-[#1A1A1A]">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col items-start">
          <span className="text-xl font-display-xl text-brand-clay mb-4">KATHMANDU NOIR</span>
          <p className="font-body text-[10px] tracking-[0.2em] uppercase text-neutral-500">
            © 2024 KATHMANDU NOIR. MODERN ANCESTRY.
          </p>
        </div>
        
        <div className="flex flex-col gap-4 md:items-center font-body text-[10px] tracking-[0.2em] uppercase text-neutral-500">
          <a href="#" className="hover:text-brand-clay transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-clay transition-colors">Terms of Service</a>
        </div>
        
        <div className="flex flex-col gap-4 md:items-end font-body text-[10px] tracking-[0.2em] uppercase text-neutral-500">
          <a href="#" className="hover:text-brand-clay transition-colors">Careers</a>
          <a href="#" className="hover:text-brand-clay transition-colors">Press Kit</a>
        </div>
      </div>
    </footer>
  );
}
