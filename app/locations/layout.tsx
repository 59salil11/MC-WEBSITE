import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Phone Repair Locations in GA, VA, NC & MI | Find a Store",
  description:
    "Find a Mobile Care store near you at 8 mall locations across Georgia, Virginia, North Carolina, and Michigan. Walk in—no appointment needed.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "Phone Repair Store Locations | Mobile Care USA",
    description:
      "Walk-in phone, tablet, and laptop repair stores in Georgia, Virginia, North Carolina, and Michigan.",
    url: "/locations",
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
