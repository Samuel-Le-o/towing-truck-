import React from 'react';
import { ShieldCheck, PhoneCall, Truck, Navigation } from 'lucide-react';

export default function HomePage() {
  return (
    <header id="home" className="relative overflow-hidden bg-slate-100 py-20 lg:py-32 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="flex flex-col gap-6">
          {/* <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full w-fit shadow-sm border border-slate-200 text-xs font-semibold text-blue-600">
            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
            Average Response Time: 18 Minutes Citywide
          </div> */}
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Fast, Reliable Roadside Assistance When You Need It Most
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed">
            24/7 towing, accident recovery, emergency roadside assistance, vehicle transport, and recovery services delivered by trained professionals with real-time GPS tracking.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a href="#booking" className="bg-orange-500 text-white text-center font-bold px-8 py-4 rounded-xl shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition flex items-center justify-center gap-3 text-base">
              <ShieldCheck className="w-5 h-5" />
              Request a Tow Online
            </a>
            <a href="tel:18005558694" className="bg-white text-slate-900 border border-slate-300 text-center font-bold px-8 py-4 rounded-xl hover:bg-slate-50 transition flex items-center justify-center gap-3 text-base shadow-sm">
              <PhoneCall className="w-5 h-5 text-blue-600" />
              Call Dispatch Now
            </a>
          </div>
        </div>

        {/* Live Tracking Visual Simulation Card */}
        {/* <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-blue-600 rounded-2xl blur-lg opacity-30"></div>
          <div className="relative bg-white p-6 rounded-2xl shadow-xl border border-slate-200 flex flex-col gap-6"> */}
            {/* <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Fleet Unit #408</h3>
                  <p className="text-xs text-green-600 font-medium">Active & Ready for Dispatch</p>
                </div>
              </div>
              <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">GPS Live</span>
            </div> */}
            
            {/* <div className="h-56 bg-slate-100 rounded-xl overflow-hidden relative flex items-center justify-center border border-slate-200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-4 border-blue-200 animate-ping absolute"></div>
                <div className="bg-orange-500 text-white p-3 rounded-full shadow-2xl z-10 flex items-center justify-center">
                  <Navigation className="w-6 h-6" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-xs font-bold shadow">
                📍 Live GPS: 4.8 km away (11 mins)
              </div>
            </div> */}
{/* 
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block font-extrabold text-slate-900 text-lg">15K+</span>
                <span className="text-xs text-slate-500">Successful Tows</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block font-extrabold text-slate-900 text-lg">4.9★</span>
                <span className="text-xs text-slate-500">Customer Rating</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl">
                <span className="block font-extrabold text-slate-900 text-lg">24/7</span>
                <span className="text-xs text-slate-500">Support Hub</span>
              </div>
            </div>
          </div>
        </div> */}

      </div>
    </header>
  );
}