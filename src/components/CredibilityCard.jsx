import React from 'react';
import { ShieldCheck, Award, Clock, Star } from 'lucide-react';

export default function CredibilityCard() {
  const credentials = [
    {
      icon: ShieldCheck,
      title: "$5M Cargo Insurance",
      desc: "Full comprehensive liability coverage protecting your vehicle from pickup to drop-off.",
      badge: "Fully Insured"
    },
    {
      icon: Award,
      title: "Wreckmaster Certified",
      desc: "All dispatch drivers are professionally trained in advanced towing and winching techniques.",
      badge: "Certified Experts"
    },
    {
      icon: Clock,
      title: "18-Min Average ETA",
      desc: "Tech-optimized telematics ensure the closest available driver is dispatched immediately.",
      badge: "Rapid Dispatch"
    },
    {
      icon: Star,
      title: "4.9-Star Rating",
      desc: "Trusted by over 15,000+ motorists across the region for transparent, damage-free recovery.",
      badge: "Top Rated"
    }
  ];

  return (
    <section className="py-16 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {credentials.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={idx} 
                className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}