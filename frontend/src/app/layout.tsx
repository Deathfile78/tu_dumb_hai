import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import QueryProvider from '../lib/query-provider'
import { AuthProvider } from '../lib/auth'
import Navbar from '../components/Navbar'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Job Board - Find Your Dream Job',
  description: 'A modern job board platform connecting companies with talented professionals',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`} style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
        <QueryProvider>
          <AuthProvider>
            <div className="navbar">
              <div className="navContent container">
                <Navbar />
              </div>
            </div>

            <main className="container" style={{ paddingTop: '1.5rem', paddingBottom: '3rem' }}>
              {children}
            </main>

            <footer style={{ background: 'linear-gradient(90deg, var(--gradient-primary), var(--gradient-secondary))', color: 'white' }}>
              <div className="container" style={{ padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 700 }}>Job Board</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>&copy; {new Date().getFullYear()} Job Board</div>
              </div>
            </footer>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
