import { SITE_URL } from "@/lib/seo"

// Format: https://llmstxt.org
export const revalidate = 86400

const LLMS_TXT = `# Mobile Care USA

> Mobile Care USA provides walk-in phone, tablet, and laptop repairs at mall locations in Georgia, Virginia, North Carolina, and Michigan. Find repair services, starting prices, estimated repair times, store details, and warranty information.

Most repairs are completed the same day. Repairs include a free diagnostic, a fixed quote for customer approval, and a 30-day warranty on parts and labor.

## Core Content

- [Mobile Care USA home](${SITE_URL}/) — Overview of repair services, devices, store locations, and customer reviews.
- [All repair services](${SITE_URL}/services) — Browse available repair services.
- [All store locations](${SITE_URL}/locations) — Addresses, phone numbers, and hours for every store.
- [Sitemap](${SITE_URL}/sitemap.xml) — Every page on the site, including blog articles.

## Repair Services

- [Screen replacement](${SITE_URL}/services/screen-replacement) — Display assembly replacement; listed from $59.
- [Back glass repair](${SITE_URL}/services/back-glass-repair) — Rear-glass repair; listed from $69.
- [Charging port replacement](${SITE_URL}/services/charging-port-replacement) — Charging and data-transfer port repair; listed from $49.
- [Battery replacement](${SITE_URL}/services/battery-replacement) — Battery replacement and power diagnostics; listed from $45.
- [Camera replacement](${SITE_URL}/services/camera-replacement) — Camera module and lens repair; listed from $55.
- [Water damage repair](${SITE_URL}/services/water-damage-repair) — Liquid damage repair and data recovery; listed from $79.

## Store Locations

- [Cumberland Mall — Atlanta, Georgia](${SITE_URL}/locations/cumberland-mall)
- [Perimeter Mall — Dunwoody, Georgia](${SITE_URL}/locations/perimeter-mall)
- [Southlake Mall — Morrow, Georgia](${SITE_URL}/locations/southlake-mall)
- [Augusta Mall — Augusta, Georgia](${SITE_URL}/locations/augusta-mall)
- [Lynnhaven Mall — Virginia Beach, Virginia](${SITE_URL}/locations/lynnhaven-mall)
- [Carolina Place Mall — Pineville, North Carolina](${SITE_URL}/locations/carolina-place-mall)
- [Twelve Oaks Mall — Novi, Michigan](${SITE_URL}/locations/twelve-oaks-mall)
- [Great Lakes Crossing — Auburn Hills, Michigan](${SITE_URL}/locations/great-lakes-crossing)

## Optional

- [Certified pre-owned phones](${SITE_URL}/pre-owned) — Unlocked pre-owned phones with a 60-day warranty.
- [Shop pre-owned Apple iPhones](${SITE_URL}/pre-owned/apple) — Certified pre-owned, unlocked iPhones with a 60-day warranty.
- [Shop pre-owned Samsung Galaxy phones](${SITE_URL}/pre-owned/samsung) — Certified pre-owned, unlocked Galaxy phones with a 60-day warranty.
- [Accessories](${SITE_URL}/accessories) — Cases, screen protectors, chargers, and cables.
- [About Mobile Care USA](${SITE_URL}/about) — Company background and repair standards.
- [FAQs](${SITE_URL}/faqs) — Answers about repairs, pricing, timing, and warranty.
- [Blog](${SITE_URL}/blog) — Repair guides and device care tips.
`

export function GET() {
  return new Response(LLMS_TXT, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
