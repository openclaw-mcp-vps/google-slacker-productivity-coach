import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Google Slacker — Productivity Coaching for Tech Workers',
  description: 'Anonymous productivity coaching for underperforming tech workers. Daily check-ins, habit tracking, and gradual improvement plans. $49/mo.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7250171d-4331-4c2d-9d06-df24adc8d932"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
