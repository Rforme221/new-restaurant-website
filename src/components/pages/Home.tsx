import { motion } from 'motion/react';
import PlaceholderImage from '../PlaceholderImage';
import { ArrowRight, Quote } from 'lucide-react';
import momoImage from '../../../image/momo.jpg';
import samayBajiImage from '../../../image/samay_baji.png';
import choilaImage from '../../../image/choila.png';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 pb-xl"
    >
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-6 min-h-[80vh] flex items-center relative py-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full relative z-10">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h1 className="font-display-xl text-6xl md:text-7xl mb-8 leading-[1.1] tracking-tight">
              Modern<br/>Ancestry
            </h1>
            <p className="font-body text-lg text-on-surface-variant mb-10 max-w-[400px] leading-relaxed">
              Bridging the raw, earth-bound textures of traditional Nepalese architecture with the disciplined restraint of contemporary luxury.
            </p>
            <button className="w-fit border border-brand-brass text-brand-brass font-body uppercase tracking-[0.2em] text-xs px-10 py-5 hover:bg-brand-clay/10 transition-all duration-300">
              Reserve a Table
            </button>
          </div>
          
          <div className="lg:col-span-7 relative h-[500px] lg:h-[700px]">
            <div className="absolute inset-0 border border-outline/30 translate-x-4 translate-y-4"></div>
            <img 
              src={momoImage} 
              alt="Traditional Nepalese Momos" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Featured Menu Items */}
      <section className="max-w-[1200px] mx-auto px-6 py-xl border-t border-outline/20">
        <div className="flex justify-between items-end mb-16">
          <h2 className="font-headline text-4xl text-on-background">Main Menu</h2>
          <a href="#" className="font-body text-xs text-brand-brass uppercase tracking-widest border-b border-brand-brass/50 pb-1 hover:border-brand-brass transition-all flex items-center gap-2">
            Explore Menu <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-8 group cursor-pointer border-t border-outline/30 pt-8">
            <div className="relative h-[450px] w-full mb-8 overflow-hidden">
              <img 
                src={samayBajiImage} 
                alt="Featured: Samay Baji Platter" 
                className="w-full h-full object-cover group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000 grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block bg-brand-clay text-brand-bone font-body text-[10px] px-3 py-1 rounded-full uppercase tracking-widest mb-4">Traditional Platter</span>
                <h3 className="font-headline text-3xl mb-2 group-hover:text-brand-clay transition-colors">Samay Baji</h3>
              </div>
              <ArrowRight className="text-outline group-hover:text-brand-brass transition-colors" />
            </div>
          </div>

          <div className="md:col-span-4 group cursor-pointer border-t border-outline/30 pt-8 mt-12 md:mt-0">
            <div className="relative h-[550px] w-full mb-8 overflow-hidden">
              <img 
                src={choilaImage} 
                alt="Featured: Smoked Choila" 
                className="w-full h-full object-cover group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000 grayscale"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="inline-block border border-outline/30 bg-brand-clay/10 text-brand-brass font-body text-[10px] px-3 py-1 rounded-full uppercase tracking-widest mb-4">Spiced Appetizer</span>
                <h3 className="font-headline text-3xl mb-2 group-hover:text-brand-clay transition-colors">Choila</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-charcoal/50 py-xl border-t border-outline/10">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="font-headline text-4xl mb-16">Voices of Sukul</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col space-y-6">
                <Quote size={40} className="text-brand-brass opacity-40" />
                <p className="font-body text-lg text-on-surface-variant italic leading-relaxed">
                  "A Culinary Journey like no other. The fusion of traditional Himalayan ingredients with such refined execution is truly masterful."
                </p>
                <div>
                  <p className="font-headline text-sm uppercase tracking-widest mb-1">A Culinary Journey</p>
                  <p className="font-body text-[10px] text-outline uppercase tracking-widest">Gourmet Explorer</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
