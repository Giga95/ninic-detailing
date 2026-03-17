import React, { useState, useEffect } from 'react';

const packageOptions = [
  { label: "--- Odaberite paket ---", value: "" },
  { label: "Ninić detailing Bronze - 80€", value: "Ninić detailing Bronze" },
  { label: "Ninić detailing Silver - 140€", value: "Ninić detailing Silver" },
  { label: "Ninić detailing Gold - 180€", value: "Ninić detailing Gold" }
];
const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"
];

const returnDayOptions = [
  "U toku dana",
  "Sledeći dan",
  "Za 2 dana",
  "Za 3 dana",
  "Za 4 dana",
  "Za 5 dana",
  "Za 6 dana",
  "Za 7 dana"
];

const monthNames = [
  "Januar", "Februar", "Mart", "April", "Maj", "Jun",
  "Jul", "Avgust", "Septembar", "Oktobar", "Novembar", "Decembar"
];
const dayNamesShort = ["Po", "Ut", "Sr", "Če", "Pe", "Su", "Ne"];

export default function BookingModal({ isOpen, onClose, preselectedPackage }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const [selectedDateObj, setSelectedDateObj] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [returnTime, setReturnTime] = useState(returnDayOptions[0]);

  // Addons
  const [wantsPremium, setWantsPremium] = useState(false);
  const [wantsPolishing, setWantsPolishing] = useState(false);

  const [selectedPackageInput, setSelectedPackageInput] = useState("");

  useEffect(() => {
    if (isOpen) {
      if (preselectedPackage) {
        setSelectedPackageInput(preselectedPackage);
      } else {
        setSelectedPackageInput("");
      }
      setWantsPremium(false);
      setWantsPolishing(false);
    }
  }, [isOpen, preselectedPackage]);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Calendar logic calculation
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => {
    let day = new Date(year, month, 1).getDay();
    // converting Sunday(0) to 6, Monday(1) to 0, etc to make Monday the first day.
    return day === 0 ? 6 : day - 1;
  };

  const daysInCurrentMonth = getDaysInMonth(currentYear, currentMonth);
  const startingBlankDays = getFirstDayOfMonth(currentYear, currentMonth);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const isDateInPast = (day) => {
    const testDate = new Date(currentYear, currentMonth, day);
    const todayStipped = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return testDate < todayStipped;
  };

  const isDateSelected = (day) => {
    if (!selectedDateObj) return false;
    return selectedDateObj.getDate() === day &&
      selectedDateObj.getMonth() === currentMonth &&
      selectedDateObj.getFullYear() === currentYear;
  };

  const handleDayClick = (day) => {
    if (isDateInPast(day)) return;
    setSelectedDateObj(new Date(currentYear, currentMonth, day));
  };

  if (!isOpen) return null;

  // Formatting date for message
  const formattedDate = selectedDateObj
    ? `${selectedDateObj.getDate().toString().padStart(2, '0')}.${(selectedDateObj.getMonth() + 1).toString().padStart(2, '0')}.${selectedDateObj.getFullYear()}.`
    : "Nije odabrano";

  // Build the message
  const getMessage = () => {
    const pkgString = selectedPackageInput ? `\n- Izabrana usluga: ${selectedPackageInput}` : '';

    let addons = [];
    if (wantsPremium) addons.push("Premium pranje");
    if (wantsPolishing) addons.push("Poliranje farova");
    const addOnString = addons.length > 0 ? `\n- Dodatne usluge: ${addons.join(", ")}` : '';

    return `Poštovani,\nŽelim da zakažem termin za detailing.\n\nDetalji termina:${pkgString}${addOnString}\n- Datum dovoza: ${formattedDate}\n- Vreme dovoza: ${selectedTime || "Nije odabrano"}\n- Preuzimanje vozila: ${returnTime}.\n\nDa li je ovaj termin slobodan?`;
  };

  const encodedMessage = encodeURIComponent(getMessage());
  const whatsappUrl = `https://wa.me/381691433347?text=${encodedMessage}`;
  const viberUrl = `viber://chat?number=%2B381691433347&draft=${encodedMessage}`;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal Container */}
      <div className="relative bg-[#0A0A0F] border border-white/10 w-full max-w-[1100px] rounded-[2rem] shadow-[0_0_80px_rgba(201,168,76,0.15)] overflow-y-auto custom-scrollbar animate-in zoom-in-95 duration-300 flex flex-col lg:flex-row max-h-[95vh]">

        {/* BIG VISIBLE CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center text-white hover:text-[#0A0A0F] transition-all duration-300 shadow-lg border border-white/20 z-50 focus:outline-none"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>

        {/* Left Side: Calendar and Time UI (Emulating SS2) */}
        <div className="lg:w-[60%] p-6 md:p-12 lg:pr-10 border-b lg:border-b-0 lg:border-r border-white/5">
          <div className="mb-10 lg:pr-10">
            <p className="font-mono text-accent text-sm mb-2 tracking-widest uppercase">Rezervacija</p>
            <h2 className="font-sans font-bold text-4xl text-foreground mb-2">Zakaži termin</h2>
            <p className="text-slate text-sm">Odaberite slobodan datum i vreme iz kalendara.</p>
          </div>

          {/* Glassmorphic Calendar Container */}
          <div className="bg-gradient-to-br from-[#16161F]/90 to-[#0F0F15]/90 border border-white/10 rounded-3xl p-5 md:p-8 flex flex-col md:flex-row gap-8 shadow-2xl backdrop-blur-lg">

            {/* Calendar Left Half */}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <button onClick={handlePrevMonth} className="p-2 text-slate hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <div className="font-sans font-bold text-xl text-white">
                  {monthNames[currentMonth]} {currentYear}
                </div>
                <button onClick={handleNextMonth} className="p-2 text-slate hover:text-white transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>

              <div className="grid grid-cols-7 gap-y-4 gap-x-1 text-center font-mono">
                {/* Day Headers */}
                {dayNamesShort.map(day => (
                  <div key={day} className="text-slate text-xs mb-2 font-bold uppercase">{day}</div>
                ))}

                {/* Blanks */}
                {Array.from({ length: startingBlankDays }).map((_, i) => (
                  <div key={`blank-${i}`} className="w-10 h-10 mx-auto"></div>
                ))}

                {/* Days */}
                {Array.from({ length: daysInCurrentMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const isPast = isDateInPast(dayNum);
                  const isSelected = isDateSelected(dayNum);

                  return (
                    <button
                      key={dayNum}
                      disabled={isPast}
                      onClick={() => handleDayClick(dayNum)}
                      className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center text-sm font-semibold transition-all duration-300
                        ${isPast ? 'text-white/20 cursor-not-allowed' :
                          isSelected ? 'bg-accent text-[#0A0A0F] shadow-[0_0_15px_rgba(201,168,76,0.5)] scale-110' :
                            'text-foreground hover:bg-white/10 hover:text-white'}
                      `}
                    >
                      {dayNum}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden md:block w-px bg-white/5 rounded-full"></div>

            {/* Time Right Half */}
            <div className="md:w-32 flex flex-col">
              <h3 className="font-sans font-bold text-center text-white text-lg mb-6">Vreme</h3>
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 pb-2 max-h-[280px] space-y-3 flex flex-col items-center">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`w-full py-3 rounded-xl text-sm font-bold font-mono transition-all duration-300 text-center
                      ${selectedTime === time
                        ? 'bg-accent/10 border border-accent text-accent shadow-[0_0_20px_rgba(201,168,76,0.2)]'
                        : 'bg-transparent text-slate hover:bg-white/5 hover:text-white border border-transparent'}
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Options and Submit */}
        <div className="lg:w-[40%] bg-[#111116] p-6 md:p-12 flex flex-col rounded-r-[2rem]">

          <h3 className="font-sans font-bold text-2xl text-foreground mb-6 mt-8 md:mt-0">Konfiguracija usluge</h3>

          {/* Main Package Badge or Select Dropdown */}
          <div className="mb-6">
            <p className="text-sm font-bold text-white mb-3">Odaberite uslugu:</p>
            <div className="relative">
              <select
                value={selectedPackageInput}
                onChange={(e) => setSelectedPackageInput(e.target.value)}
                className={`w-full bg-[#1A1A24] border rounded-xl px-5 py-4 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-sans appearance-none cursor-pointer transition-all text-sm font-bold ${selectedPackageInput ? 'border-accent text-accent shadow-[0_0_30px_rgba(201,168,76,0.25)] ring-1 ring-accent/50' : 'border-white/10 text-foreground'}`}
              >
                {packageOptions.map(opt => (
                  <option key={opt.label} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-accent">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
              </div>
            </div>
          </div>

          <div className="space-y-6 mb-10 flex-1">

            {/* Addons */}
            <div>
              <p className="text-sm font-bold text-white mb-3">Dodatne opcije:</p>
              <label className="flex items-center gap-4 bg-[#1A1A24] p-4 rounded-xl cursor-pointer border border-transparent hover:border-white/10 transition-colors mb-2">
                <input
                  type="checkbox"
                  checked={wantsPremium}
                  onChange={(e) => setWantsPremium(e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 bg-[#050508] text-accent focus:ring-accent/50 cursor-pointer accent-accent"
                />
                <span className="text-sm font-medium text-foreground">Premium pranje eksterijera i enterijera - 2000 rsd</span>
              </label>
              <label className="flex items-center gap-4 bg-[#1A1A24] p-4 rounded-xl cursor-pointer border border-transparent hover:border-white/10 transition-colors">
                <input
                  type="checkbox"
                  checked={wantsPolishing}
                  onChange={(e) => setWantsPolishing(e.target.checked)}
                  className="w-5 h-5 rounded border-white/20 bg-[#050508] text-accent focus:ring-accent/50 cursor-pointer accent-accent"
                />
                <span className="text-sm font-medium text-foreground">Poliranje farova sa keramičkom zaštitom - 30€</span>
              </label>
            </div>

            {/* Return Time */}
            <div>
              <p className="text-sm font-bold text-white mb-3">Kada auto mora biti gotov?</p>
              <div className="relative">
                <select
                  value={returnTime}
                  onChange={(e) => setReturnTime(e.target.value)}
                  className="w-full bg-[#1A1A24] border border-white/5 rounded-xl px-5 py-4 text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-sans appearance-none cursor-pointer transition-colors text-sm font-medium"
                >
                  {returnDayOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-accent">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
                </div>
              </div>
            </div>

          </div>

          {/* Validation Warning */}
          {(!selectedDateObj || !selectedTime || !selectedPackageInput) && (
            <p className="text-sm text-red-400 font-medium mb-4 text-center pb-2">
              *Odaberite <strong>uslugu, datum i vreme</strong> kako bi potvrdili rezervaciju.
            </p>
          )}

          {/* Action Buttons Container */}
          <div className="grid grid-cols-2 gap-4 mt-auto border-t border-white/5 pt-6">
            <a
              href={selectedDateObj && selectedTime && selectedPackageInput ? whatsappUrl : '#'}
              target="_blank" rel="noreferrer"
              className={`w-full py-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all text-sm uppercase tracking-wider ${selectedDateObj && selectedTime && selectedPackageInput
                ? 'bg-[#128C7E]/20 border-[#25D366] text-white hover:bg-[#128C7E]/40 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)]'
                : 'bg-[#1A1A24] border-transparent text-white/30 cursor-not-allowed'
                }`}
              onClick={(e) => {
                if (!selectedDateObj || !selectedTime || !selectedPackageInput) e.preventDefault();
              }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
              WhatsApp
            </a>

            <a
              href={selectedDateObj && selectedTime && selectedPackageInput ? viberUrl : '#'}
              className={`w-full py-4 rounded-xl border flex items-center justify-center gap-2 font-bold transition-all text-sm uppercase tracking-wider ${selectedDateObj && selectedTime && selectedPackageInput
                ? 'bg-[#7360F2]/20 border-[#7360F2] text-white hover:bg-[#7360F2]/40 hover:shadow-[0_0_20px_rgba(115,96,242,0.3)]'
                : 'bg-[#1A1A24] border-transparent text-white/30 cursor-not-allowed'
                }`}
              onClick={(e) => {
                if (!selectedDateObj || !selectedTime || !selectedPackageInput) e.preventDefault();
              }}
            >

              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.294 4.177.693 6.698.623 9.82c-.06 3.11-.13 8.95 5.5 10.541v2.42s-.038.97.602 1.17c.79.25 1.24-.499 1.99-1.299l1.4-1.58c3.85.32 6.8-.419 7.14-.529.78-.25 5.181-.811 5.901-6.652.74-6.031-.36-9.831-2.34-11.551l-.01-.002c-.6-.55-3-2.3-8.37-2.32 0 0-.396-.025-1.038-.016zm.067 1.697c.545-.003.88.02.88.02 4.54.01 6.711 1.38 7.221 1.84 1.67 1.429 2.528 4.856 1.9 9.892-.6 4.88-4.17 5.19-4.83 5.4-.28.09-2.88.73-6.152.52 0 0-2.439 2.941-3.199 3.701-.12.13-.26.17-.35.15-.13-.03-.17-.19-.16-.41l.02-4.019c-4.771-1.32-4.491-6.302-4.441-8.902.06-2.6.55-4.732 2-6.172 1.957-1.77 5.475-2.01 7.11-2.02zm.36 2.6a.299.299 0 0 0-.3.299.3.3 0 0 0 .3.3 5.631 5.631 0 0 1 4.03 1.59c1.09 1.06 1.621 2.48 1.641 4.34a.3.3 0 0 0 .3.3v-.009a.3.3 0 0 0 .3-.3 6.451 6.451 0 0 0-1.81-4.76c-1.19-1.16-2.692-1.76-4.462-1.76zm-3.954.69a.955.955 0 0 0-.615.12h-.012c-.41.24-.788.54-1.148.94-.27.32-.421.639-.461.949a1.24 1.24 0 0 0 .05.541l.02.01a13.722 13.722 0 0 0 1.2 2.6 15.383 15.383 0 0 0 2.32 3.171l.03.04.04.03.03.03.03.03a15.603 15.603 0 0 0 3.18 2.33c1.32.72 2.122 1.06 2.602 1.2v.01c.14.04.268.06.398.06a1.84 1.84 0 0 0 1.102-.472c.39-.35.7-.738.93-1.148v-.01c.23-.43.15-.841-.18-1.121a13.632 13.632 0 0 0-2.15-1.54c-.51-.28-1.03-.11-1.24.17l-.45.569c-.23.28-.65.24-.65.24l-.012.01c-3.12-.8-3.95-3.959-3.95-3.959s-.04-.43.25-.65l.56-.45c.27-.22.46-.74.17-1.25a13.522 13.522 0 0 0-1.54-2.15.843.843 0 0 0-.504-.3zm4.473.89a.3.3 0 0 0 .002.6 3.78 3.78 0 0 1 2.65 1.15 3.5 3.5 0 0 1 .9 2.57.3.3 0 0 0 .3.299l.01.012a.3.3 0 0 0 .3-.301c.03-1.19-.34-2.19-1.07-2.99-.73-.8-1.75-1.25-3.05-1.34a.3.3 0 0 0-.042 0zm.49 1.619a.305.305 0 0 0-.018.611c.99.05 1.47.55 1.53 1.58a.3.3 0 0 0 .3.29h.01a.3.3 0 0 0 .29-.32c-.07-1.34-.8-2.091-2.1-2.161a.305.305 0 0 0-.012 0z" /></svg>
              Viber
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
