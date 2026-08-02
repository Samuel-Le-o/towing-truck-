import React from 'react';
import { MapPin, PhoneCall, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 text-white p-2 rounded-xl font-bold text-lg">PT</div>
            <span className="text-white text-xl font-bold">PrimeTow</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enterprise-grade roadside assistance, towing logistics, and accident recovery services delivered with speed, safety, and transparency.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {['Home', 'About', 'Services', 'Fleet', 'Booking'].map((link) => (
              <li key={link}><a href={`#${link.toLowerCase()}`} className="hover:text-orange-500 transition">{link}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-orange-500 transition">Emergency Towing</a></li>
            <li><a href="#services" className="hover:text-orange-500 transition">Accident Recovery</a></li>
            <li><a href="#services" className="hover:text-orange-500 transition">Heavy-Duty Transport</a></li>
            <li><a href="#services" className="hover:text-orange-500 transition">Jump Starts & Tires</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Dispatch HQ</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <span>100 Logistics Blvd, Metro City, NY 10001</span>
            </li>
            <li className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-orange-500 flex-shrink-0" />
              <a href="tel:18005558694" className="hover:text-white font-bold">1-800-555-TOWS</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-orange-500 flex-shrink-0" />
              <span>dispatch@primetow.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
        <p>© 2026 PrimeTow Recovery Services Inc. All rights reserved.</p>
        <div className="flex gap-6 mt-4 sm:mt-0">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
          <a href="#" className="hover:text-slate-300">Safety Compliance</a>
        </div>
      </div>
    </footer>
  );
}