import { motion } from 'motion/react';
import PlaceholderImage from '../PlaceholderImage';
import { Utensils } from 'lucide-react';
import durbarSquareImage from '../../../image/durbar_square.jpg';
import interiorImage from '../../../image/interior.jpg';
import spicesImage from '../../../image/spices.png';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-24 pb-xl"
    >
      <section className="max-w-[1200px] mx-auto px-6 mb-24 h-[70vh] flex items-center">
        <div className="relative w-full h-full border border-outline/20 overflow-hidden flex flex-col justify-end p-12 lg:p-20">
          <img 
            src={durbarSquareImage} 
            alt="Hero: Kathmandu Durbar Square" 
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 transition-all duration-1000 hover:opacity-80 hover:grayscale-0 cursor-pointer"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10">
            <span className="font-body text-xs text-brand-brass uppercase tracking-[0.3em] mb-4 block">Our Heritage</span>
            <h1 className="font-display-xl text-5xl md:text-7xl max-w-3xl leading-tight">A Culinary Heritage Carved in Tradition</h1>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 text-center mb-32">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-outline/30 mb-10">
          <Utensils className="text-brand-brass" size={24} />
        </div>
        <p className="font-headline text-3xl md:text-4xl leading-[1.4] text-on-background mb-12">
          We believe that true luxury lies in authenticity. Kathmandu Noir is a homage to the culinary architecture of the Himalayas.
        </p>
        <div className="w-px h-20 bg-brand-brass mx-auto opacity-40"></div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center mb-32">
          <div className="md:col-span-5 order-2 md:order-1">
            <span className="inline-block bg-brand-clay text-brand-bone font-body text-[10px] px-3 py-1 mb-4 uppercase tracking-widest">The Technique</span>
            <h2 className="font-headline text-4xl mb-6">The Alchemy of Spices</h2>
            <p className="font-body text-lg text-on-surface-variant mb-8 leading-relaxed">
              Our foundations rest upon the potent botanicals of the high altitudes. Timur, black cardamom, and wild garlic are hand-ground daily on traditional stone silautas, releasing volatile oils that form our ancestral curries.
            </p>
            <button className="border-b border-brand-brass text-brand-brass font-body text-[10px] uppercase tracking-widest pb-1 hover:text-brand-clay transition-colors">
              Discover Our Ingredients
            </button>
          </div>
          <div className="md:col-span-6 md:col-start-7 order-1 md:order-2">
            <img 
              src={spicesImage} 
              alt="Visual: Raw Spices Close-up" 
              className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center pt-24 border-t border-outline/10">
          <div className="md:col-span-6">
            <img 
              src={interiorImage} 
              alt="Visual: Traditional Dining Hall Interior" 
              className="w-full aspect-[4/3] object-cover grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700 cursor-pointer"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <span className="inline-block bg-brand-clay text-brand-bone font-body text-[10px] px-3 py-1 mb-4 uppercase tracking-widest">The Space</span>
            <h2 className="font-headline text-4xl mb-6">Architecture of Atmosphere</h2>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed">
              Every element is curated to foster a sense of quiet arrival. From hand-beaten brass to vast negative space, we designed a sanctuary that honors the gravity of our culinary traditions.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
