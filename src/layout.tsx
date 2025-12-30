import React from 'react'
import { DM_Sans } from './font/google'
import './index.css'
import Header from '../src/components/Layout/Header'
import Footer from '../src/components/Layout/Footer'
import { ThemeProvider } from 'next-themes'
import ScrollToTop from '../src/components/ScrollToTop'
import Aoscompo from '../src/utils/aos'
const font = DM_Sans({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${font.className}`}>
        <ThemeProvider
          attribute='class'
          enableSystem={true}
          defaultTheme='system'>
          <Aoscompo>
            <Header />
            {children}
            <Footer />
          </Aoscompo>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
