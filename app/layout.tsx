import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Roshan Tiwari - DevOps & Cloud Engineer',
  description: 'Deploying Reliable Cloud Systems, One Commit at a Time',
  keywords: 'DevOps, Cloud Engineer, AWS, Kubernetes, Terraform, CI/CD',
  authors: [{ name: 'Roshan Tiwari' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-mono">
        <div className="circuit-bg fixed inset-0 z-0" />
        {children}
      </body>
    </html>
  )
}