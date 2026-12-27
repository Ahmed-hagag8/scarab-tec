interface EyebrowProps {
  children: React.ReactNode;
  centered?: boolean;
  trailingDot?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  centered = false,
  trailingDot = false,
  className = "",
}: EyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.26em] text-white/78 rtl:normal-case rtl:tracking-normal ${
        centered ? "justify-center" : ""
      } ${className}`}
    >
      <span className="blue-dot" aria-hidden="true" />
      <span>{children}</span>
      {trailingDot && <span className="blue-dot" aria-hidden="true" />}
    </div>
  );
}
