export default function BatIcon({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 100"
      className={className}
      role="img"
      aria-label={title ?? "bat symbol"}
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M100 32 L90 6 L84 24 C60 14 30 16 2 20 C16 30 22 42 20 56 C32 46 44 44 54 50 C50 58 52 64 58 70 C66 62 76 60 84 64 C82 72 88 78 100 80 C112 78 118 72 116 64 C124 60 134 62 142 70 C148 64 150 58 146 50 C156 44 168 46 180 56 C178 42 184 30 198 20 C170 16 140 14 116 24 L110 6 Z"
      />
    </svg>
  );
}
