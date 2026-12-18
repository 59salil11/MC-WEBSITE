import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page Not Found | Mobile Care USA Phone & Tablet Repair",
  description:
    "The page you were looking for could not be found. Browse Mobile Care USA repair services or find one of our 8 mall stores in GA, VA, NC and MI.",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">404</p>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        This page could not be found
      </h1>
      <p className="max-w-md leading-relaxed text-muted-foreground text-pretty">
        The link may be outdated or the page may have moved. Try one of these instead.
      </p>
      <nav aria-label="Helpful links" className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Go to homepage
        </Link>
        <Link href="/services" className="rounded-full border px-5 py-2.5 text-sm font-semibold">
          Repair services
        </Link>
        <Link href="/locations" className="rounded-full border px-5 py-2.5 text-sm font-semibold">
          Find a store
        </Link>
      </nav>
    </main>
  )
}
