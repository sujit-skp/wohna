# Wohna promo (Claude build)

9:16 promo for wohna.eu, 53.7 s, delivered in 4K (2160x3840): `final/Wohna-Promo-4K-v2.mp4`.

## Pipeline
The same as every promo (`docs/GUIDE.md`): `vo/script.txt` -> `vo/vo.wav` -> `scripts/build_vo.py` -> `scripts/music.py` (drop locked to "Meet")
-> `scripts/mix.py` (about 90 sound cues) -> `node tools/stills.mjs promos/02-launch` -> `node tools/render.mjs promos/02-launch --4k`.

## Facts used (all from wohna.eu, 2026-10-29)
Search. Book. Sign. / Rental homes online · Rooms & Student Living, Studios & Apartments, Business & Project Stays (+ their one-line descriptions) · "Additional verification for greater trust and transparency" · "Chat directly with providers" · "Complete your booking through a structured, protected process" · "Your payment is released only after a successful move-in" · "Review and sign your rental agreement online — no paperwork" · footer tagline "Just Move." Photos and the logo mark are the site's own.
The €2,000 transfer, the "€390" fake listing, the scam chat and the German contract are illustrative props for the problem, not claims about Wohna.

## Problem-section photos (`public/img/problem/`, all CC0 on Wikimedia Commons, licence checked via the API 2026-10-29)
No Wohna photo is used before "Meet Wohna" (user: a Wohna image on a scam listing hurts the brand).
- `room.jpg` (fake listing): https://commons.wikimedia.org/wiki/File:Vale_Park_-_lounge_room_of_an_empty_house(GN15009).jpg
- `cash-hand.jpg` (strangers asking for money): https://commons.wikimedia.org/wiki/File:6_-_man_in_suit_holding_with_woman%27s_hand_reaching_to_take_50_euro_banknotes_-_royalty_free,_without_copyright,_public_domain_photo_image.JPG
- `cash-fan.jpg` (losing money): https://commons.wikimedia.org/wiki/File:5_-_man_in_suit_holding_euro_banknotes_-_royalty_free,_without_copyright,_public_domain_photo_image.JPG
- `vienna.jpg` (Moving to Vienna?): https://commons.wikimedia.org/wiki/File:Vienna,_Austria_-_Flickr_-_Pierre_Blach%C3%A9.jpg

## Notes
- `src/Promo.ag.tsx` and `src/entry.tsx` are Antigravity's (written into this folder during the build); not used. Its claims (escrow, Grundbuch checks, 240+ stays, prices) are not on the site.
