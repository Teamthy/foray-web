# Move 06: Review and give notes (phone and desktop)

Give notes, not vibes. Say what to change and how. "Make it pop" is a vibe. "Make the heading 20 percent bigger and move the button above the fold" is a note. Then check it on your phone.

## Checklist

- Is the one goal obvious within five seconds?
- Is everything consistent? Same buttons, same spacing, same heading sizes.
- Is the motion restrained? Nothing loops, nothing bounces.
- Squint. Is there one clear thing to look at on each screen?
- Does any part still look like a template? Change that part.
- Mobile: Run npm run dev, open http://localhost:3000 and check it at 375px wide (use the device toolbar in your browser dev tools). Does anything overlap, get cut off or scroll sideways? Can you tap every button?

## Paste this

```
Act as a senior creative director reviewing every page (app/page.tsx, app/about, app/services, app/contact) against DESIGN.md and
the goal in BRAND.md. List every place a page breaks its own rules, every
inconsistency, and the three weakest parts. Number each note and make it a
note, not a vibe: say what to change and how.

Then check every page at desktop width (1280px) and at 375px wide. List anything that overlaps, gets cut
off, scrolls sideways or has a tap target under 44px.

Do not fix anything yet. I will reply with the numbers to act on.
```

Then reply with the notes you agree with, for example: "Fix 1, 3 and 4. Ignore 2."

## Done when:

You chose which notes to act on, Claude fixed those and nothing else, and every page works at 375px wide.
