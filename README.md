# Taste starter (Next.js)

## No download: copy this into Claude

Copy the whole box below (the copy button is at its top right) and paste it into Claude at claude.ai. If you just did the taste session, paste it into **that same chat**, so Claude still has your photos and your taste profile.

Claude interviews you, one question at a time, then builds your **design system as an artifact** right in the chat: your colours, fonts, voice and rules on one page you can keep and share. Nothing to download or install.

```
Help me create the design system for my brand, then show it to me as an
artifact. You are my creative director. I make the decisions; you ask, listen
and write them down.

How to work:
- Ask me ONE question at a time and wait for my answer. Never list all the
  questions at once. Keep each question short. Offer 2 or 3 options when I
  am unsure.
- If my taste profile or photos are already in this chat, start from them.
  Tell me in five short lines what you see across my photos (colour, light,
  texture, type, mood), then skip any question they already answer.
- Never invent facts about my business. Put anything you still need in
  [BRACKETS].

The questions, in this order:
1. What is your brand called, and what do you do, in one sentence?
2. Who is it for? Describe the one person you most want to reach.
3. What is the one thing someone should do after seeing your brand? (Book,
   buy, sign up, follow, get in touch.)
4. Three words it should feel like.
5. Three words it should never feel like.
6. Name two or three brands or sites you love, from any industry, and what
   you love about each. (Skip if my photos already show this.)
7. Do you already have colours, fonts or a logo? If not, I will propose
   options from your taste for you to pick from.
8. How should it sound? Pick one: warm and plain, bold and short, calm and
   expert, playful. And any words you never want to use.
9. What should photos and images look like? (For example: warm and grainy,
   bright and clean, black and white, no stock photos.)

When you have my answers, build the design system as ONE artifact, a single
page that works on a phone too. It must include:
- The brand in one line, who it is for, and the one goal.
- Feels like / never feels like.
- Colour palette: 5 to 7 swatches, each with a name, hex value and what it
  is for. Take colours from my photos when I shared them.
- Type: one display font and one body font from Google Fonts, shown in use,
  with one sentence on why they fit, and a type scale from small to large.
- Voice: how it sounds, 3 example lines in that voice, and the banned words.
- Imagery: 3 image rules.
- Never rules: 3 to 5 things this brand never does.
- Samples in the system: a button, a card, a headline, and an Instagram post
  mock-up.
- Next to each rule, say which of my answers or photos it came from.
- At the bottom, the same system as CSS custom properties in one code block.

Then ask me: "Does this sound like you?" Change anything I point at, one
change at a time. When I say yes, offer three next steps: build my homepage
with this system (using the starter at
github.com/OfCourseCreatives/taste-starter-html), make a social post, or make
a flyer. Every one of them must follow the design system and its never rules.
```

**Tip:** if your chat has a tools menu, turn on **Artifacts** so Claude can show the design system as a page. Want your own copy of the files to put online later? Click **Use this template** at the top of this page.

More ways to start, including Claude Code, are in [START-HERE.md](START-HERE.md).

A blank grey wireframe website, built with Next.js. You restyle it with Claude using
the 7 moves from "Designing with Taste in the Age of AI". It has four pages (Home,
About, Services, Contact), no images, no brand and no opinions. The taste has to
come from you.

Prefer plain HTML with no build step? Use the sibling version:
https://github.com/OfCourseCreatives/taste-starter-html

## Start here

Full steps, including Claude in the browser, are in [START-HERE.md](START-HERE.md). The short version for Claude Code:

1. Click **Use this template** on GitHub (or fork the repo).
2. Clone your copy.
3. Install and run it:

   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:3000.
5. Run `claude` in the folder and say **"start"**. Claude greets you and begins move 01.

You need Node.js 20.9 or newer.

## The 7 moves

Do them in order. Each file in `prompts/` has the prompt to paste and what "done"
looks like. The full method is in [FRAMEWORK.md](FRAMEWORK.md).

- [ ] 01. [Collect inspiration](prompts/01-inspiration.md): screenshots and notes in `references/`
- [ ] 02. [Decide the one goal](prompts/02-goal.md): the one thing the site must do
- [ ] 03. [Create your design system](prompts/03-design-system.md): brand, voice and rules in `BRAND.md` and `DESIGN.md`, then `app/tokens.css`
- [ ] 04. [Ask for options](prompts/04-options.md): two or three homepage directions
- [ ] 05. [Add your real content](prompts/05-real-content.md): `content/site.ts`
- [ ] 06. [Review and give notes (phone and desktop)](prompts/06-review.md): notes, not vibes, and a phone check
- [ ] 07. [Approve and launch](prompts/07-launch.md): your yes, a real link, and `DECISIONS.md`

## Your design system

- `/design-system` (`app/design-system/`): a page that shows your colours, type, spacing, shape and components. It reads only `app/tokens.css`, so it updates when the tokens change.
- `skills/my-brand/SKILL.md`: a Claude skill that loads your design system first. Fill it in during move 03.
- `prompts/08-use-your-system-everywhere.md`: prompts for posts, flyers, emails, decks and a brand sheet that match your system.

## Where things live

| What | Where |
| --- | --- |
| Colours, fonts, sizes, spacing | `app/tokens.css` |
| Layout and component styles | `app/globals.css` |
| All the words | `content/site.ts` |
| Pages | `app/page.tsx`, `app/about`, `app/services`, `app/contact` |
| Shared pieces | `components/` |
| Design system page | `app/design-system/` |
| Brand skill | `skills/my-brand/SKILL.md` |
| Brand brief and design rules | `BRAND.md`, `DESIGN.md` |
| Contact details for help (read only) | `studio/contact.json` |

The contact form is not connected to anything. It says so on the page. Wiring it to
an email service is part of move 07.

## Put it online

1. Push your repo to GitHub.
2. Go to https://vercel.com/new and import the repo.
3. Click Deploy. Vercel builds it and gives you a link.

After that it deploys on every push.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Run the site locally |
| `npm run build` | Make a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Check the code |

## Need help?

Taylor McGhee at Of Course Creatives can help if you are stuck or want something bigger than this template, such as booking, payments, a full brand or hosting setup.

- Email: hello@ofcoursecreatives.com
- Book a call: https://cal.com/ofcoursecreatives/30min
- LinkedIn: https://www.linkedin.com/in/tayloramcghee
- Website: https://ofcoursecreatives.com

## Credit

Made for the Designing with Taste in the Age of AI workshop by Taylor McGhee, Of
Course Creatives.

Released under the [MIT License](LICENSE).

## Came from the taste session?

Put your taste profile and photos in `taste/`, then paste `prompts/00-taste-to-design-system.md`. Claude turns your taste into the brand's design system: colours from your photos, type, spacing and "never" rules, each tied to the photo it came from.
