import './globals.css'

export const metadata = {
  title: 'Hytrix CRM',
  description: 'Real-time Lead Management CRM',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
