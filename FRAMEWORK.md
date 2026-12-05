# Designing with Taste: the 7 moves

A framework for making sites with AI that don't look like AI made them.
By Taylor McGhee, Of Course Creatives.

The idea in one line: **AI is the hands. You are the creative director.** Claude can generate anything, so the work that matters is deciding what it should make, and saying no to everything else.

Each move below has what you do, why it matters, and a prompt you can paste. The same prompts are in `prompts/`, one file per move.

---

## 01. Collect inspiration

**What you do:** Pick two or three sites you love, from any industry. Save screenshots in `references/` and write what you love about each. Look at 21st.dev, behance.net, craftwork.design, minimal.gallery and siteinspire.com.

**Why:** Taste is mostly noticing, so start there. Borrow the principle, not the pixels. Everything after this has a point of view to work from.

**Prompt:**

> Look at the screenshots in the references/ folder. For each one I wrote what I
> love in references/README.md. Tell me what they have in common. Then name the
> one principle I should borrow from each, in a sentence. Borrow principles, not
> pixels. Do not change any files.

## 02. Decide the one goal

**What you do:** Decide the one thing the site must do: book a call, sell, collect sign-ups.

**Why:** Every design call follows from it. What goes above the fold, what the button says, what gets cut.

**Prompt:**

> Help me pick one goal for this site. Ask me one question at a time: who lands
> here, what I want them to do next, and what happens if they do not. Offer me
> two or three candidate goals and tell me which one you would pick and why.
> Then add a section called "The one goal" to BRAND.md with the goal in one
> sentence and the single main button that serves it. List which of the four
> pages support it and which do not. Do not change any pages yet.

## 03. Create your design system

**What you do:** Write down the brand, the voice and the rules before any page, using your inspiration and your goal. Brand in `BRAND.md`. Colours, type, spacing and five "never" rules in `DESIGN.md`. Then the tokens file matches them.

**Why:** Rules stated as negatives keep a design from drifting back to generic. Examples: RPB Law Firm uses two colour families and nothing else, never a gradient. Melanated Beauty Spa uses brown instead of black, square corners, borders and never shadows.

**Prompt:**

> Before you design anything, read references/README.md and "The one goal" in
> BRAND.md. Then interview me. Ask me one question at a time about who this brand
> is for, what it should feel like, what it should never feel like, and the one
> idea behind it. Then ask about my colours, fonts and logo, if I have them. Do
> not invent anything I did not say.
>
> When you have enough, write BRAND.md (what it is, who it is for, three "feels
> like" words, three "never feels like" words, the one idea, voice notes, banned
> words). Keep "The one goal" as it is. Then write DESIGN.md: a colour palette
> with names and hex values, a font pairing with the reason for it, a type scale,
> spacing, and five "never" rules. Borrow the principles from my references, not
> the pixels. Then update app/tokens.css to match DESIGN.md. Show me each file for a yes
> before you move on. Do not touch the pages yet.

## 04. Ask for options

**What you do:** Ask Claude for two or three different directions for the homepage. Pick one, or combine them section by section.

**Why:** The first output is a draft, not the design. Choosing between real options is how you find out what you like.

**Prompt:**

> Using BRAND.md, DESIGN.md, my references and the goal, design two or three
> genuinely different directions for the homepage. Different layout, different
> hierarchy, different feel, not three colour swaps. Build each direction as its own route: app/directions/a/page.tsx, app/directions/b/page.tsx and, if you have a third, app/directions/c/page.tsx, so I can open /directions/a, /directions/b and /directions/c. Put any extra styles in app/directions/directions.css, load it from app/directions/layout.tsx, prefix every class (.dir-a, .dir-b, .dir-c) and use only values from app/tokens.css. Read copy from content/site.ts. Do not touch app/page.tsx. Keep pages as server components and add no dependencies.
>
> When you are done, describe each direction in two sentences and tell me what
> each one does best for the goal.

## 05. Add your real content

**What you do:** Write the real headline, the real prices, the real names. Let gaps stay visible in [BRACKETS].

**Why:** Placeholder copy makes placeholder design. AI will invent statistics and testimonials if you let it. Never let it.

**Prompt:**

> Rewrite the copy on content/site.ts in the voice from BRAND.md. Edit it there. Do not hard-code words in pages or components. Sentences
> under 25 words. Specifics over adjectives. Do not use these words: unlock,
> elevate, seamless, empower, leverage, cutting-edge, plus the banned words in
> BRAND.md. Do not invent facts, numbers, prices or testimonials. Where you need
> a fact from me, write it as [IN BRACKETS] so I can see what is missing. Ask me
> for the missing facts one at a time.

## 06. Review and give notes (phone and desktop)

**What you do:** Give notes, not vibes. Say what to change and how. Check every page on your phone.

**Why:** "Make it pop" gives Claude nothing to act on. A note you can follow gets fixed on the first try. And most visitors will see the phone version first.

**Prompt:**

> Act as a senior creative director reviewing every page (app/page.tsx, app/about, app/services, app/contact) against DESIGN.md and
> the goal in BRAND.md. List every place a page breaks its own rules, every
> inconsistency, and the three weakest parts. Number each note and make it a
> note, not a vibe: say what to change and how.
>
> Then check every page at desktop width (1280px) and at 375px wide. List anything that overlaps, gets cut
> off, scrolls sideways or has a tap target under 44px.
>
> Do not fix anything yet. I will reply with the numbers to act on.

## 07. Approve and launch

**What you do:** Say yes only when you mean it. Then put the site on a real link and write down what you decided.

**Why:** A design nobody can see isn't finished. Notes on your decisions mean you or the next person can change the site without starting over.

**Prompt:**

> Roll the approved homepage direction out to the other pages (app/about, app/services, app/contact), using DESIGN.md and app/tokens.css only. Delete the app/directions folder if it is still there. Run npm run build and npm run lint, and fix anything they report. Do not wire up the contact form until I choose a service.
>
> Then tell me, step by step, how to put this site online with Vercel, and how to wire up the contact form once I choose a service.
>
> Last, create DECISIONS.md. In plain words, list the goal, the colours and
> fonts we chose, the direction we picked, and the main things we decided against.
> Ask me to approve it before you save it.

---

## The stack (kept light)

| Job | Tool |
|---|---|
| Thinking, copy, building | Claude (chat and Claude Code) |
| Design systems and mock-ups | Claude Design |
| Brand kit and assets | Canva |
| No-code sites | Framer |
| Shops | Shopify |
| Code and versions | GitHub |
| Hosting and domains | Vercel |
| Email and forms | Resend |
| Booking | Cal.com |

The tools change. The seven moves don't.
