# Interactive Birthday Book Plan

## Design direction

- **Movement:** romantic editorial keepsake with tactile bookbinding cues, guided by the supplied hardcover and zine references.
- **Principles:** a quiet, closed-cover reveal; rich brown leather-like cover; precise cream and oxblood detailing; simple, tactile motion rather than UI-heavy controls.
- **Palette:** warm parchment and soft rose surroundings; dark chestnut/brown cover; oxblood-red accents; antique cream/gold rules and title treatment.
- **Typography:** a restrained Georgia/serif title with italic “Dear” and an elegant upright name; clear small sans-serif interaction instruction.
- **Layout:** one portrait hardcover centered within a spacious stage. When open, its left inside cover and cream/red page spread are revealed.
- **Interaction:** the whole front cover is an accessible button; click, Enter, or Space toggles the hinge animation. Honor reduced-motion preferences and retain a back-to-living-room link.
- **Motion:** a single smooth 3D hinge rotation with restrained perspective; no looping motion.
- **Brand essence:** a personal keepsake for two, intimate, warm, and tender.
- **Voice examples:** “A little story, kept close.” / “Made for this day, and for you.” These are tone references only; they are not added as book content.
- **Cover:** exact title “Dear Ahimsa Jenar”; no invented subtitle or story copy.

## Implementation approach

Keep the existing `/birthday` route and replace the static birthday card with a small client-side book component. Use CSS 3D transforms instead of another 3D dependency; the repository already uses Next.js and CSS Modules. The closed state shows the brown cover and exact title. Opening reveals cream paper with restrained red decorative detailing, with no story content yet. The existing living-room frame navigation remains unchanged.

## Project structure

- `app/birthday/page.tsx`: route metadata, back navigation, and page composition.
- `app/birthday/birthday.module.css`: page backdrop, positioning, and return link.
- `components/birthday/BirthdayBook.tsx`: local open/closed state and accessible cover interaction.
- `components/birthday/birthday-book.module.css`: 3D book geometry, cover, paper, opening transition, responsiveness, and reduced-motion rules.
- `public/manus-routes.json`: existing route manifest; no route path changes are planned.
