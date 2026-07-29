import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MenuAR - Smart QR Menus',
  description: 'AR-powered restaurant menus with mood-based browsing',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
