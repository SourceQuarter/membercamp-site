# membercamp.com

Marketing site for MemberCamp (waitlist for now). Static HTML on GitHub Pages — public repo, free.

- The product app lives in the private `SourceQuarter/drupux` monorepo (`apps/membercamp`) and will run at `app.membercamp.com`.
- Custom domain in `CNAME`; DNS in AWS Route 53.
- Waitlist form: set `WAITLIST_URL` in `index.html` to the form link (Tally) before launch.
- Brand (logo, green) is a **placeholder** until MemberCamp's brand is decided.

## Analytics and search tools

| Tool | Account | Identifier | Where it lives |
|---|---|---|---|
| Google Analytics 4 | `luis@sourcequarter.com` (Source Quarter account, property "MemberCamp") | Measurement ID `G-NY2DE08PWJ` | `index.html`, loaded only after the visitor accepts the consent banner |
| Google Search Console | `luis@sourcequarter.com` | Domain property `membercamp.com` | DNS TXT verification record in Route 53 (`membercamp.com` zone) |
| Google Tag Manager | Created automatically by GA (`GTM-5HDTTDQC`) | Not used by the site | None. Do not add tags to it without a decision |

**Consent:** GA only runs after "Aceptar / Accept". The choice is stored in `localStorage` under `mc-analytics`. The privacy page (`privacidad.html`) describes the analytics use.

**Internal traffic:** the team's IP should be excluded from GA data. The GA filter "Internal Traffic" is in Testing state until an internal-traffic rule is defined. Update the rule if the office IP changes.

**Search Console:** linked to the GA property so search queries appear in Analytics. Verification uses a DNS TXT record in Route 53. Keep that record when editing the zone.

**App stream:** `app.membercamp.com` has no GA stream yet. Add one when the app launches, and link the two domains with cross-domain measurement.

**Open items:** the internal-traffic rule, a key event for "Start free" clicks, and the GA-linked Search Console property.
