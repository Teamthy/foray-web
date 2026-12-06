// Files and older documents that stay on the current FORAY site. Linked, not copied.
// Labels are drafts for Marvin. The links point at the files as published on foray.dunin7.com.
const site = "https://foray.dunin7.com";

export type LinkGroup = { heading: string; intro: string; links: readonly (readonly [string, string])[] };

export const downloads: Readonly<Record<string, readonly LinkGroup[]>> = {
  "/proofs": [
    {
      heading: "Want the technical detail?",
      intro: "How the fingerprints are built, the batch entries, the proof material and the files to download are on a separate page. It is for people who want to check every step themselves.",
      links: [["Proofs in detail", "/proofs/technical"]],
    },
  ],
  "/proofs/technical": [
    {
      heading: "Proof material to download",
      intro: "Everything you need to check the two anchored records yourself. Each file opens on the current FORAY site.",
      links: [
        ["Record A body (.json)", `${site}/proofs-material/record-a-body-v2.json`],
        ["Record B body (.json)", `${site}/proofs-material/record-b-body-v2.json`],
        ["Custody sheet, record A (finance)", `${site}/proofs-material/foray-custody-sheet-record-a-v0_2.md`],
        ["Record A body fingerprint (.sha256)", `${site}/proofs-material/record-a-body-v2.sha256`],
        ["Custody sheet, record B (governance)", `${site}/proofs-material/foray-custody-sheet-record-b-v0_2.md`],
        ["Record B body fingerprint (.sha256)", `${site}/proofs-material/record-b-body-v2.sha256`],
        ["Custody material ops log", `${site}/proofs-material/foray-custody-material-ops-log-v0_3.md`],
      ],
    },
    {
      heading: "Trajectory exhibit",
      intro: "A frozen set of three anchored records and their custody sheets.",
      links: [
        ["Download the exhibit (.zip)", `${site}/proofs-material/trajectory-exhibit-v1_0/foray-trajectory-exhibit-v1_0.zip`],
        ["Exhibit README", `${site}/proofs-material/trajectory-exhibit-v1_0/foray-trajectory-exhibit-v1_0/README-v1_0.md`],
        ["Freeze note", `${site}/proofs-material/trajectory-exhibit-v1_0/FREEZE-trajectory-exhibit-v1_0.md`],
        ["Freeze custody sheet", `${site}/proofs-material/trajectory-exhibit-v1_0/foray-custody-sheet-freeze-v1_0.md`],
        ["Record 1 custody sheet", `${site}/proofs-material/trajectory-exhibit-v1_0/foray-trajectory-exhibit-v1_0/anchoring/foray-custody-sheet-record-1-v0_1.md`],
        ["Record 2 custody sheet", `${site}/proofs-material/trajectory-exhibit-v1_0/foray-trajectory-exhibit-v1_0/anchoring/foray-custody-sheet-record-2-v0_1.md`],
        ["Record 3 custody sheet", `${site}/proofs-material/trajectory-exhibit-v1_0/foray-trajectory-exhibit-v1_0/anchoring/foray-custody-sheet-record-3-v0_1.md`],
      ],
    },
  ],
  "/specification": [
    {
      heading: "Amendments and history",
      intro: "Earlier and companion documents, kept on the current FORAY site.",
      links: [
        ["Batch Anchoring Amendment, publication edition v0.2", `${site}/spec/FORAY_Protocol_v4_1_3_Batch_Anchoring_Amendment_Publication_Edition-v0_2.md`],
        ["Specification, format 4.1 (historical record)", `${site}/specification-4-1`],
      ],
    },
  ],
  "/trust-model": [
    {
      heading: "History",
      intro: "The earlier version of this page, kept on the current FORAY site.",
      links: [["Trust model, 4.1-era record", `${site}/trust-model-4-1`]],
    },
  ],
};
