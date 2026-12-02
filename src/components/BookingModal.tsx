import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import { STORES } from '../data/motozeeData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [store, setStore] = useState(`${STORES[0].city} — ${STORES[0].area}`);
  const [service, setService] = useState('Wheel Alignment');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.classList.remove('lenis-stopped');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative w-full max-w-[560px] rounded-2xl bg-white border border-black/[0.08] shadow-[0_28px_70px_rgba(14,16,19,0.22)] p-6 sm:p-8 text-[#0E1013] max-h-[92vh] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking form"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/[0.05] hover:bg-black/10 text-[#0E1013] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#F5B400]">
          EXPRESS BAY RESERVATION
        </p>
        <h2
          id="booking-modal-title"
          className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#0E1013] mt-1 pr-8"
        >
          Reserve your service bay
        </h2>

        {submitted ? (
          <div className="mt-6 space-y-5 py-2">
            <div className="inline-flex items-center gap-2.5 text-[#F5B400] font-semibold text-base">
              <CheckCircle2 className="w-6 h-6" />
              <span>Your Motozee bay slot is reserved.</span>
            </div>
            <p className="text-[14.5px] text-[#32363E] leading-relaxed">
              Thank you, <strong className="text-[#0E1013]">{name}</strong>. Our
              store advisor at <strong className="text-[#0E1013]">{store}</strong>{' '}
              has reserved a bay for{' '}
              <strong className="text-[#0E1013]">{service}</strong> ({vehicle})
              on <span className="tabular-nums text-[#0E1013]">{date}</span>.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setVehicle('');
                }}
                className="px-5 py-2.5 rounded-full border border-black/20 hover:border-[#0E1013] text-xs font-semibold text-[#0E1013] transition-colors cursor-pointer"
              >
                Book Another Visit
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013]"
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013]"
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] placeholder:text-[#7A808B] focus:outline-none focus:border-[#0E1013]"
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] focus:outline-none focus:border-[#0E1013] tabular-nums"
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] focus:outline-none focus:border-[#0E1013] truncate"
                >
                  {STORES.map((s) => (
                    <option key={s.id} value={`${s.city} — ${s.area}`}>
                      {s.city} ({s.area.split('·')[0].trim()})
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
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F9FA] border border-black/12 text-sm text-[#0E1013] focus:outline-none focus:border-[#0E1013]"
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
                className="w-full px-7 py-3 rounded-full bg-[#F5C400] hover:bg-[#E0B200] text-[#0A0B0D] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm Express Bay Visit</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
