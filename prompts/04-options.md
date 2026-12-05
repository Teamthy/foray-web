# Move 04: Ask for options

Do not accept the first design. Ask for two or three different directions for the homepage, then pick one or combine them section by section.

## Paste this

```
Using BRAND.md, DESIGN.md, my references and the goal, design two or three
genuinely different directions for the homepage. Different layout, different
hierarchy, different feel, not three colour swaps. Build each direction as its own route: app/directions/a/page.tsx, app/directions/b/page.tsx and, if you have a third, app/directions/c/page.tsx, so I can open /directions/a, /directions/b and /directions/c. Put any extra styles in app/directions/directions.css, load it from app/directions/layout.tsx, prefix every class (.dir-a, .dir-b, .dir-c) and use only values from app/tokens.css. Read copy from content/site.ts. Do not touch app/page.tsx. Keep pages as server components and add no dependencies.

When you are done, describe each direction in two sentences and tell me what
each one does best for the goal.
```

## Then choose

Open each direction and look at it. Tell Claude what you pick, for example "A for the top, B for the services part." To keep one: tell Claude "Keep direction B." Claude moves its markup into app/page.tsx and its styles into app/globals.css, then deletes the whole app/directions folder. Or delete the app/directions folder yourself after copying across what you like.

## Done when:

/directions/a and /directions/b (and maybe /directions/c) open in your browser at http://localhost:3000 and look clearly different from each other. You have chosen one, or named which sections come from which.
