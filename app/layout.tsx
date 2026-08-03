import "./globals.css"
import Providers from "@/app/providers"
import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="antialiased">
      <head>
        <title>Starter — Next.js foundation</title>
        <meta
          name="description"
          content="A calm, capable starting point for your next app."
        />
      </head>
      <body>
        <Providers>
          <Header />
          <div className="flex min-h-[calc(100svh-3rem)] flex-col">
            {children}
          </div>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
