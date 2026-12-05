import { tryIt } from "@/content/nav";
import { DesktopMenu } from "./DesktopMenu";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";

export function Header() {
  return <header className="site-header">
    <div className="container site-header__inner">
      <Logo />
      <DesktopMenu />
      <div className="header-actions"><a className="header-try" href={tryIt.url} rel="noopener">Try it</a><MobileMenu /></div>
    </div>
  </header>;
}
