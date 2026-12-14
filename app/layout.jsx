import './globals.css';
import profile from '../content/profile.json';

export const metadata = {
  title: profile.name + ' — ' + profile.title,
  description: 'Raja Roy builds backend systems for payments, payroll compliance, and lending.',
  icons: { icon: '/assets/monogram.svg' },
};

export const viewport = { themeColor: '#f7f9f8' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}
