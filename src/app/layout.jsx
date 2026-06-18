import './globals.css'

export const metadata = {
  title: 'Desert Cool HVAC | Air Conditioning Repair Phoenix, Scottsdale, Mesa, Gilbert',
  description:
    'Fast, reliable air conditioning repair and maintenance in Phoenix, Scottsdale, Tempe, Mesa, Gilbert, and Queen Creek. Same-day service, senior discounts, locally owned.',
  keywords:
    'air conditioning repair Phoenix, Scottsdale AC maintenance, Mesa HVAC cleaning, Tempe air conditioning service, Gilbert HVAC maintenance, Queen Creek AC repair',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-white text-slate-900">
        {children}
      </body>
    </html>
  )
}
