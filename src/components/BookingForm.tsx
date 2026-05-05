import React, { useState } from 'react';
import { Mail, User, BookOpen, Layers, AlertCircle, MapPin, CheckCircle, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { BookingFormState, FormErrors } from '../types';

interface BookingFormProps {
  onSubmit: (data: BookingFormState) => void;
  availableTickets: number;
}

export default function BookingForm({ onSubmit, availableTickets }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormState>({
    name: '',
    email: '',
    department: '',
    numTickets: 1,
  });

  const [locationVerified, setLocationVerified] = useState(false);
  const [isVerifyingLocation, setIsVerifyingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleVerifyLocation = () => {
    setIsVerifyingLocation(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Geolocation not supported by your browser');
      setIsVerifyingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // In a real app, check if coordinates are within campus boundaries
        console.log('Location:', position.coords.latitude, position.coords.longitude);
        setTimeout(() => {
          setLocationVerified(true);
          setIsVerifyingLocation(false);
        }, 1500);
      },
      (err) => {
        setLocationError('Please enable GPS to book tickets');
        setIsVerifyingLocation(false);
      }
    );
  };

  const validate = () => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.department.trim()) newErrors.department = 'Department is required';
    
    if (formData.numTickets <= 0) {
      newErrors.numTickets = 'Must book at least 1 ticket';
    } else if (formData.numTickets > availableTickets) {
      newErrors.numTickets = `Only ${availableTickets} tickets available`;
    }

    if (!locationVerified) {
      setLocationError('Location verification is mandatory');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0 && locationVerified;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      department: '',
      numTickets: 1,
    });
    setErrors({});
    setLocationVerified(false);
    setLocationError(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 sm:p-8 rounded-2xl"
    >
      <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <BookOpen className="text-teal-500" size={24} />
        Book Your Spot
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              id="name-input"
              className={`input-field pl-10 ${errors.name ? 'border-red-500 ring-red-500/10' : ''}`}
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <AnimatePresence>
            {errors.name && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1"
              >
                <AlertCircle size={12} /> {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="email"
              id="email-input"
              className={`input-field pl-10 ${errors.email ? 'border-red-500 ring-red-500/10' : ''}`}
              placeholder="john@department.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <AnimatePresence>
            {errors.email && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1"
              >
                <AlertCircle size={12} /> {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Department</label>
          <div className="relative">
            <Layers className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select
              id="dept-select"
              className={`input-field pl-10 appearance-none bg-no-repeat bg-[right_1rem_center] ${errors.department ? 'border-red-500 ring-red-500/10' : ''}`}
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Physics">Physics</option>
            </select>
          </div>
          <AnimatePresence>
            {errors.department && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1"
              >
                <AlertCircle size={12} /> {errors.department}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Tickets Required</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              id="minus-btn"
              onClick={() => setFormData(p => ({ ...p, numTickets: Math.max(1, p.numTickets - 1) }))}
              className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50 text-xl font-bold"
            >
              -
            </button>
            <input
              type="number"
              id="ticket-count"
              className="input-field text-center font-mono focus:ring-0 max-w-[80px]"
              value={formData.numTickets}
              onChange={(e) => setFormData({ ...formData, numTickets: parseInt(e.target.value) || 0 })}
            />
            <button
              type="button"
              id="plus-btn"
              onClick={() => setFormData(p => ({ ...p, numTickets: Math.min(availableTickets, p.numTickets + 1) }))}
              className="w-10 h-10 flex items-center justify-center border border-slate-200 rounded-lg hover:bg-slate-50 text-xl font-bold"
            >
              +
            </button>
            <span className="text-xs font-semibold text-slate-400">
              Max: {availableTickets}
            </span>
          </div>
          <AnimatePresence>
            {errors.numTickets && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1"
              >
                <AlertCircle size={12} /> {errors.numTickets}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="pt-4 space-y-4">
          <div className="space-y-1">
             <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Campus Verification (GPS)</label>
             <button
                type="button"
                onClick={handleVerifyLocation}
                disabled={isVerifyingLocation || locationVerified}
                className={`w-full py-3 px-4 rounded-xl border flex items-center justify-center gap-3 transition-all ${
                  locationVerified 
                    ? 'bg-green-50 border-green-200 text-green-700' 
                    : locationError 
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
             >
                {isVerifyingLocation ? (
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
                ) : locationVerified ? (
                  <CheckCircle size={20} />
                ) : (
                  <Navigation size={20} />
                )}
                <span className="font-semibold">
                  {isVerifyingLocation ? 'Locating...' : locationVerified ? 'Campus Identity Verified' : 'Verify GPS Location'}
                </span>
             </button>
             <AnimatePresence>
                {locationError && (
                  <motion.p
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-[10px] text-red-500 font-bold uppercase tracking-wider text-center mt-2 flex items-center justify-center gap-1"
                  >
                    <AlertCircle size={10} /> {locationError}
                  </motion.p>
                )}
             </AnimatePresence>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              id="book-btn"
              disabled={!locationVerified}
              className="button-primary flex-1 py-4"
            >
              Confirm Booking
            </button>
            <button type="button" id="reset-btn" onClick={handleReset} className="button-secondary">
              Reset
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
}
