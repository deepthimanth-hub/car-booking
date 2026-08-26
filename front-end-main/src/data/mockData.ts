export type RideType = 'bike' | 'auto' | 'cab';

export type RideStatus =
  | 'upcoming'
  | 'ongoing'
  | 'completed'
  | 'cancelled';

export interface RideOption {
  id: RideType;
  name: string;
  description: string;
  eta: string;
  fare: number;
  baseFare: number;
  perKm: number;
  capacity: number;
  features: string[];
}

export interface Driver {
  id: string;
  name: string;
  rating: number;
  trips: number;
  photo: string;
  vehicleNumber: string;
  vehicleModel: string;
  vehicleColor: string;
  phone: string;
}

export interface Ride {
  id: string;
  date: string;
  time: string;
  pickup: string;
  destination: string;
  rideType: RideType;
  fare: number;
  distance: number;
  duration: number;
  status: RideStatus;
  driver?: Driver;
  paymentMethod: string;
}

export interface Offer {
  id: string;
  title: string;
  discount: string;
  code: string;
  description: string;
  expiry: string;
  maxDiscount: number;
  color: 'brand' | 'accent' | 'ink';
}

export interface SavedLocation {
  id: string;
  label: string;
  address: string;
  icon: 'home' | 'work' | 'star' | 'map';
}

export interface PaymentMethod {
  id: string;
  type: 'upi' | 'card' | 'cash' | 'wallet';
  label: string;
  detail: string;
  isDefault: boolean;
}

export const rideOptions: RideOption[] = [
  {
    id: 'bike',
    name: 'Bike',
    description: 'Fast and affordable rides for individuals',
    eta: '5 min away',
    fare: 80,
    baseFare: 25,
    perKm: 6,
    capacity: 1,
    features: ['Helmet included', 'Quick through traffic', '1 seat'],
  },
  {
    id: 'auto',
    name: 'Auto',
    description: 'Convenient and economical city transportation',
    eta: '7 min away',
    fare: 120,
    baseFare: 30,
    perKm: 11,
    capacity: 3,
    features: ['Up to 3 seats', 'Meter fare', 'Shared ride option'],
  },
  {
    id: 'cab',
    name: 'Cab',
    description: 'Comfortable rides for longer or more spacious journeys',
    eta: '8 min away',
    fare: 180,
    baseFare: 50,
    perKm: 16,
    capacity: 4,
    features: ['Up to 4 seats', 'AC comfort', 'Luggage space'],
  },
];

export const drivers: Record<RideType, Driver> = {
  bike: {
    id: 'drv-001',
    name: 'Arjun Mehta',
    rating: 4.9,
    trips: 1284,
    photo: '',
    vehicleNumber: 'KA 01 AB 4521',
    vehicleModel: 'Honda SP 125',
    vehicleColor: 'Matte Black',
    phone: '+91 98450 12345',
  },
  auto: {
    id: 'drv-002',
    name: 'Suresh Kumar',
    rating: 4.8,
    trips: 2103,
    photo: '',
    vehicleNumber: 'KA 05 MN 7890',
    vehicleModel: 'Bajaj RE',
    vehicleColor: 'Green & Yellow',
    phone: '+91 98450 67890',
  },
  cab: {
    id: 'drv-003',
    name: 'Priya Sharma',
    rating: 4.95,
    trips: 856,
    photo: '',
    vehicleNumber: 'KA 03 CD 2345',
    vehicleModel: 'Maruti Swift Dzire',
    vehicleColor: 'Pearl White',
    phone: '+91 98450 34567',
  },
};

export const rideHistory: Ride[] = [
  {
    id: 'RIDE-2026-0847',
    date: '2026-08-25',
    time: '14:30',
    pickup: 'Koramangala 5th Block',
    destination: 'MG Road Metro Station',
    rideType: 'bike',
    fare: 72,
    distance: 6.2,
    duration: 18,
    status: 'completed',
    driver: drivers.bike,
    paymentMethod: 'UPI',
  },
  {
    id: 'RIDE-2026-0848',
    date: '2026-08-24',
    time: '09:15',
    pickup: 'Indiranagar 100 Feet Road',
    destination: 'Manyata Tech Park',
    rideType: 'cab',
    fare: 248,
    distance: 14.5,
    duration: 42,
    status: 'completed',
    driver: drivers.cab,
    paymentMethod: 'Card',
  },
  {
    id: 'RIDE-2026-0849',
    date: '2026-08-26',
    time: '18:00',
    pickup: 'HSR Layout Sector 1',
    destination: 'Phoenix Marketcity',
    rideType: 'auto',
    fare: 95,
    distance: 4.8,
    duration: 22,
    status: 'upcoming',
    driver: drivers.auto,
    paymentMethod: 'UPI',
  },
  {
    id: 'RIDE-2026-0850',
    date: '2026-08-23',
    time: '21:45',
    pickup: 'Whitefield Main Road',
    destination: 'Koramangala 5th Block',
    rideType: 'auto',
    fare: 0,
    distance: 9.1,
    duration: 28,
    status: 'cancelled',
    paymentMethod: '—',
  },
  {
    id: 'RIDE-2026-0851',
    date: '2026-08-22',
    time: '08:00',
    pickup: 'BTM Layout 2nd Stage',
    destination: 'Electronic City Phase 1',
    rideType: 'bike',
    fare: 118,
    distance: 11.3,
    duration: 31,
    status: 'completed',
    driver: drivers.bike,
    paymentMethod: 'Cash',
  },
  {
    id: 'RIDE-2026-0852',
    date: '2026-08-21',
    time: '16:20',
    pickup: 'Jayanagar 4th Block',
    destination: 'Cubbon Park',
    rideType: 'cab',
    fare: 165,
    distance: 8.7,
    duration: 26,
    status: 'completed',
    driver: drivers.cab,
    paymentMethod: 'UPI',
  },
];

export const offers: Offer[] = [
  {
    id: 'ofr-1',
    title: 'First Ride Free',
    discount: '50% OFF',
    code: 'MYRIDE50',
    description: 'Get 50% off on your first ride, up to ₹100. Valid on all ride types.',
    expiry: '2026-09-30',
    maxDiscount: 100,
    color: 'brand',
  },
  {
    id: 'ofr-2',
    title: 'Weekend Cab Saver',
    discount: '₹75 OFF',
    code: 'WEEKEND75',
    description: 'Flat ₹75 off on Cab rides every Saturday and Sunday. Min fare ₹200.',
    expiry: '2026-12-31',
    maxDiscount: 75,
    color: 'accent',
  },
  {
    id: 'ofr-3',
    title: 'Bike Commuter Pass',
    discount: '30% OFF',
    code: 'BIKE30',
    description: '30% off on all Bike rides this week. Perfect for daily commuters.',
    expiry: '2026-08-31',
    maxDiscount: 60,
    color: 'ink',
  },
  {
    id: 'ofr-4',
    title: 'Auto Anywhere',
    discount: '₹40 OFF',
    code: 'AUTO40',
    description: 'Flat ₹40 off on Auto rides. No minimum fare required.',
    expiry: '2026-09-15',
    maxDiscount: 40,
    color: 'brand',
  },
  {
    id: 'ofr-5',
    title: 'Refer & Earn',
    discount: '₹100 CASH',
    code: 'REFER100',
    description: 'Invite a friend and you both get ₹100 in your wallet after their first ride.',
    expiry: '2026-12-31',
    maxDiscount: 100,
    color: 'accent',
  },
  {
    id: 'ofr-6',
    title: 'Late Night Saver',
    discount: '20% OFF',
    code: 'NIGHT20',
    description: '20% off on rides between 11 PM and 5 AM. Because safety shouldn’t cost more.',
    expiry: '2026-10-31',
    maxDiscount: 80,
    color: 'ink',
  },
];

export const savedLocations: SavedLocation[] = [
  { id: 'loc-1', label: 'Home', address: 'Koramangala 5th Block, Bengaluru', icon: 'home' },
  { id: 'loc-2', label: 'Work', address: 'Manyata Tech Park, Nagavara', icon: 'work' },
  { id: 'loc-3', label: 'Mom’s Place', address: 'Jayanagar 4th Block, Bengaluru', icon: 'star' },
];

export const paymentMethods: PaymentMethod[] = [
  { id: 'pm-1', type: 'upi', label: 'UPI', detail: 'myride@oksbi', isDefault: true },
  { id: 'pm-2', type: 'card', label: 'HDFC Credit Card', detail: '•••• 4242', isDefault: false },
  { id: 'pm-3', type: 'cash', label: 'Cash', detail: 'Pay after ride', isDefault: false },
];

export const popularLocations = [
  'Koramangala 5th Block',
  'MG Road Metro Station',
  'Indiranagar 100 Feet Road',
  'Manyata Tech Park',
  'HSR Layout Sector 1',
  'Phoenix Marketcity',
  'Whitefield Main Road',
  'Electronic City Phase 1',
  'BTM Layout 2nd Stage',
  'Cubbon Park',
  'Jayanagar 4th Block',
  'Kempegowda Airport',
];

export const faqs = [
  {
    category: 'Ride Issues',
    question: 'My captain didn’t show up. What do I do?',
    answer: 'If your captain doesn’t arrive within 10 minutes of the ETA, you can cancel the ride free of charge. Go to your active ride, tap “Cancel ride,” and select “Captain didn’t show up.” You won’t be charged any cancellation fee.',
  },
  {
    category: 'Ride Issues',
    question: 'How do I report a problem with my ride?',
    answer: 'Open the ride from My Rides, tap “Report issue,” and describe what went wrong. Our support team reviews every report and typically responds within 24 hours.',
  },
  {
    category: 'Ride Issues',
    question: 'Can I change my destination mid-ride?',
    answer: 'Yes. Tap the destination field on the active ride screen, enter a new address, and confirm. Your fare will be recalculated based on the new route.',
  },
  {
    category: 'Payment Issues',
    question: 'I was charged twice for the same ride. How do I get a refund?',
    answer: 'Duplicate charges are auto-detected and refunded within 3 business days. If you don’t see the refund, report it from the ride details page and attach a screenshot of your bank statement.',
  },
  {
    category: 'Payment Issues',
    question: 'What payment methods do you accept?',
    answer: 'We accept UPI, credit and debit cards, MyRide wallet, and cash. You can add or change your payment method from your profile or during booking confirmation.',
  },
  {
    category: 'Payment Issues',
    question: 'How do promo codes work?',
    answer: 'Enter the promo code on the booking confirmation screen before confirming your ride. The discount is applied instantly and you’ll see the updated fare.',
  },
  {
    category: 'Account Issues',
    question: 'How do I reset my password?',
    answer: 'Tap “Forgot password” on the login screen, enter your registered email, and we’ll send you a reset link. The link expires in 30 minutes.',
  },
  {
    category: 'Account Issues',
    question: 'How do I update my phone number?',
    answer: 'Go to Profile → Account settings → Phone number. Enter your new number and verify it with the OTP sent to that number.',
  },
  {
    category: 'Account Issues',
    question: 'How do I delete my account?',
    answer: 'Go to Profile → Account settings → Delete account. This is permanent and cannot be undone. All your ride history and saved data will be removed.',
  },
];

export function getRideTypeMeta(type: RideType) {
  const meta = {
    bike: { name: 'Bike', baseFare: 25, perKm: 6, capacity: 1 },
    auto: { name: 'Auto', baseFare: 30, perKm: 11, capacity: 3 },
    cab: { name: 'Cab', baseFare: 50, perKm: 16, capacity: 4 },
  };
  return meta[type];
}

export function estimateFare(type: RideType, distanceKm: number): number {
  const meta = getRideTypeMeta(type);
  return Math.round(meta.baseFare + meta.perKm * distanceKm);
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
