import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LogOut, User as UserIcon } from 'lucide-react';
import EventDetails from './components/EventDetails';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';
import LoginPage from './components/LoginPage';
import type { EventInfo, Booking, BookingFormState, User } from './types';

const INITIAL_EVENT: EventInfo = {
  id: 'evt-101',
  name: 'Modern AI & Web3 Integration Seminar',
  department: 'Faculty of Engineering & Technology',
  dateTime: 'October 24, 2026 | 10:00 AM - 4:00 PM',
  venue: 'Main Auditorium, North Campus',
  ticketPrice: 45.00,
  totalTickets: 120,
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [availableTickets, setAvailableTickets] = useState(INITIAL_EVENT.totalTickets);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentBooking(null);
  };

  const handleBookingSubmit = (data: BookingFormState) => {
    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userName: data.name,
      userEmail: data.email,
      userDept: data.department,
      numTickets: data.numTickets,
      eventName: INITIAL_EVENT.name,
      totalAmount: data.numTickets * INITIAL_EVENT.ticketPrice,
      bookingDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    setAvailableTickets(prev => prev - data.numTickets);
    setCurrentBooking(newBooking);
  };

  const resetBooking = () => {
    setCurrentBooking(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-teal-600 font-bold uppercase tracking-[0.2em] text-xs mb-1">Internal Department Portal</h2>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight">EventTicket <span className="text-teal-500 underline decoration-teal-200 decoration-4 underline-offset-4">Pro</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 bg-white pl-3 pr-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white">
                <UserIcon size={16} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Session Active</p>
                <p className="text-xs font-bold text-slate-700">{user.email}</p>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="p-2.5 bg-white text-slate-400 hover:text-red-500 rounded-full border border-slate-200 hover:border-red-100 transition-colors shadow-sm"
              title="Sign Out"
            >
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <main>
          <AnimatePresence mode="wait">
            {!currentBooking ? (
              <motion.div
                key="booking-flow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start"
              >
                <div className="lg:col-span-3">
                  <EventDetails event={INITIAL_EVENT} availableTickets={availableTickets} />
                </div>
                <div className="lg:col-span-2">
                  <BookingForm onSubmit={handleBookingSubmit} availableTickets={availableTickets} />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="summary-view"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="max-w-2xl mx-auto"
              >
                <BookingSummary booking={currentBooking} onBack={resetBooking} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-16 pt-8 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400 font-medium tracking-widest uppercase">
            &copy; 2026 Faculty of Engineering & Technology • University Event System
          </p>
        </footer>
      </div>
    </div>
  );
}

