import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { STORES } from '../data/motozeeData';

interface InlineBookingSectionProps {
  id?: string;
  preselectStore?: string;
  preselectService?: string;
  heading?: string;
  subtitle?: string;
}

export const InlineBookingSection: React.FC<InlineBookingSectionProps> = ({
  id = 'book-visit',
  preselectStore,
  preselectService,
  heading = 'Reserve your express service bay.',
  subtitle = 'Zero waiting queues. Walk into a spotless lounge while our technicians take care of your vehicle.',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [store, setStore] = useState(
    preselectStore || `${STORES[0].city} — ${STORES[0].area}`
  );
  const [service, setService] = useState(preselectService || 'Wheel Alignment');
  const [date, setDate] = useState('2026-11-28');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectStore) setStore(preselectStore);
  }, [preselectStore]);

  useEffect(() => {
    if (preselectService) setService(preselectService);
  }, [preselectService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!vehicle.trim()) {
      setError('Please enter your vehicle make and model.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id={id}
      className="bg-[#0E1013] text-white border-t border-white/10 py-16 lg:py-22"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5C400]">
              EXPRESS BAY RESERVATION
            </p>
            <h2 className="font-display text-[34px] sm:text-[42px] font-bold leading-[1.06] tracking-[-0.03em] text-white mt-2.5">
              {heading}
            </h2>
            <p className="text-[15px] text-white/70 leading-relaxed mt-4 max-w-md">
              {subtitle}
            </p>

            <div className="mt-8 space-y-4 pt-6 border-t border-white/10 text-sm text-white/75">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#F5C400] shrink-0" />
                <span>Open Daily · 9:30 AM – 8:30 PM</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#F5C400] shrink-0" />
                <span>Gurugram · Badshahpur · Bengaluru</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-[#F5C400] shrink-0" />
                <span>Complimentary digital tread &amp; battery health report</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#15181D] border border-white/10 p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex items-center gap-2.5 text-[#F5C400] font-semibold text-base">
                    <CheckCircle2 className="w-6 h-6" />
                    <span>Your Motozee bay slot is reserved.</span>
                  </div>
                  <p className="text-[15px] text-white/80 leading-relaxed">
                    Thank you, <strong className="text-white">{name}</strong>. Our
                    store advisor at <strong className="text-white">{store}</strong>{' '}
                    has reserved a bay for{' '}
                    <strong className="text-white">{service}</strong> ({vehicle})
                    on <span className="tabular-nums text-white">{date}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setVehicle('');
                    }}
                    className="px-6 py-2.5 rounded-full border border-white/25 hover:border-[#F5C400] text-sm font-medium text-white hover:text-[#F5C400] transition-colors cursor-pointer"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/65 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Arjun Mehta"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#F5C400]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/65 mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98110 00000"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#F5C400]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/65 mb-1.5">
                        Vehicle Make &amp; Model
                      </label>
                      <input
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="e.g. Porsche Macan S / BMW 330i"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/12 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#F5C400]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/65 mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#1A1E24] border border-white/12 text-sm text-white focus:outline-none focus:border-[#F5C400] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/65 mb-1.5">
                        Flagship Store
                      </label>
                      <select
                        value={store}
                        onChange={(e) => setStore(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#1A1E24] border border-white/12 text-sm text-white focus:outline-none focus:border-[#F5C400]"
                      >
                        {STORES.map((s) => (
                          <option key={s.id} value={`${s.city} — ${s.area}`}>
                            {s.city} — {s.area}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-white/65 mb-1.5">
                        Service or Upgrade
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#1A1E24] border border-white/12 text-sm text-white focus:outline-none focus:border-[#F5C400]"
                      >
                        <option value="Wheel Alignment">Wheel Alignment</option>
                        <option value="Wheel Balancing">Wheel Balancing</option>
                        <option value="Tyre Fitting">Tyre Fitting</option>
                        <option value="Auto Care">Auto Care</option>
                        <option value="Tyres — Fitment Consultation">
                          Tyres — Fitment Consultation
                        </option>
                        <option value="Batteries — Fitment Consultation">
                          Batteries — Fitment Consultation
                        </option>
                        <option value="Alloys — Fitment Consultation">
                          Alloys — Fitment Consultation
                        </option>
                        <option value="Store Tour & Vehicle Checkup">
                          Store Tour &amp; Vehicle Checkup
                        </option>
                      </select>
                    </div>
                  </div>

                  {error && (
                    <p className="text-xs text-amber-400 font-medium" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Confirm Express Bay Visit</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
