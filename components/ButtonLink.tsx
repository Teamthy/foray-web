import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  const className = variant === "secondary" ? "button button--secondary" : "button";
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
