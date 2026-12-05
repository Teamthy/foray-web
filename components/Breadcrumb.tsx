import Link from "next/link";
import { ui } from "@/content/ui";
import { breadcrumbItems } from "@/content/component-logic";
export function Breadcrumb({ path, preview }: { path: string; preview?: "hover" | "focus" | "active" }) {
  const items = breadcrumbItems(path);
  return <nav aria-label={ui.breadcrumb}><ol className="ui-breadcrumb">{items.map((item, i) => <li key={item.href}>{i === items.length - 1 ? <span aria-current="page">{item.label}</span> : <Link className="ui-link" data-preview={preview} href={item.href}>{item.label}</Link>}</li>)}</ol></nav>;
}
