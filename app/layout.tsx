import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import CursorEffect from './components/CursorEffect'
import HireMe from './components/HireMe'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Eleni Bekele | Portfolio',
  description: 'Professional portfolio showcasing my work',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <CursorEffect />
        <Navbar />
        <main>{children}</main>
        <HireMe />
      </body>
    </html>
  )
}