import { Inter } from 'next/font/google';
import StoreProvider from '@/store/StoreProvider';
import './globals.css';
import '@/styles/globals.scss';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Samsung RMS Admin Portal',
  description: 'Samsung Resource Management System — Admin Portal for VM, OAMS, and SRMS tenants.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body>
        <StoreProvider>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
