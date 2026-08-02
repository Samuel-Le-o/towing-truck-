import React from 'react';
import { Truck, AlertTriangle, ShieldCheck, Navigation, Zap, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    { title: "Emergency Towing", icon: Truck, desc: "Rapid response towing for disabled or broken-down vehicles anywhere in our coverage zone." },
    { title: "Accident Recovery", icon: AlertTriangle, desc: "Specialized winching and uprighting for vehicles involved in collisions or off-road incidents." },
    { title: "Flatbed Towing", icon: ShieldCheck, desc: "Wheel-lift and flatbed transport guaranteeing zero-mileage wear and absolute chassis safety." },
    { title: "Heavy-Duty Towing", icon: Truck, desc: "Commercial-grade towing power for semi-trucks, buses, construction equipment, and RVs." },
    { title: "Vehicle Transportation", icon: Navigation, desc: "Long-distance secure transport for luxury, classic, exotic, or multi-car shipments." },
    { title: "Battery Jump Start", icon: Zap, desc: "High-output professional jump-starts for cars, trucks, and heavy commercial batteries." }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-blue-600 font-bold text-sm tracking-wider uppercase bg-white px-4 py-1.5 rounded-xl shadow-sm border border-slate-200">Comprehensive Solutions</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Professional Services Tailored for Every Roadside Emergency
          </h2>
          <p className="text-slate-600">From everyday flat tires to complex heavy-duty accident recovery, our fleet is fully equipped to handle your situation safely.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
                </div>
                <a href="#booking" className="inline-flex items-center gap-2 text-blue-600 font-bold text-sm group-hover:text-orange-500 transition">
                  Request Service <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}