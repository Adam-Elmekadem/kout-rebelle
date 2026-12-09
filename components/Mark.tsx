export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" fill="none">
      <path d="M9 53V11h28c11 0 18 5 18 15 0 8-4 12-12 15L57 53H39L27 42h-3v11H9Zm15-24h13c3 0 5-1 5-4 0-2-2-4-5-4H24v8Z" fill="currentColor" />
      <path d="m40 11-18 42h13l19-42H40Z" fill="currentColor" />
    </svg>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}
