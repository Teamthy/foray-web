"use client";

import Link from "next/link";
import { useRef } from "react";
import { navigation, tryIt } from "@/content/nav";

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  return <>
    <button ref={menuButton} className="mobile-menu-button" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu</button>
    <dialog ref={dialog} className="mobile-dialog" aria-label="Navigation" onClose={() => menuButton.current?.focus()}>
      <div className="mobile-dialog__top"><span>FORAY</span><button type="button" onClick={() => dialog.current?.close()}>Close menu</button></div>
      <nav aria-label="Mobile"><ul className="mobile-groups">{navigation.map((group) => <li key={group.label}><details><summary>{group.label}</summary><ul>{group.items.map((item) => <li key={item.path}><Link href={item.path} onClick={() => dialog.current?.close()}>{item.label}</Link></li>)}</ul></details></li>)}</ul></nav>
      <a className="header-try" href={tryIt.url} rel="noopener">Try it</a>
    </dialog>
  </>;
}
