import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slack Burnout Detector — Detect Team Burnout Signals',
  description: 'Analyzes Slack message patterns, response times, emoji usage, and after-hours activity to identify burnout risk. Dashboards and alerts for managers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1416995a-0343-43e8-a2d3-334824d2fd30"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
