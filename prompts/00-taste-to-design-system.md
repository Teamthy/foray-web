# Move 00: Turn your taste into a design system

You found your taste in the earlier session. Now make it a set of rules your site has to follow: colours, type, spacing, voice and what it must never do. Your taste becomes the brand's design system, so the site looks like you, not like everyone else's AI site.

## In this repo (Claude Code)

Put your taste profile and photos in `taste/` (see `taste/README.md`), then paste:

```
Read everything in taste/: my taste profile and my photos. This is my taste,
from the earlier session. Use it as my inspiration for move 01 and as the
starting point for move 03.

1. Tell me, in five short lines, what you see across my photos: colour, light,
   texture, type, shape, mood. Quote my taste profile where it says so. Do not
   invent anything that is not in the photos or the profile.
2. Ask me, one question at a time: what is this brand, who is it for, and the
   one thing the site must do. Then ask which parts of my taste fit those
   people and which parts are just mine.
3. Then propose the design system and show it before saving:
   - BRAND.md: what it is, who it is for, three "feels like" words, three
     "never feels like" words, the one idea, voice notes, banned words.
   - DESIGN.md: 5 to 7 colours with names and hex values taken from my photos,
     one font pairing and why it fits my taste, a type scale, spacing, corner
     and border style, how photos should look, and five "never" rules.
     Next to each rule, name the photo or line of my profile it came from.
4. When I say yes, update app/tokens.css to match. Do not touch the pages yet.
5. Then fill in the design system page (the /design-system route, app/design-system/
   and content/site.ts) and skills/my-brand/SKILL.md from DESIGN.md and
   BRAND.md, and show me the design system page.
```

## In the same Claude chat as your taste session (no repo)

Stay in the chat where Claude wrote your taste profile, so it still has your photos. Paste:

```
Now turn my taste into a design system for my brand.

First ask me, one question at a time: what is the brand, who is it for, and
the one thing its website must do. Then ask which parts of my taste fit
those people and which parts are just mine.

Then give me:
1. A brand brief: what it is, who it is for, three "feels like" words, three
   "never feels like" words, the one idea, voice notes, banned words.
2. A design system: 5 to 7 colours with names and hex values pulled from my
   photos, one font pairing (Google Fonts) and why it fits my taste, a type
   scale, spacing, corners and borders, how photos should look, and five
   "never" rules. Next to each rule, name the photo or part of my taste
   profile it came from.
3. A one-page visual sample of it as an artifact: the colours as swatches,
   the fonts in use, a button, a card and a headline in my voice.
4. The same system as CSS custom properties in one code block, so I can paste
   it into the starter template's app/tokens.css.

Do not invent facts about my business. Put anything you need from me in
[BRACKETS].
```

## Done when:

You can point at any colour, font or rule and say which of your photos it came from, BRAND.md and DESIGN.md have no [BRACKETS] left, app/tokens.css matches DESIGN.md, and it sounds like you. The /design-system page shows your real rules, and skills/my-brand/SKILL.md has your rules in it.
