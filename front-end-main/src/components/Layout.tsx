import type { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface LayoutProps {
  children: ReactNode;
  showFooter?: boolean;
  showNav?: boolean;
}

export default function Layout({ children, showFooter = true, showNav = true }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {showNav && <Navbar />}
      <main className={`flex-1 ${showNav ? 'pt-16 sm:pt-18' : ''}`}>{children}</main>
      {showFooter && <Footer />}
    </div>
  );
}
