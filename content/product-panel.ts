// The record is fictional and is used only to demonstrate hashing locally.
export const productPanel = {
  label: "Product panel",
  sample: "Sample",
  tabLabels: ["Auditors and regulators", "Companies whose systems differ", "Software agents"],
  titles: ["Record check", "One common form", "Who committed to what, and when"],
  recordLabel: "Sample record",
  sampleRecord: "Sample record",
  storedLabel: "Stored fingerprint",
  recomputedLabel: "Recomputed fingerprint",
  computing: "Computing sample fingerprint",
  error: "Sample fingerprint unavailable",
  copyStored: "Copy stored fingerprint",
  copyRecomputed: "Copy recomputed fingerprint",
  caption: "Change one character and the fingerprint no longer matches.",
  explanation: "[FINGERPRINT EXPLANATION]",
  systems: [
    { label: "System A, sample", value: "[SYSTEM A]" },
    { label: "System B, sample", value: "[SYSTEM B]" },
    { label: "Common form, sample", value: "[COMMON FORM]" },
  ],
  tableCaption: "Sample entries",
  headers: ["Time", "Actor", "Commitment", "Fingerprint"],
  entries: [
    ["[TIME 1]", "[ACTOR 1]", "[COMMITMENT 1]", "[FINGERPRINT 1]"],
    ["[TIME 2]", "[ACTOR 2]", "[COMMITMENT 2]", "[FINGERPRINT 2]"],
    ["[TIME 3]", "[ACTOR 3]", "[COMMITMENT 3]", "[FINGERPRINT 3]"],
  ],
} as const;
