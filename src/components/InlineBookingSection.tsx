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
  heading = 'Reserve your express bay',
  subtitle = 'Zero waiting queues in a spotless lounge.',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [store, setStore] = useState(
    preselectStore || `${STORES[0].city} — ${STORES[0].area}`
  );
  const [service, setService] = useState(preselectService || 'Wheel Alignment');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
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
      className="hidden lg:block bg-[#F5F5F7] text-[#0E1013] border-t border-black/8 py-14 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 text-center lg:text-left">
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#F5B400]">
              EXPRESS BAY RESERVATION
            </p>
            <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0E1013] mt-2.5">
              {heading}
            </h2>
            <p className="text-[14.5px] text-[#5B5F66] leading-relaxed mt-3 max-w-xs mx-auto lg:mx-0">
              {subtitle}
            </p>

            <div className="mt-7 space-y-3.5 pt-6 border-t border-black/10 text-sm text-[#32363E]">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <Clock className="w-4 h-4 text-[#F5B400] shrink-0" />
                <span>Open Daily · 9:30 AM – 8:30 PM</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5B400] shrink-0" />
                <span>Gurugram · Noida · Bengaluru</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#F5B400] shrink-0" />
                <span>Digital tread &amp; battery health report</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-black/[0.08] shadow-[0_18px_45px_rgba(14,16,19,0.06)] p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex items-center gap-2.5 text-[#F5B400] font-semibold text-base">
                    <CheckCircle2 className="w-6 h-6" />
                    <span>Your Motozee bay slot is reserved.</span>
                  </div>
                  <p className="text-[15px] text-[#32363E] leading-relaxed">
                    Thank you, <strong className="text-[#0E1013]">{name}</strong>. Our
                    store advisor at <strong className="text-[#0E1013]">{store}</strong>{' '}
                    has reserved a bay for{' '}
                    <strong className="text-[#0E1013]">{service}</strong> ({vehicle})
                    on <span className="tabular-nums text-[#0E1013]">{date}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setVehicle('');
                    }}
                    className="px-6 py-2.5 rounded-full border border-black/20 hover:border-[#0E1013] text-sm font-medium text-[#0E1013] transition-colors cursor-pointer"
                  >
                    Book Another Visit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#5B5F66] mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Arjun Mehta"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5B5F66] mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98110 00000"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#5B5F66] mb-1.5">
                        Vehicle Make &amp; Model
                      </label>
                      <input
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="e.g. Porsche Macan S / BMW 330i"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5B5F66] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] focus:outline-none focus:border-[#0E1013] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#5B5F66] mb-1.5">
                        Flagship Store
                      </label>
                      <select
                        value={store}
                        onChange={(e) => setStore(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] focus:outline-none focus:border-[#0E1013]"
                      >
                        {STORES.map((s) => (
                          <option key={s.id} value={`${s.city} — ${s.area}`}>
                            {s.city} — {s.area}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5B5F66] mb-1.5">
                        Service or Upgrade
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] focus:outline-none focus:border-[#0E1013]"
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
                    <p className="text-xs text-[#F5B400] font-medium" role="alert">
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
