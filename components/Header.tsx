import Link from "next/link";
import { tryIt } from "@/content/nav";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";
import { ThemeSwitch } from "./ThemeSwitch";

export function Header() {
  return <header className="site-header">
    <div className="container site-header__inner">
      <Link href="/" className="site-name">FORAY</Link>
      <DesktopMenu />
      <div className="header-actions"><ThemeSwitch /><a className="header-try" href={tryIt.url} rel="noopener">Try it</a><MobileMenu /></div>
    </div>
  </header>;
}
