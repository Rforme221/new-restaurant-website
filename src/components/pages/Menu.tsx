import { motion } from 'motion/react';
import PlaceholderImage from '../PlaceholderImage';
import samayBajiImage from '../../../image/samay_baji.png';
import yomariImage from '../../../image/yomari.png';

export default function Menu() {
  const sections = [
    {
      title: 'Preludes',
      items: [
        { name: 'Smoked Choila', price: '$24', desc: 'Wood-smoked water buffalo, marinated in roasted mustard oil, fenugreek, and fiery timur pepper.', tags: ['Spicy', 'Dairy-Free'] },
        { name: 'Momo', price: '$22', desc: 'Hand-pleated translucent dough encasing rich, spiced filling. Charred tomato and roasted sesame emulsion.' },
      ]
    },
    {
      title: 'The Main Event',
      items: [
        { name: 'Elevated Samay Baji', price: '$48', desc: 'Newari feast reimagined. Artisanal baji, black soybean salad, aged garlic, and slow-braised mountain goat.', tags: ['Signature'] },
        { name: 'Nine-Bean Kwati', price: '$32', desc: 'Restorative stew of nine sprouted beans, slow-cooked for 24 hours. Tempered with lovage seeds.', tags: ['Vegetarian'] },
      ]
    },
    {
      title: 'Sweet Heritage',
      items: [
        { name: 'Artisanal Yomari', price: '$18', desc: 'Fig-shaped steamed rice flour dumpling with a rich center of dark chaku (molasses) and toasted sesame.' },
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-32 pb-xl px-6"
    >
      <header className="max-w-[1200px] mx-auto text-center mb-20">
        <h1 className="font-display-xl text-6xl mb-6">The Ancestral Menu</h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          A curated journey through the rugged, aromatic landscapes of Nepalese heritage, refined for the contemporary palate.
        </p>
        <div className="mt-10 flex gap-4 justify-center uppercase tracking-widest text-[10px]">
          <span className="bg-brand-clay text-brand-bone px-4 py-2 rounded-full">Tasting Menu</span>
        </div>
      </header>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-7 flex flex-col gap-20">
          {sections.map((section) => (
            <section key={section.title} className="border-t border-brand-brass/40 pt-10">
              <h2 className="font-headline text-4xl text-brand-brass mb-12">{section.title}</h2>
              <div className="flex flex-col gap-10">
                {section.items.map((item) => (
                  <div key={item.name} className="group">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="font-headline text-2xl group-hover:text-brand-clay transition-colors">{item.name}</h3>
                      <div className="flex-grow border-b border-dotted border-brand-brass/30 mx-4"></div>
                      <span className="font-body text-xl text-brand-brass">{item.price}</span>
                    </div>
                    <p className="font-body text-on-surface-variant max-w-[85%] mb-3">
                      {item.desc}
                    </p>
                    {item.tags && (
                      <div className="flex gap-2">
                        {item.tags.map(tag => (
                          <span key={tag} className={`font-body text-[10px] px-3 py-1 rounded-full uppercase tracking-widest ${tag === 'Signature' || tag === 'Spicy' ? 'bg-brand-clay/20 text-brand-clay border border-brand-clay/30' : 'border border-outline/30 text-on-surface-variant'}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-16">
          <div className="w-full aspect-[4/5] border-t border-brand-brass/40 pt-4 relative group">
            <img 
              src={samayBajiImage} 
              alt="Featured visual: Samay Baji" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 right-4 p-8 bg-brand-charcoal/90 backdrop-blur-sm border border-brand-brass/20">
              <h4 className="font-body text-[10px] text-brand-brass uppercase tracking-[0.2em] mb-2">The Essence</h4>
              <p className="font-headline text-3xl">Samay Baji</p>
            </div>
          </div>
          
          <div className="w-[80%] aspect-square border-t border-brand-brass/40 pt-4 self-end group">
            <img 
              src={yomariImage} 
              alt="Visual: Artisanal Yomari" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <p className="font-headline text-2xl mt-6 text-center">Yomari</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
