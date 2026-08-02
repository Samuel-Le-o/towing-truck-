import React from 'react';
import { Award, ShieldCheck, User, Truck, MapPin, Clock } from 'lucide-react';

export default function AboutPage() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <span className="text-blue-600 font-bold text-sm tracking-wider uppercase bg-blue-50 px-3 py-1 rounded-xl">About PrimeTow</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Setting a New Standard in Roadside Logistics & Recovery
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Founded on principles of uncompromised safety, absolute transparency, and lightning-fast dispatching, PrimeTow Recovery Services operates like a modern tech-logistics enterprise. We utilize real-time telematics, advanced hydraulic flatbeds, and highly certified personnel to guarantee your vehicle is treated with precision care.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-bold text-slate-900 text-lg">Our Mission</h4>
                <p className="text-xs text-slate-600 mt-1">To transform roadside assistance through tech-enabled transparency and elite driver expertise.</p>
              </div>
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="font-bold text-slate-900 text-lg">Our Vision</h4>
                <p className="text-xs text-slate-600 mt-1">Building the most trusted vehicle rescue and logistics network across the country.</p>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Award className="w-8 h-8 text-orange-500" />
                <div>
                  <span className="block font-bold text-slate-900">100% Certified</span>
                  <span className="text-xs text-slate-600">Wreckmaster Trained</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-8 h-8 text-blue-600" />
                <div>
                  <span className="block font-bold text-slate-900">$5M Cargo Insured</span>
                  <span className="text-xs text-slate-600">Full Liability Coverage</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-slate-100 h-48 rounded-2xl flex items-center justify-center border border-slate-200 shadow-inner">
                <div className="text-center p-4">
                  <User className="w-10 h-10 text-blue-600 mx-auto mb-2" />
                  <span className="font-bold text-sm text-slate-900">Expert Dispatch Team</span>
                </div>
              </div>
              <div className="bg-slate-100 h-64 rounded-2xl flex items-center justify-center border border-slate-200 shadow-inner">
                <div className="text-center p-4">
                  <Truck className="w-10 h-10 text-orange-500 mx-auto mb-2" />
                  <span className="font-bold text-sm text-slate-900">Heavy-Duty Recovery</span>
                </div>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-slate-100 h-64 rounded-2xl flex items-center justify-center border border-slate-200 shadow-inner">
                <div className="text-center p-4">
                  <MapPin className="w-10 h-10 text-green-600 mx-auto mb-2" />
                  <span className="font-bold text-sm text-slate-900">Advanced Telematics</span>
                </div>
              </div>
              <div className="bg-slate-100 h-48 rounded-2xl flex items-center justify-center border border-slate-200 shadow-inner">
                <div className="text-center p-4">
                  <Clock className="w-10 h-10 text-blue-600 mx-auto mb-2" />
                  <span className="font-bold text-sm text-slate-900">24/7 Operations Hub</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}