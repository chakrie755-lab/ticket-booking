import { CheckCircle2, Ticket, CreditCard, Calendar, User, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import type { Booking } from '../types';

interface BookingSummaryProps {
  booking: Booking;
  onBack: () => void;
}

export default function BookingSummary({ booking, onBack }: BookingSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 rounded-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-teal-500" />
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 text-teal-600 rounded-full mb-4">
          <CheckCircle2 size={32} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Booking Confirmed!</h2>
        <p className="text-slate-500">Your ticket has been sent to your email.</p>
      </div>

      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 space-y-6 relative">
        {/* Ticket Perforation Effect */}
        <div className="absolute top-1/2 -left-3 w-6 h-6 bg-white border border-slate-200 rounded-full -translate-y-1/2" />
        <div className="absolute top-1/2 -right-3 w-6 h-6 bg-white border border-slate-200 rounded-full -translate-y-1/2" />
        
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-600">
              <Ticket size={18} className="text-teal-500" />
              <div className="text-xs">
                <p className="uppercase font-bold tracking-widest text-slate-400">Event</p>
                <p className="font-semibold text-slate-900">{booking.eventName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <User size={18} className="text-teal-500" />
              <div className="text-xs">
                <p className="uppercase font-bold tracking-widest text-slate-400">Attendee</p>
                <p className="font-semibold text-slate-900">{booking.userName}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:text-right">
            <div className="flex sm:flex-row-reverse items-center gap-3 text-slate-600">
              <Calendar size={18} className="text-teal-500" />
              <div className="text-xs">
                <p className="uppercase font-bold tracking-widest text-slate-400">Booking Date</p>
                <p className="font-semibold text-slate-900">{booking.bookingDate}</p>
              </div>
            </div>

            <div className="flex sm:flex-row-reverse items-center gap-3 text-slate-600">
              <CreditCard size={18} className="text-teal-500" />
              <div className="text-xs">
                <p className="uppercase font-bold tracking-widest text-slate-400">Total Amount</p>
                <p className="font-bold text-teal-700 text-lg">${booking.totalAmount.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-dashed border-slate-200 flex justify-between items-end">
          <div className="text-xs">
            <p className="uppercase font-bold tracking-widest text-slate-400">Ticket Count</p>
            <p className="text-2xl font-mono font-bold text-slate-900">{booking.numTickets}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-mono text-slate-400">BOOKING-ID: {booking.id}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <button
          onClick={onBack}
          id="back-home-btn"
          className="button-secondary flex-1 flex items-center justify-center gap-2"
        >
          <ArrowLeft size={18} />
          Book Another
        </button>
        <button
          onClick={() => window.print()}
          id="print-btn"
          className="button-primary flex-1"
        >
          Print Ticket
        </button>
      </div>
    </motion.div>
  );
}
