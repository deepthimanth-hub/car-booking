import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import { AuthProvider } from '@/context/AuthContext';
import { BookingProvider } from '@/context/BookingContext';
import { ToastProvider } from '@/context/ToastContext';
import Home from '@/pages/Home';
import Book from '@/pages/Book';
import SelectRide from '@/pages/SelectRide';
import BookingConfirmation from '@/pages/BookingConfirmation';
import Searching from '@/pages/Searching';
import ActiveRide from '@/pages/ActiveRide';
import Rides from '@/pages/Rides';
import RideDetails from '@/pages/RideDetails';
import Offers from '@/pages/Offers';
import Profile from '@/pages/Profile';
import Captain from '@/pages/Captain';
import Help from '@/pages/Help';
import Login from '@/pages/Login';
import Register from '@/pages/Register';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BookingProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/book" element={<Book />} />
              <Route path="/select-ride" element={<SelectRide />} />
              <Route path="/booking-confirmation" element={<BookingConfirmation />} />
              <Route path="/searching" element={<Searching />} />
              <Route path="/ride/:id" element={<ActiveRide />} />
              <Route path="/rides" element={<Rides />} />
              <Route path="/rides/:id" element={<RideDetails />} />
              <Route path="/offers" element={<Offers />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/captain" element={<Captain />} />
              <Route path="/help" element={<Help />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </BrowserRouter>
        </BookingProvider>
      </ToastProvider>
    </AuthProvider>
  );
}
