export interface User {
  uid: string;
  name: string;
  email: string;
  department: string;
}

export interface EventInfo {
  id: string;
  name: string;
  department: string;
  dateTime: string;
  venue: string;
  ticketPrice: number;
  totalTickets: number;
}

export interface Booking {
  id: string;
  userName: string;
  userEmail: string;
  userDept: string;
  numTickets: number;
  totalAmount: number;
  bookingDate: string;
  eventName: string;
}

export interface BookingFormState {
  name: string;
  email: string;
  department: string;
  numTickets: number;
}

export interface FormErrors {
  name?: string;
  email?: string;
  department?: string;
  numTickets?: string;
}
