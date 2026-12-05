export type Status = "placeholder" | "approved";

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
