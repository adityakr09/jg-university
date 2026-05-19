import ScrollInit from '@/components/ScrollInit';
import './globals.css';

export const metadata = {
  title: 'JG University — Shape Your Future | Ahmedabad, Gujarat',
  description:
    'JG University is a New Age Tech-Driven University in Ahmedabad offering MBA, BBA, BCA, MCA, B.Tech, B.Com and more. UGC approved. Admissions Open 2026-27.',
  keywords:
    'JG University, MBA Ahmedabad, BBA Gujarat, BCA MCA courses, best university Ahmedabad, UGC approved university',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-navy-950 text-white overflow-x-hidden">
        <ScrollInit />
        {children}
      </body>
    </html>
  );
}
