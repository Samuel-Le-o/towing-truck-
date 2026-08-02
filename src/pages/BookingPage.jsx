import React, { useState } from 'react';
import { User, MapPin, Truck, Zap, CheckCircle, PhoneCall } from 'lucide-react';

export default function BookingPage() {
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [jobId, setJobId] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    pickupAddress: '',
    destinationAddress: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleType: 'Sedan',
    problemType: 'Flat Tire'
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const randomId = 'PTR-' + Math.floor(100000 + Math.random() * 900000);
    setJobId(randomId);
    setBookingSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <span className="text-orange-500 font-bold text-sm tracking-wider uppercase bg-orange-50 px-4 py-1.5 rounded-xl shadow-sm border border-orange-100">Instant Dispatch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Request a Tow & Get Assigned a Driver
          </h2>
          <p className="text-slate-600">Complete the quick dispatch form below to immediately dispatch the nearest driver to your location.</p>
        </div>

        {!bookingSubmitted ? (
          <form onSubmit={handleFormSubmit} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-2">
                <User className="w-5 h-5 text-blue-600" />
                1. Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Full Name</label>
                  <input type="text" required value={formData.fullName} onChange={e=>setFormData({...formData, fullName: e.target.value})} placeholder="John Doe" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Phone Number</label>
                  <input type="tel" required value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} placeholder="+1 (555) 000-0000" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Email Address</label>
                  <input type="email" required value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} placeholder="john@example.com" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                2. Pickup & Destination Locations
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Pickup Address / GPS</label>
                  <input type="text" required value={formData.pickupAddress} onChange={e=>setFormData({...formData, pickupAddress: e.target.value})} placeholder="Enter breakdown street or highway marker" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Destination Address</label>
                  <input type="text" required value={formData.destinationAddress} onChange={e=>setFormData({...formData, destinationAddress: e.target.value})} placeholder="Repair shop or home address" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-2">
                <Truck className="w-5 h-5 text-blue-600" />
                3. Vehicle & Problem Type
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Make</label>
                  <input type="text" required value={formData.vehicleMake} onChange={e=>setFormData({...formData, vehicleMake: e.target.value})} placeholder="Toyota" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Model</label>
                  <input type="text" required value={formData.vehicleModel} onChange={e=>setFormData({...formData, vehicleModel: e.target.value})} placeholder="Camry" className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Vehicle Type</label>
                  <select value={formData.vehicleType} onChange={e=>setFormData({...formData, vehicleType: e.target.value})} className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium outline-none">
                    <option>Sedan</option>
                    <option>SUV</option>
                    <option>Pickup</option>
                    <option>Motorcycle</option>
                    <option>Truck</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Problem</label>
                  <select value={formData.problemType} onChange={e=>setFormData({...formData, problemType: e.target.value})} className="w-full bg-slate-50 border border-slate-300 p-3 rounded-xl text-sm font-medium outline-none">
                    <option>Flat Tire</option>
                    <option>Dead Battery</option>
                    <option>Accident / Collision</option>
                    <option>Mechanical Breakdown</option>
                    <option>Locked Out</option>
                  </select>
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition text-base flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
                Submit Request
            </button>
          </form>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 space-y-8 animate-fadeIn">
            <div className="bg-green-50 border border-green-600 text-green-700 p-4 rounded-xl flex items-center gap-3">
              <CheckCircle className="w-8 h-8 flex-shrink-0" />
              <div>
                <h4 className="font-extrabold text-lg">Tow Request Submitted & Driver Assigned!</h4>
                <p className="text-xs">Job ID: <span className="font-mono font-bold">{jobId}</span>. Your driver has accepted the dispatch and is en route.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="space-y-3">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Assigned Professional Driver</span>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xl">
                    <span>MD</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-lg">Marcus Davis</h4>
                    <p className="text-xs text-slate-600">Flatbed Truck #408 • 4.9★ (840 Tows)</p>
                  </div>
                </div>
                <a href="tel:18005558694" className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow hover:bg-blue-700 transition">
                  <PhoneCall className="w-4 h-4" /> Call Driver Directly
                </a>
              </div>

              <div className="space-y-3 border-t md:border-t-0 md:border-l border-slate-300 md:pl-6 pt-4 md:pt-0">
                <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Live ETA & Estimate</span>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="block text-xs text-slate-600">Estimated Arrival</span>
                    <span className="text-xl font-extrabold text-slate-900">12 Mins</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-slate-200">
                    <span className="block text-xs text-slate-600">Estimated Cost</span>
                    <span className="text-xl font-extrabold text-green-600">$85.00</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600">Status: <strong className="text-blue-600">Driver En Route to Pickup</strong></p>
              </div>
            </div>

            <div className="h-64 bg-slate-100 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full border-4 border-orange-500 animate-ping absolute"></div>
                <div className="bg-blue-600 text-white p-4 rounded-full shadow-2xl z-10 flex items-center justify-center">
                  <Truck className="w-6 h-6" />
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-xs font-bold shadow">
                🔴 Real-Time GPS Tracking Active
              </div>
            </div>

            <button onClick={() => setBookingSubmitted(false)} className="w-full bg-slate-100 text-slate-900 font-bold py-3 rounded-xl hover:bg-slate-200 transition text-sm">
              Submit Another Request
            </button>
          </div>
        )}
      </div>
    </section>
  );
}