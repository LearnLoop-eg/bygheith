/** Small pill that marks something as not launched yet. */
export default function SoonBadge({ children = "Coming soon", className = "" }: { children?: string; className?: string }) {
  return (
    <span
      className={`label inline-flex items-center gap-2 rounded-full border border-signal/60 px-3.5 py-1.5 text-signal ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
      </span>
      {children}
    </span>
  );
}
