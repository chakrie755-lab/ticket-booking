import { Calendar, MapPin, Tag, Users } from 'lucide-react';
import type { EventInfo } from '../types';

interface EventDetailsProps {
  event: EventInfo;
  availableTickets: number;
}

export default function EventDetails({ event, availableTickets }: EventDetailsProps) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden shadow-2xl transition-all hover:shadow-teal-900/5">
      <div className="relative h-48 sm:h-64">
        <img
          src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=1000"
          alt="Event Atmosphere"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-teal-500 text-white text-[10px] font-bold uppercase tracking-wider rounded">
              Seminar
            </span>
            <span className="text-teal-200 text-sm font-medium">{event.department}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {event.name}
          </h1>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Date & Time</p>
              <p className="text-slate-700 font-medium">{event.dateTime}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Venue</p>
              <p className="text-slate-700 font-medium">{event.venue}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <Tag size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Price</p>
              <p className="text-slate-900 font-bold text-lg">${event.ticketPrice.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 bg-teal-50 rounded-lg text-teal-600">
              <Users size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-teal-400 uppercase tracking-wider">Availability</p>
              <div className="flex items-end gap-2">
                <span className="text-teal-700 font-bold text-xl">{availableTickets}</span>
                <span className="text-slate-400 text-sm font-medium pb-0.5">/ {event.totalTickets} left</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <p className="text-slate-500 leading-relaxed italic text-sm">
            Join us for an insightful journey into future technologies. This seminar is designed for students
            and faculty members interested in emerging trends in modern engineering and science.
          </p>
        </div>
      </div>
    </div>
  );
}
