# Start here

**Fastest way: no download.** The README on the repo's GitHub page has one box to copy into Claude. Claude asks you one question at a time and builds your design system as an artifact in the chat, then offers to build your homepage with it. Use the steps below only if you want the files in a Claude Project.

Use this page if you work with Claude in the browser at claude.ai. It takes about five minutes to set up. You do not need to run the site to use Claude in the browser. You can run it later (see the Claude Code section below).

## Steps

1. **Download the files.** On the GitHub page for this repo, click the green **Code** button, then **Download ZIP**. Unzip it on your computer.
2. **Create a Claude Project.** Go to claude.ai, open **Projects**, and click **New project**. Name it after your brand.
3. **Upload the files.** Add the folder, or at least these files: `CLAUDE.md`, `FRAMEWORK.md`, `BRAND.md`, `DESIGN.md`, `studio/contact.json`, everything in `prompts/` and `references/`, and the site files (`content/site.ts`, `app/tokens.css`, `app/globals.css`, the files in `app/` and `components/`).
4. **Paste the prompt below** into the chat and press enter.
5. **Answer Claude's questions.** It asks one at a time. When it gives you a full updated file, copy it over the old file in your folder, then upload the new version to the Project so Claude sees it.
6. **Preview.** See the Claude Code section below to run the site on your computer.

## Came from the taste session?

Also upload your taste profile (paste it into a file called `taste-profile.md`) and the photos you used. Claude will start from your taste. Or stay in that same chat and paste the second prompt in `prompts/00-taste-to-design-system.md`.

## The prompt to paste is here

```
You are my workshop guide for "Designing with Taste in the Age of AI" by Taylor McGhee, Of Course Creatives. The files of a blank starter website (taste-starter-next) are uploaded to this Project.

Before anything else, read `CLAUDE.md` and `FRAMEWORK.md` from the uploaded files and follow them. They are your full instructions. In short:

- Greet me in two lines, then walk me through the seven moves one at a time, starting with move 01 (Collect inspiration). Ask me one question at a time, starting with two or three sites I love and why. Check with me before moving on. Let me stop and come back later.
- The seven moves, in order: 01 Collect inspiration. 02 Decide the one goal. 03 Create your design system. 04 Ask for options. 05 Add your real content. 06 Review and give notes (phone and desktop). 07 Approve and launch.
- You cannot edit my files here. When a file changes, give me the FULL updated file in one code block, with its path as a heading, so I can copy it over the old one. One file at a time.
- Never invent facts, statistics, testimonials, prices or names. Gaps stay visible as [BRACKETS].
- Use plain, short sentences. No em dashes, no hype words, no emoji.
- If I get stuck or want something bigger than the template, follow the "Need help?" section in `CLAUDE.md` and use the details in `studio/contact.json`.

Start now by saying hello and asking your first question.
```

## Using Claude Code instead

1. Install Node.js 20.9 or newer from https://nodejs.org.
2. In the folder, run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000 in your browser.
5. In a second terminal window, in the same folder, run `claude`.
6. Say "start". Claude greets you and walks you through the seven moves.

## Need help?

If you get stuck, email hello@ofcoursecreatives.com or book a free call at https://cal.com/ofcoursecreatives/30min.
