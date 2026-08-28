# ICS business card

Two-sided North American card: **3.5 in × 2 in** (89 × 51 mm).

```bash
npm run print:card
```

## Files

| File | What it is |
| --- | --- |
| `ics-business-card.pdf` | Trim size, two pages (front, back). Safe-zone version. |
| `ics-business-card-bleed.pdf` | Same art with **0.125 in bleed** (page 3.75 × 2.25 in). Send this to a print shop. |
| `generate.mjs` | Vector generator (PDFKit + embedded fonts). |
| `svg/front.svg`, `svg/back.svg` | Editable SVG sources. |
| `preview.html` | On-screen proof at 2.4×. |
| `fonts/` | Space Grotesk, Inter, IBM Plex Mono (OFL). |

Page 1 is the front (logo on black). Page 2 is the back (name and contact).

## Contact on the card

**Included:** name, title (Founder & Technical Lead — ICS), legal name (IT Consulting Services), phone `+1 (416) 732 9879` with phone and WhatsApp glyphs (same number), personal email, `ics.ca`, LinkedIn, Toronto, ON, Canada, and the service line.

**Omitted:** Madagascar (not printed on the card), street address, and an `https://` prefix on the website. Contact lives on the back; the front stays logo-forward. Edit `COPY` in `generate.mjs` and re-run the script to change fields.

## Color

RGB matches the website. Uncalibrated CMYK approximations for press (not a color-managed conversion):

| Token | RGB | Approx. CMYK |
| --- | --- | --- |
| ICS black | `#0B0D0C` | 60 / 40 / 50 / 90 (or 0 / 0 / 0 / 100 for type) |
| ICS paper | `#F4F6F4` | 3 / 1 / 3 / 4 |
| ICS green | `#159A4A` | 85 / 5 / 95 / 5 |
| ICS green bright | `#1FB85A` | 80 / 0 / 85 / 0 |
| Ink | `#161A18` | 55 / 40 / 50 / 80 |
| Muted | `#5C635E` | 30 / 18 / 28 / 45 |

Ask the printer to keep the green a true spot-adjacent leaf green, not a yellow-cast process mix. 300 dpi raster is unnecessary — type and the mark are vector.
