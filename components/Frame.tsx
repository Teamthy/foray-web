type Props = { variant: "edges" | "separator" };
export function Frame({ variant }: Props) {
  return <div aria-hidden="true" className={`ui-frame ui-frame--${variant}`} />;
}
