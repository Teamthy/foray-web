// placeholder: a visible gap. approved: a word-for-word quote of content/source.
// draft: rewritten from the source for marketing; Marvin approves it before launch.
export type Status = "placeholder" | "approved" | "draft";

export type SourceTag = {
  page: string;
  capturedAt: string;
};

export type ContentItem = {
  id: string;
  kind: "heading" | "paragraph" | "label" | "link" | "code" | "table";
  text: string;
  status: Status;
  source: SourceTag;
};

export type PageContent = readonly ContentItem[];
