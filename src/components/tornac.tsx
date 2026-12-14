/** Felsorolásjel: rövid sárgaréz vonás */
export function TulipMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex items-center justify-center ${className}`}>
      <span className="block h-px w-full bg-current" />
    </span>
  );
}
