type PlaceholderProps = {
  /** What belongs here, e.g. "IMAGE: hero photo, 16:9". */
  label: string;
  /** CSS aspect-ratio, e.g. "16 / 9". */
  ratio?: string;
};

/** A dashed box that marks where an image goes. Replace it with next/image. */
export function Placeholder({ label, ratio = "16 / 9" }: PlaceholderProps) {
  return (
    <div
      className="placeholder"
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={label}
    >
      <span aria-hidden="true">{label}</span>
    </div>
  );
}
