import React from 'react';
import { Truck, CheckCircle } from 'lucide-react';

export default function FleetPage() {
  const fleetUnits = [
    { name: "Flatbed Carrier Pro", capacity: "Up to 5 Tons", types: "Sedans, SUVs, Luxury Cars", features: "Hydraulic tilt tray, soft straps, low clearance loading", color: "bg-blue-100 text-blue-600" },
    { name: "Medium-Duty Wheel Lift", capacity: "8 to 15 Tons", types: "Vans, Light Trucks, Sprinters", features: "Under-lift boom, dual winch setup, rapid hookup", color: "bg-orange-100 text-orange-500" },
    { name: "Heavy Recovery Rotator", capacity: "25 to 50 Tons", types: "Semi-trucks, Buses, Heavy Equipment", features: "360-degree rotating boom, dual 50k winches, stabilization legs", color: "bg-green-100 text-green-600" }
  ];

  return (
    <section id="fleet" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-orange-500 font-bold text-sm tracking-wider uppercase bg-orange-50 px-4 py-1.5 rounded-xl shadow-sm border border-orange-100">Modern Fleet</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            State-of-the-Art Recovery Equipment & Trucks
          </h2>
          <p className="text-slate-600">Our specialized fleet is maintained to rigorous industry standards, equipped with modern winches, safety lighting, and real-time GPS telemetry.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fleetUnits.map((truck, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col">
              <div className={`h-60 ${truck.color} flex items-center justify-center font-black text-2xl tracking-wider relative`}>
                <div className="text-center p-6">
                  <Truck className="w-16 h-16 mx-auto mb-3 opacity-80" />
                  <span>{truck.name}</span>
                </div>
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-xl text-xs font-bold shadow text-slate-900">
                  {truck.capacity}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{truck.name}</h3>
                  <p className="text-xs text-slate-600 mb-4 font-medium">Supported: {truck.types}</p>
                  <div className="space-y-2 border-t border-slate-200 pt-4 text-sm">
                    <div className="flex items-start gap-2 text-slate-900">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{truck.features}</span>
                    </div>
                  </div>
                </div>
                <a href="#booking" className="w-full bg-white border border-slate-300 text-slate-900 hover:bg-orange-500 hover:text-white hover:border-transparent font-bold py-3 rounded-xl text-center transition shadow-sm">
                  Book This Unit
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}