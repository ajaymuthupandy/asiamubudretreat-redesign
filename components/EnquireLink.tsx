"use client";

export const ENQUIRE_EVENT = "asiam:enquire";

/** Jumps to the contact form and pre-selects what the visitor is asking about. */
export default function EnquireLink({
  interest,
  className,
  children,
}: {
  interest: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contact"
      className={className}
      aria-label={`Enquire about ${interest}`}
      onClick={() => window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: interest }))}
    >
      {children}
    </a>
  );
}
