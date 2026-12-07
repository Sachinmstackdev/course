import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeutschFlow — German Speaking Course ($200 USD)',
  description:
    'Master real-world spoken German in 12 weeks for a one-time $200 USD enrollment. Includes live pronunciation lab and limited-time Curiosity Vault bonuses.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
