import React, { useState } from 'react';
import { PhoneCall, Truck, Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="bg-blue-600 text-white text-xs md:text-sm py-2 px-4 text-center font-medium flex justify-center items-center gap-4">
        <span>🚨 24/7 Emergency Dispatch Center Active</span>
        <a href="tel:18005558694" className="underline font-bold hover:text-orange-200 transition">Call 054-651-5891</a>
      </div>

      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 text-white p-2.5 rounded-xl shadow-md flex items-center justify-center font-black text-xl tracking-wider">
              AB
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center justify-center">ABUSUA TOWING</span>
              <span className="block text-xs font-semibold text-blue-600 uppercase tracking-widest">WE MOVE. YOU'RE COVERED</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8 font-medium text-sm text-slate-600">
            {['Home', 'About', 'Services', 'Fleet', 'Booking', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-600 transition">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:18005558694" className="flex items-center gap-2 text-slate-900 font-bold text-sm bg-slate-100 px-4 py-2.5 rounded-xl hover:bg-slate-200 transition">
              <PhoneCall className="w-4 h-4 text-orange-500" />
              054-651-5891
            </a>
            <a href="#booking" className="bg-orange-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition flex items-center gap-2">
              <Truck className="w-4 h-4" />
              Request a Tow
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-slate-900">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-slate-50 pt-24 px-6 flex flex-col gap-6 text-lg font-semibold">
          {['Home', 'About', 'Services', 'Fleet', 'Booking', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              onClick={() => setMobileMenuOpen(false)} 
              className="border-b border-slate-200 pb-3 flex justify-between items-center text-slate-900"
            >
              <span>{item}</span>
              <ChevronRight className="w-5 h-5 text-slate-500" />
            </a>
          ))}
          <a 
            href="#booking" 
            onClick={() => setMobileMenuOpen(false)} 
            className="bg-orange-500 text-white text-center py-3 rounded-xl font-bold shadow-lg"
          >
            Request a Tow Now
          </a>
        </div>
      )}
    </>
  );
}