import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Imanjith Danidu Rathnayaka — Robotics & AI Engineer',
  description:
    'Portfolio of Imanjith Danidu Rathnayaka, Robotics & AI Engineering student, IoT builder, and former digital marketing manager.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-body bg-board text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
