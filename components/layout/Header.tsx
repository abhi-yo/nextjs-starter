import Link from "next/link"

import SignInButton from "@/components/client/auth/SignInButton"

const links = [
  { href: "/status", label: "Status" },
  { href: "/profile", label: "Profile" },
  { href: "/contact", label: "Contact" },
]

export default function Header() {
  const googleAuthEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
  )

  return (
    <header className="w-full border-b">
      <div className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="text-sm font-medium tracking-tight">
          Starter
        </Link>
        <div className="flex items-center gap-5">
          <nav
            className="flex items-center gap-3 sm:gap-5"
            aria-label="Main navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <SignInButton enabled={googleAuthEnabled} />
        </div>
      </div>
    </header>
  )
}
