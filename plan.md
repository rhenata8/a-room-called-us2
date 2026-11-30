# Interactive Birthday Book Plan

## Design direction

- **Movement:** romantic editorial keepsake with tactile bookbinding cues, guided by the supplied hardcover and zine references; the share page continues the cream-paper-and-oxblood visual language.
- **Principles:** a quiet, closed-cover reveal; rich brown/oxblood cover detailing; warm lined paper; accessible keyboard interaction; no unrelated navigation on the guest-writing page.
- **Palette:** warm parchment, soft rose surroundings, oxblood-red accents, and antique cream/gold details.
- **Typography:** a restrained Georgia/serif title with italic keepsake lettering and clear small sans-serif instructions.
- **Layout:** the birthday book retains its existing spread design. `/slice-for-tiyo` is a standalone single-paper composition with the writing area as its focus and the cutout photograph in the lower-right corner.
- **Interaction:** guests type on ruled lines and submit once. A successful submit persists in Convex; each message becomes a chronological paper at the back of the birthday book. The route itself has no navigation to the rest of the site.
- **Motion:** restrained page/book transitions only; honor reduced-motion preferences.
- **Brand essence:** a personal keepsake for two, intimate, warm, and tender.
- **Voice examples:** “A little story, kept close.” / “Made for this day, and for you.” These are tone references only; they are not added as book content.
- **Cover:** exact title “Dear Ahimsa Jenar”; no invented subtitle or story copy.
- **Share-page detail:** preserve the supplied photo identity, use a true transparent PNG cutout, and render the exact phrase “Tiyo turns 22”.

## Implementation approach

Keep the existing `/birthday` route and CSS book component. Add `/slice-for-tiyo` as a standalone App Router route with a labeled ruled textarea, length/line limits, accessible submission status, and a decorative photo cutout. Add a `guestMessages` Convex table with bounded public list query and validated submit mutation. A shared Convex React provider connects the share page and birthday book using `NEXT_PUBLIC_CONVEX_URL`; the share form must not report success when storage is not configured. Extend the birthday book's spread count so guest pages follow fixed page 6 in submission order. Update the route manifest and document the required Convex deployment setup. The route has no navigation links, but this does not authenticate or block direct access to other existing URLs.

## Project structure

- `app/birthday/page.tsx`: birthday metadata, back navigation, and page composition.
- `app/birthday/birthday.module.css`: page backdrop, positioning, and return link.
- `components/birthday/BirthdayBook.tsx`: local book state, accessible page turning, original spreads, and dynamic guest-message spreads.
- `components/birthday/birthday-book.module.css`: 3D book geometry, cover, paper, guest sheets, responsiveness, and reduced-motion rules.
- `app/slice-for-tiyo/page.tsx`: standalone share-route metadata and page composition.
- `app/slice-for-tiyo/SliceForTiyoForm.tsx` and `slice-for-tiyo.module.css`: ruled-paper guest form, cutout placement, responsive layout, and live status.
- `components/guest-messages/GuestMessagesProvider.tsx`: optional Convex connection and shared reactive messages/submit action.
- `convex/schema.ts` and `convex/guestMessages.ts`: persistent guest-message storage, validation, and bounded chronological query.
- `public/images/foto-bawah-cutout.png`: transparent cutout derived from the user's original photo; keep the JPEG source unchanged.
- `public/manus-routes.json`: synchronized page-route manifest including `/slice-for-tiyo`.

## Deployment boundary

The repository contains Convex functions and dependencies but this workspace has no configured Convex deployment URL or local environment file. The code can be implemented and checked here; durable cross-device submissions require configuring `NEXT_PUBLIC_CONVEX_URL` for the deployed app and deploying the updated Convex functions/schema. No user-generated message should be acknowledged as saved until that backend is available.
