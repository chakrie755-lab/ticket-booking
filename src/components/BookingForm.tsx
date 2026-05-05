import React, { useState } from 'react';
import { Mail, User, BookOpen, Layers, AlertCircle } from 'lucide-react';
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

  const [errors, setErrors] = useState<FormErrors>({});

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

        <div className="pt-4 flex gap-3">
          <button type="submit" id="book-btn" className="button-primary flex-1">
            Confirm Booking
          </button>
          <button type="button" id="reset-btn" onClick={handleReset} className="button-secondary">
            Reset
          </button>
        </div>
      </form>
    </motion.div>
  );
}
