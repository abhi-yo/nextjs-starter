import Link from "next/link"

const links = [
  { href: "/demo", label: "Demo" },
  { href: "/status", label: "Status" },
  { href: "/contact", label: "Contact" },
  { href: "/api/health", label: "Health API" },
  { href: "/api/me", label: "Session API" },
]

export default function Footer() {
  return (
    <footer className="mt-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link
          href="/"
          className="font-medium tracking-tight text-foreground transition-colors hover:text-primary"
        >
          Starter
        </Link>
        <nav
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
          aria-label="Footer navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="sm:text-right">Next.js starter</p>
      </div>
    </footer>
  )
}
