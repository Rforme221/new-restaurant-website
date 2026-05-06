import { motion } from 'motion/react';
import { MapPin, Info } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps';
import { useState } from 'react';
import mapImage from '../../../image/map.jpg';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

// Patan Durbar Square District, Kathmandu
const RESTAURANT_LOCATION = { lat: 27.6732, lng: 85.3253 };

function InteractiveMap() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoWindowOpen, setInfoWindowOpen] = useState(false);

  if (!hasValidKey) {
    return (
      <div className="relative w-full h-full group overflow-hidden">
        <img 
          src={mapImage} 
          alt="Kathmandu Map Location" 
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 transition-opacity duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-charcoal/10 backdrop-blur-[1px] flex items-center justify-center">
          <div className="flex flex-col items-center">
            <MapPin className="text-brand-brass mb-1" size={32} />
            <div className="w-2 h-2 bg-brand-brass rounded-full animate-pulse shadow-[0_0_10px_rgba(230,193,131,0.8)]"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        defaultCenter={RESTAURANT_LOCATION}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        colorScheme="DARK"
        disableDefaultUI={true}
        gestureHandling={'grayscale'}
        style={{ width: '100%', height: '100%', filter: 'grayscale(0.8) contrast(1.2) invert(0.1)' }}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      >
        <AdvancedMarker
          ref={markerRef}
          position={RESTAURANT_LOCATION}
          onClick={() => setInfoWindowOpen(true)}
          title="Kathmandu Noir"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute w-12 h-12 bg-brand-brass/20 rounded-full animate-ping"></div>
            <Pin background={'#E6C183'} borderColor={'#1A1A1A'} glyphColor={'#1A1A1A'} />
          </div>
        </AdvancedMarker>

        {infoWindowOpen && (
          <InfoWindow
            anchor={marker}
            onCloseClick={() => setInfoWindowOpen(false)}
            pixelOffset={[0, -5]}
          >
            <div className="p-2 min-w-[200px] text-brand-charcoal">
              <h4 className="font-headline text-lg mb-1">Kathmandu Noir</h4>
              <p className="font-body text-[10px] uppercase tracking-wider mb-2">Modern Ancestry Cuisine</p>
              <div className="flex items-center gap-2 text-[10px] text-neutral-600">
                <MapPin size={12} />
                <span>108 Heritage Row, Patan</span>
              </div>
            </div>
          </InfoWindow>
        )}
      </Map>
    </APIProvider>
  );
}

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-32 pb-xl px-6"
    >
      <header className="max-w-[1200px] mx-auto mb-20 border-t border-brand-brass/20 pt-10">
        <h1 className="font-display-xl text-6xl mb-6">Inquiries & Reservations</h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          We invite you to experience the confluence of ancient tradition and modern culinary discipline. Secure your table or reach out for bespoke arrangements.
        </p>
      </header>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-20">
        <section className="col-span-1 md:col-span-7 bg-surface-container p-10 border border-brand-brass/10">
          <form className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <label className="font-body text-[10px] text-outline uppercase tracking-widest block mb-4">Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Siddhartha Gautama"
                  className="w-full bg-transparent border-0 border-b border-brand-brass/30 text-on-surface font-body px-0 pb-3 focus:ring-0 focus:border-brand-clay transition-colors"
                />
              </div>
              <div>
                <label className="font-body text-[10px] text-outline uppercase tracking-widest block mb-4">Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@domain.com"
                  className="w-full bg-transparent border-0 border-b border-brand-brass/30 text-on-surface font-body px-0 pb-3 focus:ring-0 focus:border-brand-clay transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <label className="font-body text-[10px] text-outline uppercase tracking-widest block mb-4">Preferred Date</label>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-0 border-b border-brand-brass/30 text-on-surface font-body px-0 pb-3 focus:ring-0 focus:border-brand-clay transition-colors"
                />
              </div>
              <div>
                <label className="font-body text-[10px] text-outline uppercase tracking-widest block mb-4">Party Size</label>
                <select className="w-full bg-transparent border-0 border-b border-brand-brass/30 text-on-surface font-body px-0 pb-3 focus:ring-0 focus:border-brand-clay transition-colors appearance-none">
                  {[1, 2, 3, 4, '5+'].map(num => <option key={num} value={num} className="bg-surface">{num} Guests</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="font-body text-[10px] text-outline uppercase tracking-widest block mb-4">Message / Dietary Requirements</label>
              <textarea 
                rows={4}
                placeholder="How may we elevate your experience?"
                className="w-full bg-transparent border-0 border-b border-brand-brass/30 text-on-surface font-body px-0 pb-3 focus:ring-0 focus:border-brand-clay transition-colors resize-none"
              ></textarea>
            </div>

            <button className="bg-brand-charcoal border border-brand-brass text-brand-brass font-body text-[10px] uppercase tracking-[0.2em] px-12 py-4 hover:bg-brand-clay/10 transition-all duration-300">
              Submit Request
            </button>
          </form>
        </section>

        <section className="col-span-1 md:col-span-5 flex flex-col gap-12">
          <div className="border-t border-brand-brass/40 pt-10">
            <h2 className="font-headline text-3xl mb-10">Sanctuary Details</h2>
            <div className="space-y-10">
              <div>
                <h3 className="font-body text-[10px] text-outline uppercase tracking-widest mb-2">Location</h3>
                <p className="font-body text-on-surface leading-relaxed">
                  108 Heritage Row,<br/>
                  Patan Durbar Square District,<br/>
                  Kathmandu, Nepal
                </p>
              </div>
              <div>
                <h3 className="font-body text-[10px] text-outline uppercase tracking-widest mb-2">Hours of Operation</h3>
                <div className="flex justify-between max-w-[240px] font-body">
                  <span>Tuesday - Sunday</span>
                  <span>18:00 - 23:30</span>
                </div>
                <div className="flex justify-between max-w-[240px] font-body">
                  <span>Monday</span>
                  <span className="text-brand-clay">Closed</span>
                </div>
              </div>
              <div>
                <h3 className="font-body text-[10px] text-outline uppercase tracking-widest mb-2">Direct Contact</h3>
                <p className="font-body text-on-surface leading-relaxed">
                  +977 1 422 0000<br/>
                  concierge@kathmandunoir.com
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-[450px] border border-outline/20 grayscale group overflow-hidden">
             <InteractiveMap />
          </div>
        </section>
      </div>
    </motion.div>
  );
}
