import { createContext, useContext, useState, type ReactNode } from 'react';
import type { RideType } from '@/data/mockData';

export interface BookingDetails {
  pickup: string;
  destination: string;
  dateTime: string;
  rideType: RideType | null;
  fare: number;
  paymentMethod: string;
}

interface BookingContextValue {
  booking: BookingDetails;
  setPickup: (v: string) => void;
  setDestination: (v: string) => void;
  setDateTime: (v: string) => void;
  setRideType: (v: RideType) => void;
  setFare: (v: number) => void;
  setPaymentMethod: (v: string) => void;
  reset: () => void;
}

const defaultBooking: BookingDetails = {
  pickup: '',
  destination: '',
  dateTime: '',
  rideType: null,
  fare: 0,
  paymentMethod: 'UPI',
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<BookingDetails>(defaultBooking);

  const update = (patch: Partial<BookingDetails>) =>
    setBooking((prev) => ({ ...prev, ...patch }));

  const value: BookingContextValue = {
    booking,
    setPickup: (v) => update({ pickup: v }),
    setDestination: (v) => update({ destination: v }),
    setDateTime: (v) => update({ dateTime: v }),
    setRideType: (v) => update({ rideType: v }),
    setFare: (v) => update({ fare: v }),
    setPaymentMethod: (v) => update({ paymentMethod: v }),
    reset: () => setBooking(defaultBooking),
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
