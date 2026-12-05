/*
  content/site.ts: all the words on the site, in one place.

  This is the file you (or Claude) rewrite in move 05 ("Add your real content").
  Anything in [BRACKETS] is a placeholder that says what belongs there.
  Replace it with a real fact. If you do not have the fact yet, leave the
  brackets so the gap stays visible.
*/

export type NavLink = { href: string; label: string };

export type ImageSlot = { label: string; ratio: string };

export type TitledText = { title: string; text: string };

export type Service = { name: string; what: string; price: string };

export type Faq = { question: string; answer: string };

export type Site = {
  meta: { title: string; description: string };
  name: string;
  nav: NavLink[];
  cta: { label: string; href: string };
  footer: {
    blurb: string;
    legal: string;
    contactHeading: string;
    exploreHeading: string;
    designSystemLink: NavLink;
  };
  designSystem: {
    title: string;
    intro: string;
    colour: { heading: string; intro: string; hexNote: string };
    type: { heading: string; intro: string; displayLabel: string; bodyLabel: string; sample: string; scaleLabel: string; scaleSample: string };
    spacing: { heading: string; intro: string };
    shape: { heading: string; intro: string; radiusLabel: string; borderLabel: string; dashLabel: string };
    components: {
      heading: string;
      intro: string;
      primary: string;
      secondary: string;
      cardTitle: string;
      cardText: string;
      fieldLabel: string;
    };
    voice: { heading: string; intro: string; sounds: string; never: string; words: string; note: string };
    imagery: { heading: string; intro: string; rules: string[]; nevers: string[]; rulesHeading: string; neversHeading: string };
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      sub: string;
      primaryCta: NavLink;
      secondaryCta: NavLink;
      image: ImageSlot;
    };
    whatWeDo: { heading: string; intro: string; items: TitledText[] };
    about: { heading: string; text: string; link: NavLink; image: ImageSlot };
    quote: { note: string; text: string; attribution: string };
    closing: { heading: string; text: string; button: NavLink };
  };
  about: {
    title: string;
    intro: string;
    story: { heading: string; paragraphs: string[]; image: ImageSlot };
    values: { heading: string; items: TitledText[] };
    team: {
      heading: string;
      intro: string;
      members: { name: string; role: string; bio: string; image: ImageSlot }[];
    };
  };
  services: {
    title: string;
    intro: string;
    items: Service[];
    process: { heading: string; steps: TitledText[] };
    faq: { heading: string; items: Faq[] };
  };
  contact: {
    title: string;
    intro: string;
    formNote: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
    };
    detailsHeading: string;
    details: { label: string; value: string }[];
  };
};

export const site: Site = {
  meta: {
    title: "[Your site name]",
    description: "[YOUR DESCRIPTION: one sentence for search results, under 160 characters]",
  },

  name: "[Your site name]",

  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ],

  cta: { label: "[BUTTON LABEL: the one action you want]", href: "/contact" },

  footer: {
    blurb: "[YOUR ONE-LINE DESCRIPTION: what you do and for whom]",
    legal: "[YEAR] [YOUR NAME OR COMPANY]. [LEGAL LINE, if you need one]",
    contactHeading: "Contact",
    exploreHeading: "Pages",
    designSystemLink: { href: "/design-system", label: "Design system" },
  },

  designSystem: {
    title: "Design system",
    intro: "This page shows your rules. Change the tokens file and it updates.",
    colour: {
      heading: "Colour",
      intro: "One swatch for each colour token.",
      hexNote: "[HEX]: Claude fills this in from DESIGN.md.",
    },
    type: {
      heading: "Type",
      intro: "Your display font, your body font and every step of the type scale.",
      displayLabel: "Display font (--font-display)",
      bodyLabel: "Body font (--font-body)",
      sample: "The quick brown fox jumps over the lazy dog.",
      scaleLabel: "Type scale",
      scaleSample: "The quick brown fox",
    },
    spacing: {
      heading: "Spacing",
      intro: "Each bar is as wide as its token.",
    },
    shape: {
      heading: "Shape",
      intro: "Corners and lines.",
      radiusLabel: "Corner radius (--radius)",
      borderLabel: "Border (--border-width)",
      dashLabel: "Dashed border (--border-dash)",
    },
    components: {
      heading: "Components",
      intro: "These use the same classes as the real site.",
      primary: "Primary button",
      secondary: "Secondary link",
      cardTitle: "A card",
      cardText: "Cards hold one idea each. They use the surface, border and radius tokens.",
      fieldLabel: "A form field",
    },
    voice: {
      heading: "Voice",
      intro: "How the brand sounds. This mirrors BRAND.md.",
      sounds: "Sounds like: [3 WORDS].",
      never: "Never sounds like: [3 WORDS].",
      words: "Words we never use: [LIST].",
      note: "Fill this in from the voice notes and banned words in BRAND.md.",
    },
    imagery: {
      heading: "Imagery and never rules",
      intro: "This mirrors DESIGN.md.",
      rulesHeading: "Image rules",
      neversHeading: "Never rules",
      rules: ["[IMAGE RULE 1]", "[IMAGE RULE 2]", "[IMAGE RULE 3]"],
      nevers: ["Never [DON'T 1].", "Never [DON'T 2].", "Never [DON'T 3]."],
    },
  },

  home: {
    hero: {
      eyebrow: "[EYEBROW: a short label above the headline]",
      headline: "[YOUR HEADLINE: one sentence, what you do and for whom]",
      sub: "[YOUR SUBHEAD: one or two sentences. The specific thing a visitor gets from you.]",
      primaryCta: { label: "[PRIMARY BUTTON]", href: "/contact" },
      secondaryCta: { label: "[SECONDARY BUTTON]", href: "/services" },
      image: { label: "IMAGE: hero photo, 16:9", ratio: "16 / 9" },
    },
    whatWeDo: {
      heading: "[SECTION HEADING: what you do]",
      intro: "[INTRO: one sentence that sets up the three items below]",
      items: [
        {
          title: "[ITEM 1 NAME]",
          text: "[ITEM 1: one or two sentences. What it is and what the person gets.]",
        },
        {
          title: "[ITEM 2 NAME]",
          text: "[ITEM 2: one or two sentences. What it is and what the person gets.]",
        },
        {
          title: "[ITEM 3 NAME]",
          text: "[ITEM 3: one or two sentences. What it is and what the person gets.]",
        },
      ],
    },
    about: {
      heading: "[ABOUT TEASER HEADING]",
      text: "[ABOUT TEASER: two or three sentences. Who you are and why you do this. Link to the full story.]",
      link: { label: "[LINK LABEL: read the story]", href: "/about" },
      image: { label: "IMAGE: portrait or studio photo, 4:3", ratio: "4 / 3" },
    },
    quote: {
      note: "PLACEHOLDER QUOTE. Replace with a real quote from a real client, with their permission, or delete this section.",
      text: "[CLIENT QUOTE: their exact words]",
      attribution: "[CLIENT NAME, ROLE OR COMPANY]",
    },
    closing: {
      heading: "[CLOSING HEADING: the next step]",
      text: "[CLOSING LINE: one sentence that makes the next step feel easy]",
      button: { label: "[BUTTON LABEL]", href: "/contact" },
    },
  },

  about: {
    title: "About",
    intro: "[ABOUT INTRO: one or two sentences that sum up who you are]",
    story: {
      heading: "[STORY HEADING]",
      paragraphs: [
        "[STORY PARAGRAPH 1: where this started, in your own words]",
        "[STORY PARAGRAPH 2: what you believe and how you work]",
        "[STORY PARAGRAPH 3: where you are now and who you want to work with]",
      ],
      image: { label: "IMAGE: story photo, 4:3", ratio: "4 / 3" },
    },
    values: {
      heading: "[VALUES HEADING]",
      items: [
        { title: "[VALUE 1]", text: "[VALUE 1: one sentence, shown by what you do, not what you say]" },
        { title: "[VALUE 2]", text: "[VALUE 2: one sentence, shown by what you do, not what you say]" },
        { title: "[VALUE 3]", text: "[VALUE 3: one sentence, shown by what you do, not what you say]" },
      ],
    },
    team: {
      heading: "[TEAM HEADING]",
      intro: "[TEAM INTRO: one sentence. Delete this section if it is only you.]",
      members: [
        {
          name: "[PERSON 1 NAME]",
          role: "[ROLE]",
          bio: "[BIO: one or two sentences]",
          image: { label: "IMAGE: portrait, 1:1", ratio: "1 / 1" },
        },
        {
          name: "[PERSON 2 NAME]",
          role: "[ROLE]",
          bio: "[BIO: one or two sentences]",
          image: { label: "IMAGE: portrait, 1:1", ratio: "1 / 1" },
        },
        {
          name: "[PERSON 3 NAME]",
          role: "[ROLE]",
          bio: "[BIO: one or two sentences]",
          image: { label: "IMAGE: portrait, 1:1", ratio: "1 / 1" },
        },
      ],
    },
  },

  services: {
    title: "Services",
    intro: "[SERVICES INTRO: one or two sentences on how your work is organised]",
    items: [
      {
        name: "[NAME]",
        what: "[WHAT YOU GET: the outcome, then what is included]",
        price: "[PRICE]",
      },
      {
        name: "[NAME]",
        what: "[WHAT YOU GET: the outcome, then what is included]",
        price: "[PRICE]",
      },
      {
        name: "[NAME]",
        what: "[WHAT YOU GET: the outcome, then what is included]",
        price: "[PRICE]",
      },
    ],
    process: {
      heading: "[PROCESS HEADING: how it works]",
      steps: [
        { title: "[STEP 1]", text: "[STEP 1: what happens and how long it takes]" },
        { title: "[STEP 2]", text: "[STEP 2: what happens and how long it takes]" },
        { title: "[STEP 3]", text: "[STEP 3: what happens and how long it takes]" },
        { title: "[STEP 4]", text: "[STEP 4: what happens and how long it takes]" },
      ],
    },
    faq: {
      heading: "[FAQ HEADING]",
      items: [
        {
          question: "[QUESTION 1: a real question people ask you]",
          answer: "[ANSWER 1: a straight answer in one or two sentences]",
        },
        {
          question: "[QUESTION 2: a real question people ask you]",
          answer: "[ANSWER 2: a straight answer in one or two sentences]",
        },
        {
          question: "[QUESTION 3: a real question people ask you]",
          answer: "[ANSWER 3: a straight answer in one or two sentences]",
        },
        {
          question: "[QUESTION 4: a real question people ask you]",
          answer: "[ANSWER 4: a straight answer in one or two sentences]",
        },
      ],
    },
  },

  contact: {
    title: "Contact",
    intro: "[CONTACT INTRO: one sentence. What to write about and how soon you reply.]",
    formNote:
      "This form is not connected to anything yet. Nothing you type is sent or saved. To make it work, wire it to an email service in move 07.",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send (not connected)",
    },
    detailsHeading: "[DETAILS HEADING]",
    details: [
      { label: "Email", value: "[YOUR EMAIL]" },
      { label: "Phone", value: "[YOUR PHONE]" },
      { label: "Address", value: "[YOUR ADDRESS OR AREA]" },
      { label: "Hours", value: "[YOUR HOURS]" },
    ],
  },
};
