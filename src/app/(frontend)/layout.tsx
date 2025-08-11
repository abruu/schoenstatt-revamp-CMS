import React from 'react'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata = {
  description: 'Schoenstatt Language Academy - Premier German language education in Kerala',
  title: 'Schoenstatt Language Academy',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
